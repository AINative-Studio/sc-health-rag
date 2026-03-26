import { NextRequest, NextResponse } from "next/server";
import { chunkStore, conversationStore, queryLogStore } from "@/lib/store";
import { SYSTEM_PROMPT, RAG_CONTEXT_TEMPLATE } from "@/lib/constants";
import { isApiConfigured, getApiMode } from "@/lib/config";
import { embeddings, chatCompletion } from "@/lib/api";
import { detectPromptInjection, sanitizeInput, INJECTION_RESPONSE } from "@/lib/safety";
import { SearchResult } from "@/types";

interface ChatCompletionResponse {
    choices: Array<{
        message: {
            content: string;
        };
    }>;
}

export async function POST(request: NextRequest) {
    try {
        const { message, session_id, stream: wantStream } = await request.json();

        if (!message || !session_id) {
            return NextResponse.json(
                { error: "message and session_id are required" },
                { status: 400 }
            );
        }

        // Safety: sanitize input and check for injection
        const sanitized = sanitizeInput(message);
        if (detectPromptInjection(sanitized)) {
            return NextResponse.json({
                message: {
                    id: crypto.randomUUID(),
                    conversation_id: "",
                    role: "assistant",
                    content: INJECTION_RESPONSE,
                    sources: [],
                    token_count: 0,
                    latency_ms: 0,
                    feedback: null,
                    created_at: new Date().toISOString(),
                },
                conversation_id: "",
                sources: [],
                _debug: { blocked: true },
            });
        }

        // Get or create conversation
        const conversation = conversationStore.getOrCreate(session_id);

        // Store user message
        conversationStore.addMessage(conversation.id, {
            conversation_id: conversation.id,
            role: "user",
            content: sanitized,
            sources: [],
            token_count: 0,
            latency_ms: 0,
            feedback: null,
        });

        const startTime = Date.now();
        const apiAvailable = isApiConfigured();
        let searchResults: SearchResult[];

        // Search: vector search with keyword fallback
        if (apiAvailable) {
            try {
                const vectorResults = await embeddings.search(sanitized, 5);
                searchResults = vectorResults.results.map((r, i) => {
                    const match = chunkStore.findByContent(r.document);
                    return {
                        chunk_id: match?.chunk.id || r.vector_id,
                        guide_id: match?.chunk.guide_id || "",
                        guide_title: match?.guide.title || "HHS Guide",
                        section_title: match?.chunk.section_title || "",
                        content: r.document,
                        content_preview: r.document.slice(0, 200),
                        relevance_score: 1 - i * 0.1,
                        category: match?.guide.category || "",
                    };
                });
            } catch (err) {
                console.warn("Vector search failed, falling back to keyword search:", err);
                searchResults = chunkStore.search(sanitized, 5);
            }
        } else {
            searchResults = chunkStore.search(sanitized, 5);
        }

        // Build context from search results
        const contextText = searchResults
            .map(
                (r: SearchResult, i: number) =>
                    `[Source ${i + 1}: "${r.guide_title}" — ${r.section_title}]\n${r.content}`
            )
            .join("\n\n---\n\n");

        // Build conversation history (last 10 messages for context)
        const history = conversationStore.getMessages(conversation.id);
        const recentHistory = history.slice(-10);

        // Build messages for LLM
        const llmMessages = [
            { role: "system", content: SYSTEM_PROMPT },
            ...(contextText
                ? [{ role: "system", content: RAG_CONTEXT_TEMPLATE(contextText) }]
                : []),
            ...recentHistory.map((m) => ({
                role: m.role,
                content: m.content,
            })),
        ];

        // SSE streaming path
        if (wantStream && apiAvailable) {
            try {
                const stream = await chatCompletion(llmMessages, true) as ReadableStream;

                const sources = searchResults.map((r: SearchResult) => ({
                    guide_id: r.guide_id,
                    chunk_id: r.chunk_id,
                    guide_title: r.guide_title,
                    section: r.section_title,
                    relevance_score: r.relevance_score,
                    content_preview: r.content_preview,
                }));

                // Wrap the SSE stream: prepend a sources event, then pipe data events
                const encoder = new TextEncoder();
                const transformed = new ReadableStream({
                    async start(controller) {
                        // Send sources as the first event
                        controller.enqueue(
                            encoder.encode(`data: ${JSON.stringify({ type: "sources", sources, conversation_id: conversation.id })}\n\n`)
                        );

                        const reader = stream.getReader();
                        const decoder = new TextDecoder();
                        let fullContent = "";

                        try {
                            while (true) {
                                const { done, value } = await reader.read();
                                if (done) break;

                                const chunk = decoder.decode(value, { stream: true });
                                // Forward the raw SSE data
                                controller.enqueue(value);

                                // Parse content for storage
                                const lines = chunk.split("\n");
                                for (const line of lines) {
                                    if (line.startsWith("data: ") && line !== "data: [DONE]") {
                                        try {
                                            const parsed = JSON.parse(line.slice(6));
                                            const delta = parsed.choices?.[0]?.delta?.content;
                                            const full = parsed.choices?.[0]?.message?.content;
                                            if (delta) fullContent += delta;
                                            else if (full) fullContent = full;
                                        } catch { /* skip unparseable lines */ }
                                    }
                                }
                            }
                        } finally {
                            reader.releaseLock();
                        }

                        // Store the complete assistant message
                        const latency = Date.now() - startTime;
                        conversationStore.addMessage(conversation.id, {
                            conversation_id: conversation.id,
                            role: "assistant",
                            content: fullContent,
                            sources,
                            token_count: Math.ceil(fullContent.length / 4),
                            latency_ms: latency,
                            feedback: null,
                        });

                        // Log query
                        queryLogStore.log({
                            query: sanitized,
                            response_preview: fullContent.slice(0, 200),
                            sources_count: searchResults.length,
                            latency_ms: latency,
                            mode: "full",
                            feedback: null,
                            session_id,
                        });

                        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
                        controller.close();
                    },
                });

                return new Response(transformed, {
                    headers: {
                        "Content-Type": "text/event-stream",
                        "Cache-Control": "no-cache",
                        Connection: "keep-alive",
                    },
                });
            } catch (err) {
                console.warn("Streaming failed, falling back to non-streaming:", err);
                // Fall through to non-streaming path
            }
        }

        // Non-streaming: LLM completion with template fallback
        let assistantContent: string;

        if (apiAvailable) {
            try {
                const response = await chatCompletion(llmMessages, false) as ChatCompletionResponse;
                assistantContent = response.choices[0].message.content;
            } catch (err) {
                console.warn("LLM completion failed, falling back to template:", err);
                assistantContent = generateResponse(sanitized, searchResults);
            }
        } else {
            assistantContent = generateResponse(sanitized, searchResults);
        }

        const latency = Date.now() - startTime;

        // Build sources for citation
        const sources = searchResults.map((r: SearchResult) => ({
            guide_id: r.guide_id,
            chunk_id: r.chunk_id,
            guide_title: r.guide_title,
            section: r.section_title,
            relevance_score: r.relevance_score,
            content_preview: r.content_preview,
        }));

        // Store assistant message
        const assistantMessage = conversationStore.addMessage(conversation.id, {
            conversation_id: conversation.id,
            role: "assistant",
            content: assistantContent,
            sources,
            token_count: Math.ceil(assistantContent.length / 4),
            latency_ms: latency,
            feedback: null,
        });

        // Log query for analytics
        queryLogStore.log({
            query: sanitized,
            response_preview: assistantContent.slice(0, 200),
            sources_count: searchResults.length,
            latency_ms: latency,
            mode: getApiMode(),
            feedback: null,
            session_id,
        });

        return NextResponse.json({
            message: assistantMessage,
            conversation_id: conversation.id,
            sources,
            _debug: {
                messages_sent: llmMessages.length,
                chunks_found: searchResults.length,
                mode: getApiMode(),
            },
        });
    } catch (error) {
        console.error("Chat error:", error);
        return NextResponse.json(
            { error: "Failed to process chat message" },
            { status: 500 }
        );
    }
}

