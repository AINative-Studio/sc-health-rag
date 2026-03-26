import { NextResponse } from "next/server";
import { chunkStore, guideStore } from "@/lib/store";
import { isApiConfigured } from "@/lib/config";
import { embeddings } from "@/lib/api";

export async function POST() {
    try {
        if (!isApiConfigured()) {
            return NextResponse.json(
                { error: "API not configured" },
                { status: 400 }
            );
        }

        const guides = guideStore.getAll();
        if (guides.length === 0) {
            return NextResponse.json(
                { error: "No guides found. Run /api/seed first." },
                { status: 400 }
            );
        }

        let totalEmbedded = 0;
        const BATCH_SIZE = 20;

        // Collect all chunks with metadata
        const allChunks: Array<{
            content: string;
            id: string;
            guideId: string;
            guideTitle: string;
            category: string;
            sectionTitle: string;
        }> = [];

        for (const guide of guides) {
            const chunks = chunkStore.getByGuideId(guide.id);
            for (const chunk of chunks) {
                allChunks.push({
                    content: chunk.content,
                    id: chunk.id,
                    guideId: guide.id,
                    guideTitle: guide.title,
                    category: guide.category,
                    sectionTitle: chunk.section_title,
                });
            }
        }

        // Batch embed
        for (let i = 0; i < allChunks.length; i += BATCH_SIZE) {
            const batch = allChunks.slice(i, i + BATCH_SIZE);
            try {
                await embeddings.embedAndStoreBatch(
                    batch.map((c) => c.content),
                    "guide_chunks",
                    batch.map((c) => c.id),
                    batch.map((c) => ({
                        chunk_id: c.id,
                        guide_id: c.guideId,
                        guide_title: c.guideTitle,
                        category: c.category,
                        section_title: c.sectionTitle,
                        content_preview: c.content.slice(0, 200),
                    }))
                );
                totalEmbedded += batch.length;
            } catch (err) {
                console.warn(`Failed to embed batch at ${i}:`, err);
            }
        }

        return NextResponse.json({
            message: "Embeddings created",
            total_chunks: allChunks.length,
            embedded: totalEmbedded,
        });
    } catch (error) {
        console.error("Embed error:", error);
        return NextResponse.json(
            { error: "Failed to create embeddings" },
            { status: 500 }
        );
    }
}
