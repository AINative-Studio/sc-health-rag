"use client";

import { MessageCircleQuestion } from "lucide-react";
import { SUGGESTED_QUESTIONS } from "@/lib/constants";

interface SuggestedQuestionsProps {
  onSelect: (question: string) => void;
}

export function SuggestedQuestions({ onSelect }: SuggestedQuestionsProps) {
  return (
    <div className="flex flex-col items-center justify-center py-8 px-4">
      <div className="w-16 h-16 rounded-2xl bg-[var(--primary)]/10 flex items-center justify-center mb-4">
        <MessageCircleQuestion size={32} className="text-[var(--primary)]" />
      </div>
      <h2 className="text-xl font-semibold text-[var(--foreground)] mb-1">
        Daylight Support Assistant
      </h2>
      <p className="text-sm text-[var(--muted-foreground)] mb-6 text-center max-w-md">
        Ask me anything about your Daylight device. I have access to setup guides, troubleshooting tips, and accessory recommendations.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full max-w-lg">
        {SUGGESTED_QUESTIONS.map((question, index) => (
          <button
            key={index}
            onClick={() => onSelect(question)}
            className="text-left px-4 py-3 rounded-xl border border-[var(--border)] hover:border-[var(--primary)] hover:bg-[var(--primary)]/5 transition-all text-sm text-[var(--foreground)] group"
          >
            <span className="text-[var(--primary)] mr-1.5 group-hover:mr-2 transition-all">
              &rarr;
            </span>
            {question}
          </button>
        ))}
      </div>
    </div>
  );
}
