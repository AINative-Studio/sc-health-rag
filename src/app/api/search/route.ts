import { NextRequest, NextResponse } from "next/server";
import { chunkStore } from "@/lib/store";
import { isApiConfigured } from "@/lib/config";
import { embeddings } from "@/lib/api";
import { SearchResult } from "@/types";

export async function POST(request: NextRequest) {
    try {
        const { query, top_k = 5 } = await request.json();

        if (!query) {
            return NextResponse.json(
                { error: "query is required" },
                { status: 400 }
            );
        }

        let results: SearchResult[];

        // Vector search with keyword fallback
        if (isApiConfigured()) {
            try {
                const vectorResults = await embeddings.search(query, top_k);
                results = vectorResults.results.map((r, i) => {
                    const match = chunkStore.findByContent(r.document);
                    return {
                        chunk_id: match?.chunk.id || r.vector_id,
                        guide_id: match?.chunk.guide_id || "",
                        guide_title: match?.guide.title || "Daylight Guide",
                        section_title: match?.chunk.section_title || "",
                        content: r.document,
                        content_preview: r.document.slice(0, 200),
                        relevance_score: 1 - i * 0.1,
                        category: match?.guide.category || "",
                    };
                });
            } catch (err) {
                console.warn("Vector search failed, falling back to keyword search:", err);
                results = chunkStore.search(query, top_k);
            }
        } else {
            results = chunkStore.search(query, top_k);
        }

        return NextResponse.json({
            query,
            results,
            count: results.length,
        });
    } catch (error) {
        console.error("Search error:", error);
        return NextResponse.json(
            { error: "Failed to search" },
            { status: 500 }
        );
    }
}
