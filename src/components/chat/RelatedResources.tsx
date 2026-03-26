"use client";

import { BookOpen } from "lucide-react";
import { Source } from "@/types";
import { CATEGORY_LABELS, GuideCategory } from "@/types";

interface RelatedResourcesProps {
    sources: Source[];
}

export function RelatedResources({ sources }: RelatedResourcesProps) {
    // Show sources beyond the first one (primary source shown in SourceCard)
    const related = sources.slice(1, 4);
    if (related.length === 0) return null;

    return (
        <div className="mt-3">
            <p className="text-xs font-medium text-[var(--muted-foreground)] mb-2">
                Related Resources
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {related.map((source, index) => {
                    const categoryLabel =
                        CATEGORY_LABELS[source.guide_title as GuideCategory] || "";
                    return (
                        <div
                            key={index}
                            className="flex items-start gap-2 p-2.5 rounded-lg border border-[var(--border)] bg-[var(--background)] hover:bg-[var(--muted)] transition-colors cursor-default"
                        >
                            <BookOpen
                                size={14}
                                className="text-[var(--primary)] mt-0.5 shrink-0"
                            />
                            <div className="min-w-0">
                                <div className="text-xs font-medium text-[var(--foreground)] truncate">
                                    {source.guide_title}
                                </div>
                                <div className="text-[10px] text-[var(--muted-foreground)] truncate">
                                    {source.section}
                                </div>
                                {categoryLabel && (
                                    <span className="inline-block mt-1 text-[10px] px-1.5 py-0.5 rounded-full bg-[var(--primary)]/10 text-[var(--primary)]">
                                        {categoryLabel}
                                    </span>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
