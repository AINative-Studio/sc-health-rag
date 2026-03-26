"use client";

import { ThumbsUp, ThumbsDown } from "lucide-react";
import { useState } from "react";

interface FeedbackButtonsProps {
  messageId: string;
  conversationId: string;
  initialFeedback?: "positive" | "negative" | null;
}

export function FeedbackButtons({
  messageId,
  conversationId,
  initialFeedback = null,
}: FeedbackButtonsProps) {
  const [feedback, setFeedback] = useState<"positive" | "negative" | null>(
    initialFeedback
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFeedback = async (type: "positive" | "negative") => {
    if (isSubmitting || feedback === type) return;

    setIsSubmitting(true);
    setFeedback(type);

    try {
      await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          conversation_id: conversationId,
          message_id: messageId,
          feedback: type,
        }),
      });
    } catch {
      // Silently fail for demo
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex items-center gap-1 mt-2">
      <button
        onClick={() => handleFeedback("positive")}
        disabled={isSubmitting}
        className={`p-1.5 rounded-lg transition-all ${
          feedback === "positive"
            ? "bg-green-100 text-green-600"
            : "text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
        }`}
        title="Helpful"
      >
        <ThumbsUp size={14} />
      </button>
      <button
        onClick={() => handleFeedback("negative")}
        disabled={isSubmitting}
        className={`p-1.5 rounded-lg transition-all ${
          feedback === "negative"
            ? "bg-red-100 text-red-600"
            : "text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
        }`}
        title="Not helpful"
      >
        <ThumbsDown size={14} />
      </button>
      {feedback && (
        <span className="text-xs text-[var(--muted-foreground)] ml-1">
          Thanks for your feedback!
        </span>
      )}
    </div>
  );
}
