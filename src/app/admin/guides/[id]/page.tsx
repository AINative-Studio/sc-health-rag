"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, BookOpen, RefreshCw } from "lucide-react";
import { Guide, GuideChunk, CATEGORY_LABELS, CATEGORY_COLORS, GuideCategory } from "@/types";
import { addToast } from "@/components/shared/Toast";

export default function GuideDetailPage() {
    const params = useParams();
    const router = useRouter();
    const [guide, setGuide] = useState<Guide | null>(null);
    const [chunks, setChunks] = useState<GuideChunk[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isReprocessing, setIsReprocessing] = useState(false);

    const fetchGuide = async () => {
        setIsLoading(true);
        try {
            const res = await fetch(`/api/guides/${params.id}`);
            if (!res.ok) throw new Error("Not found");
            const data = await res.json();
            setGuide(data.guide);
            setChunks(data.chunks || []);
        } catch {
            addToast("error", "Failed to load guide");
            router.push("/admin/guides");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (params.id) fetchGuide();
    }, [params.id]); // eslint-disable-line react-hooks/exhaustive-deps

    const handleReprocess = async () => {
        if (!guide) return;
        setIsReprocessing(true);
        try {
            // Re-ingest the guide content from chunks
            const fullContent = chunks
                .sort((a, b) => a.chunk_index - b.chunk_index)
                .map((c) => c.content)
                .join("\n\n");

            const res = await fetch("/api/ingest", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    title: guide.title,
                    description: guide.description,
                    category: guide.category,
                    content: fullContent,
                    content_type: guide.content_type,
                }),
            });

            if (!res.ok) throw new Error("Re-process failed");
            addToast("success", "Guide re-processed successfully");
            await fetchGuide();
        } catch {
            addToast("error", "Failed to re-process guide");
        } finally {
            setIsReprocessing(false);
        }
    };

    if (isLoading) {
        return (
            <div className="max-w-4xl px-4 py-12 text-center text-sm text-[var(--muted-foreground)]">
                Loading guide...
            </div>
        );
    }

    if (!guide) return null;

    return (
        <div className="max-w-4xl">
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
                <div>
                    <button
                        onClick={() => router.push("/admin/guides")}
                        className="flex items-center gap-1 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors mb-3"
                    >
                        <ArrowLeft size={14} />
                        Back to Guide Library
                    </button>
                    <div className="flex items-center gap-3 mb-1">
                        <BookOpen size={20} className="text-[var(--primary)]" />
                        <h1 className="text-2xl font-semibold text-[var(--foreground)]">
                            {guide.title}
                        </h1>
                    </div>
                    {guide.description && (
                        <p className="text-sm text-[var(--muted-foreground)] ml-8">
                            {guide.description}
                        </p>
                    )}
                </div>
                <button
                    onClick={handleReprocess}
                    disabled={isReprocessing}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[var(--border)] text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)] transition-colors disabled:opacity-50"
                >
                    <RefreshCw size={14} className={isReprocessing ? "animate-spin" : ""} />
                    Re-process
                </button>
            </div>

            {/* Meta info */}
            <div className="flex flex-wrap gap-3 mb-6 ml-8">
                <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                        CATEGORY_COLORS[guide.category as GuideCategory] || ""
                    }`}
                >
                    {CATEGORY_LABELS[guide.category as GuideCategory] || guide.category}
                </span>
                <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                        guide.status === "ready"
                            ? "bg-green-100 text-green-700"
                            : guide.status === "processing"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-red-100 text-red-700"
                    }`}
                >
                    {guide.status}
                </span>
                <span className="text-xs text-[var(--muted-foreground)]">
                    {chunks.length} chunks
                </span>
                <span className="text-xs text-[var(--muted-foreground)]">
                    Created {new Date(guide.created_at).toLocaleDateString()}
                </span>
            </div>

            {/* Chunks list */}
            <div className="space-y-3">
                <h2 className="text-sm font-semibold text-[var(--foreground)] ml-8">
                    Chunks ({chunks.length})
                </h2>
                {chunks.map((chunk) => (
                    <div
                        key={chunk.id}
                        className="bg-[var(--card)] rounded-xl border border-[var(--border)] shadow-sm p-4 ml-8"
                    >
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-medium text-[var(--primary)]">
                                #{chunk.chunk_index + 1} — {chunk.section_title}
                            </span>
                            <span className="text-[10px] text-[var(--muted-foreground)]">
                                {chunk.content.length} chars
                            </span>
                        </div>
                        <p className="text-xs text-[var(--foreground)] whitespace-pre-wrap line-clamp-6">
                            {chunk.content}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