function generateResponse(query: string, sources: SearchResult[]): string {
    if (sources.length === 0) {
        return "I don't have specific information about that in my current knowledge base. I'd recommend contacting Santa Cruz County Health & Human Services directly:\n\n- **Phone**: (831) 454-4100\n- **Watsonville Office**: 18 W. Beach Street, Watsonville, CA 95076\n- **Santa Cruz Office**: 1020 Emeline Ave, Santa Cruz, CA 95060\n- **Online**: BenefitsCal.com\n\nIs there anything else about county health and human services I can help with?";
    }

    const topSource = sources[0];
    const queryLower = query.toLowerCase();

    let response = "";

    const paragraphs = topSource.content.split("\n").filter((p) => p.trim());
    const relevantParagraphs = paragraphs.filter((p) => {
        const pLower = p.toLowerCase();
        const queryTerms = queryLower.split(/\s+/).filter((t) => t.length > 3);
        return queryTerms.some((term) => pLower.includes(term));
    });

    if (relevantParagraphs.length > 0) {
        response = `Based on our **${topSource.guide_title}** guide:\n\n`;
        response += relevantParagraphs.slice(0, 8).join("\n\n");
    } else {
        response = `Here's what I found from the **${topSource.guide_title}** guide (${topSource.section_title}):\n\n`;
        response += paragraphs.slice(0, 6).join("\n\n");
    }

    if (sources.length > 1) {
        response += "\n\n---\n\n**Related guides you might find helpful:**\n";
        for (let i = 1; i < Math.min(sources.length, 4); i++) {
            response += `- ${sources[i].guide_title} (${sources[i].section_title})\n`;
        }
    }

    return response;
}
