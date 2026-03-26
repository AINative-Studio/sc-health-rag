"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Message, Source } from "@/types";
import { MessageBubble } from "./MessageBubble";
import { ChatInput } from "./ChatInput";
import { SuggestedQuestions } from "./SuggestedQuestions";
import { v4 as uuidv4 } from "uuid";

export function ChatContainer() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [conversationId, setConversationId] = useState<string>("");
    const [sessionId] = useState(() =>
        typeof window !== "undefined"
            ? sessionStorage.getItem("daylight-session") || (() => {
                  const id = uuidv4();
                  sessionStorage.setItem("daylight-session", id);
                  return id;
              })()
            : uuidv4()
    );
    const [isSeeded, setIsSeeded] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = useCallback(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, []);

    useEffect(() => {
        scrollToBottom();
    }, [messages, scrollToBottom]);

    // Seed database on first load
    useEffect(() => {
        if (!isSeeded) {
            fetch("/api/seed", { method: "POST" })
                .then((r) => r.json())
                .then(() => setIsSeeded(true))
                .catch(() => setIsSeeded(true));
        }
    }, [isSeeded]);

    const sendMessage = async (content: string) => {
        if (isLoading) return;

        const userMessage: Message = {
            id: uuidv4(),
            conversation_id: conversationId,
            role: "user",
            content,
            sources: [],
            token_count: 0,
            latency_ms: 0,
            feedback: null,
            created_at: new Date().toISOString(),
        };

        const loadingMessage: Message = {
            id: "loading",
            conversation_id: conversationId,
            role: "assistant",
            content: "",
            sources: [],
            token_count: 0,
            latency_ms: 0,
            feedback: null,
            created_at: new Date().toISOString(),
            isStreaming: true,
        };

        setMessages((prev) => [...prev, userMessage, loadingMessage]);
        setIsLoading(true);

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    message: content,
                    session_id: sessionId,
                    conversation_id: conversationId || undefined,
                    stream: true,
                }),
            });

            if (!response.ok) throw new Error("Chat request failed");

            const contentType = response.headers.get("content-type") || "";

            if (contentType.includes("text/event-stream") && response.body) {
                // SSE streaming response
                await handleStreamResponse(response.body);
            } else {
                // JSON fallback response
                const data = await response.json();

                if (data.conversation_id) {
                    setConversationId(data.conversation_id);
                }

                setMessages((prev) =>
                    prev
                        .filter((m) => m.id !== "loading")
                        .concat({
                            ...data.message,
                            sources: data.sources || [],
                        })
                );
            }
        } catch {
            setMessages((prev) =>
                prev
                    .filter((m) => m.id !== "loading")
                    .concat({
                        id: uuidv4(),
                        conversation_id: conversationId,
                        role: "assistant",
                        content:
                            "I'm sorry, I encountered an error processing your request. Please try again.",
                        sources: [],
                        token_count: 0,
                        latency_ms: 0,
                        feedback: null,
                        created_at: new Date().toISOString(),
                    })
            );
        } finally {
            setIsLoading(false);
        }
    };

    const handleStreamResponse = async (body: ReadableStream<Uint8Array>) => {
        const reader = body.getReader();
        const decoder = new TextDecoder();
        let streamedContent = "";
        let sources: Source[] = [];
        let streamConversationId = conversationId;
        const messageId = uuidv4();

        try {
            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                const chunk = decoder.decode(value, { stream: true });
                const lines = chunk.split("\n");

                for (const line of lines) {
                    if (!line.startsWith("data: ") || line === "data: [DONE]") continue;

                    try {
                        const parsed = JSON.parse(line.slice(6));

                        // Handle our custom sources event
                        if (parsed.type === "sources") {
                            sources = parsed.sources || [];
                            if (parsed.conversation_id) {
                                streamConversationId = parsed.conversation_id;
                                setConversationId(parsed.conversation_id);
                            }
                            continue;
                        }

                        // Handle streaming: delta (OpenAI format) or full message (managed API)
                        const delta = parsed.choices?.[0]?.delta?.content;
                        const fullContent = parsed.choices?.[0]?.message?.content;
                        const newContent = delta || fullContent;
                        if (newContent) {
                            if (delta) {
                                streamedContent += delta;
                            } else {
                                streamedContent = fullContent;
                            }
                            setMessages((prev) =>
                                prev.map((m) =>
                                    m.id === "loading" || m.id === messageId
                                        ? {
                                              ...m,
                                              id: messageId,
                                              conversation_id: streamConversationId,
                                              content: streamedContent,
                                              sources,
                                              isStreaming: true,
                                          }
                                        : m
                                )
                            );
                        }
                    } catch {
                        // Skip unparseable lines
                    }
                }
            }
        } finally {
            reader.releaseLock();
        }

        // Finalize: remove streaming flag
        setMessages((prev) =>
            prev.map((m) =>
                m.id === messageId || m.id === "loading"
                    ? {
                          id: messageId,
                          conversation_id: streamConversationId,
                          role: "assistant" as const,
                          content: streamedContent,
                          sources,
                          token_count: Math.ceil(streamedContent.length / 4),
                          latency_ms: 0,
                          feedback: null,
                          created_at: new Date().toISOString(),
                          isStreaming: false,
                      }
                    : m
            )
        );
    };

    return (
        <div className="flex flex-col h-[calc(100vh-3.5rem)] max-w-3xl mx-auto">
            {/* Messages area */}
            <div className="flex-1 overflow-y-auto py-4 space-y-4">
                {messages.length === 0 ? (
                    <SuggestedQuestions onSelect={sendMessage} />
                ) : (
                    <>
                        {messages.map((message) => (
                            <MessageBubble
                                key={message.id}
                                message={message}
                                conversationId={conversationId}
                            />
                        ))}
                    </>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <ChatInput onSend={sendMessage} disabled={isLoading} />
        </div>
    );
}
