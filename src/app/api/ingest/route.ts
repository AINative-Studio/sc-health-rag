import { NextRequest, NextResponse } from "next/server";
import { guideStore, chunkStore } from "@/lib/store";
import { chunkText } from "@/lib/chunker";
import { isApiConfigured } from "@/lib/config";
import { embeddings } from "@/lib/api";
import { IngestRequest } from "@/types";

export async function POST(request: NextRequest) {
    try {
        const body: IngestRequest = await request.json();

        if (!body.title || !body.content || !body.category) {
            return NextResponse.json(
                { error: "title, content, and category are required" },
                { status: 400 }
            );
        }

        // Create guide record
        const guide = guideStore.create({
            title: body.title,
            description: body.description || "",
            category: body.category,
            source_url: body.source_url || "",
            file_key: "",
            content_type: body.content_type || "md",
            status: "processing",
            chunk_count: 0,
            metadata: { original_content: body.content },
        });

        // Chunk the content
        const chunks = chunkText(body.content, body.title);
        const createdChunks = [];

        // Store chunks
        for (const chunk of chunks) {
            const created = chunkStore.create({
                guide_id: guide.id,
                chunk_index: chunk.index,
                content: chunk.content,
                section_title: chunk.section_title,
                metadata: {
                    char_start: chunk.char_start,
                    char_end: chunk.char_end,
                },
            });
            createdChunks.push(created);
        }

        // Embed chunks when API is configured
        let embeddingsCreated = 0;
        if (isApiConfigured()) {
            for (const chunk of createdChunks) {
                try {
                    await embeddings.embedAndStore(
                        chunk.content,
                        "guide_chunks",
                        chunk.id,
                        {
                            chunk_id: chunk.id,
                            guide_id: guide.id,
                            guide_title: body.title,
                            category: body.category,
                            section_title: chunk.section_title,
                            content_preview: chunk.content.slice(0, 200),
                        }
                    );
                    embeddingsCreated++;
                } catch (err) {
                    console.warn(`Failed to embed chunk ${chunk.id}:`, err);
                }
            }
        }

        // Update guide status
        guideStore.update(guide.id, {
            status: "ready",
            chunk_count: chunks.length,
        });

        return NextResponse.json({
            guide: guideStore.getById(guide.id),
            chunks_created: chunks.length,
            embeddings_created: embeddingsCreated,
        });
    } catch (error) {
        console.error("Ingest error:", error);
        return NextResponse.json(
            { error: "Failed to ingest guide" },
            { status: 500 }
        );
    }
}
