"use client";

import { FileText, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { Source } from "@/types";
import { CATEGORY_LABELS, GuideCategory } from "@/types";

interface SourceCardProps {
  sources: Source[];
}

export function SourceCard({ sources }: SourceCardProps) {
  const [expanded, setExpanded] = useState(false);

  if (sources.length === 0) return null;

  return (
    <div className="mt-2">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-1.5 text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
      >
        <FileText size={12} />
        <span>{sources.length} source{sources.length > 1 ? "s" : ""}</span>
        {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
      </button>

      {expanded && (
        <div className="mt-2 space-y-1.5">
          {sources.map((source, index) => (
            <div
              key={index}
              className="flex items-start gap-2 p-2 rounded-lg bg-[var(--background)] border border-[var(--border)] text-xs"
            >
              <FileText size={14} className="text-[var(--accent)] mt-0.5 shrink-0" />
              <div className="min-w-0">
                <div className="font-medium text-[var(--foreground)] truncate">
                  {source.guide_title}
                </div>
                <div className="text-[var(--muted-foreground)] flex items-center gap-2">
                  <span>{source.section}</span>
                  {source.relevance_score > 0 && (
                    <span className="text-[var(--primary)]">
                      {Math.round(source.relevance_score * 100)}% match
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
