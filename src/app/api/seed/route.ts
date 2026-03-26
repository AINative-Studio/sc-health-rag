import { NextResponse } from "next/server";
import { guideStore, chunkStore } from "@/lib/store";
import { chunkText } from "@/lib/chunker";
import { isApiConfigured } from "@/lib/config";
import { embeddings } from "@/lib/api";
import { SAMPLE_GUIDES } from "@/lib/sample-guides";

export async function POST() {
    try {
        // Check if already seeded
        const existing = guideStore.getAll();
        if (existing.length > 0) {
            return NextResponse.json({
                message: "Database already seeded",
                guides: existing.length,
            });
        }

        let totalChunks = 0;
        const allCreatedChunks: Array<{
            chunk: ReturnType<typeof chunkStore.create>;
            guideTitle: string;
            category: string;
        }> = [];

        // Phase 1: Create all guides and chunks in-memory (fast, synchronous)
        for (const sample of SAMPLE_GUIDES) {
            const guide = guideStore.create({
                title: sample.title,
                description: sample.description,
                category: sample.category,
                source_url: "",
                file_key: "",
                content_type: "md",
                status: "processing",
                chunk_count: 0,
                metadata: {},
            });

            const chunks = chunkText(sample.content, sample.title);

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
                allCreatedChunks.push({
                    chunk: created,
                    guideTitle: sample.title,
                    category: sample.category,
                });
            }

            guideStore.update(guide.id, {
                status: "ready",
                chunk_count: chunks.length,
            });

            totalChunks += chunks.length;
        }

        // Phase 2: Embed chunks asynchronously (fire-and-forget, don't block response)
        const apiAvailable = isApiConfigured();
        if (apiAvailable) {
            embedChunksInBackground(allCreatedChunks);
        }

        return NextResponse.json({
            message: "Database seeded successfully",
            guides: SAMPLE_GUIDES.length,
            chunks: totalChunks,
            embeddings_queued: apiAvailable ? allCreatedChunks.length : 0,
        });
    } catch (error) {
        console.error("Seed error:", error);
        return NextResponse.json(
            { error: "Failed to seed database" },
            { status: 500 }
        );
    }
}

async function embedChunksInBackground(
    chunks: Array<{
        chunk: { id: string; guide_id: string; content: string; section_title: string };
        guideTitle: string;
        category: string;
    }>
) {
    // Batch all chunks into a single API call for speed
    const BATCH_SIZE = 20;
    let totalEmbedded = 0;

    for (let i = 0; i < chunks.length; i += BATCH_SIZE) {
        const batch = chunks.slice(i, i + BATCH_SIZE);
        try {
            await embeddings.embedAndStoreBatch(
                batch.map(({ chunk }) => chunk.content),
                "guide_chunks",
                batch.map(({ chunk }) => chunk.id),
                batch.map(({ chunk, guideTitle, category }) => ({
                    chunk_id: chunk.id,
                    guide_id: chunk.guide_id,
                    guide_title: guideTitle,
                    category,
                    section_title: chunk.section_title,
                    content_preview: chunk.content.slice(0, 200),
                }))
            );
            totalEmbedded += batch.length;
            console.log(`Embedded batch ${Math.floor(i / BATCH_SIZE) + 1}: ${batch.length} chunks`);
        } catch (err) {
            console.warn(`Failed to embed batch starting at ${i}:`, err);
        }
    }
    console.log(`Background embedding complete: ${totalEmbedded}/${chunks.length} chunks`);
}
