"use client";

import { useState, useEffect, useRef } from "react";
import { Message } from "@/types";
import { SourceCard } from "./SourceCard";
import { RelatedResources } from "./RelatedResources";
import { FeedbackButtons } from "./FeedbackButtons";
import { StreamingIndicator } from "./StreamingIndicator";
import { Heart, User } from "lucide-react";

interface MessageBubbleProps {
  message: Message;
  conversationId: string;
}

/**
 * Typewriter hook adapted from AIKit StreamingMessage component.
 * Animates new characters as they arrive during SSE streaming.
 */
function useTypewriter(content: string, isStreaming: boolean, speed = 12) {
  const [displayed, setDisplayed] = useState("");
  const prevRef = useRef("");
  const timerRef = useRef<NodeJS.Timeout>(undefined);

  useEffect(() => {
    // If not streaming or animation disabled, show content immediately
    if (!isStreaming) {
      setDisplayed(content);
      prevRef.current = content;
      return;
    }

    const prev = prevRef.current;
    const newChars = content.slice(prev.length);

    if (newChars.length > 0) {
      let idx = 0;
      const animate = () => {
        if (idx < newChars.length) {
          // Batch multiple chars per frame for fast streams
          const batchSize = Math.max(1, Math.floor(newChars.length / 20));
          idx = Math.min(idx + batchSize, newChars.length);
          setDisplayed(prev + newChars.slice(0, idx));
          timerRef.current = setTimeout(animate, speed);
        } else {
          prevRef.current = content;
        }
      };
      animate();
    } else if (content.length < prev.length) {
      setDisplayed(content);
      prevRef.current = content;
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [content, isStreaming, speed]);

  // When streaming completes, ensure we show the full content
  useEffect(() => {
    if (!isStreaming && content) {
      setDisplayed(content);
      prevRef.current = content;
    }
  }, [isStreaming, content]);

  return displayed;
}

export function MessageBubble({ message, conversationId }: MessageBubbleProps) {
  const isUser = message.role === "user";
  const isStreaming = !!message.isStreaming;
  const hasContent = message.content.length > 0;

  // Typewriter animation for assistant messages during streaming
  const displayedContent = useTypewriter(message.content, isStreaming);

  // Streaming with no content yet — show loading indicator
  if (isStreaming && !hasContent) {
    return (
      <div className="flex gap-3 px-4">
        <div className="w-8 h-8 rounded-full bg-[var(--primary)]/10 flex items-center justify-center shrink-0">
          <Heart size={16} className="text-[var(--primary)]" />
        </div>
        <div className="flex-1">
          <StreamingIndicator />
        </div>
      </div>
    );
  }

  if (isUser) {
    return (
      <div className="flex gap-3 px-4 justify-end">
        <div className="max-w-[80%] bg-[var(--primary)] text-white px-4 py-3 rounded-2xl rounded-tr-md">
          <p className="text-sm leading-relaxed">{message.content}</p>
        </div>
        <div className="w-8 h-8 rounded-full bg-[var(--muted)] flex items-center justify-center shrink-0">
          <User size={16} className="text-[var(--muted-foreground)]" />
        </div>
      </div>
    );
  }

  // Assistant message — with typewriter animation during streaming
  const contentToRender = isStreaming ? displayedContent : message.content;

  return (
    <div className="flex gap-3 px-4">
      <div className="w-8 h-8 rounded-full bg-[var(--primary)]/10 flex items-center justify-center shrink-0">
        <Heart size={16} className="text-[var(--primary)]" />
      </div>
      <div className="flex-1 max-w-[85%]">
        <div className="bg-[var(--muted)] px-4 py-3 rounded-2xl rounded-tl-md">
          <div className="markdown-content text-sm text-[var(--foreground)]">
            {renderMarkdown(contentToRender)}
          </div>
          {isStreaming && (
            <div className="mt-1">
              <StreamingCursor />
            </div>
          )}
        </div>
        {!isStreaming && message.sources && message.sources.length > 0 && (
          <SourceCard sources={message.sources} />
        )}
        {!isStreaming && message.sources && message.sources.length > 1 && (
          <RelatedResources sources={message.sources} />
        )}
        {!isStreaming && (
          <FeedbackButtons
            messageId={message.id}
            conversationId={conversationId}
            initialFeedback={message.feedback}
          />
        )}
      </div>
    </div>
  );
}

/** Blinking cursor shown at the end of streaming content */
function StreamingCursor() {
  return (
    <span className="inline-block w-1.5 h-4 bg-[var(--primary)] rounded-sm animate-pulse align-text-bottom" />
  );
}

function renderMarkdown(text: string): React.ReactNode {
  const lines = text.split("\n");
  const elements: React.ReactNode[] = [];
  let inList = false;
  let listItems: React.ReactNode[] = [];

  const processInline = (line: string): React.ReactNode => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={i}>{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.startsWith("### ")) {
      if (inList) {
        elements.push(<ul key={`list-${i}`}>{listItems}</ul>);
        listItems = [];
        inList = false;
      }
      elements.push(<h3 key={i}>{processInline(line.slice(4))}</h3>);
      continue;
    }
    if (line.startsWith("## ")) {
      if (inList) {
        elements.push(<ul key={`list-${i}`}>{listItems}</ul>);
        listItems = [];
        inList = false;
      }
      elements.push(<h2 key={i}>{processInline(line.slice(3))}</h2>);
      continue;
    }

    if (line.trim() === "---") {
      if (inList) {
        elements.push(<ul key={`list-${i}`}>{listItems}</ul>);
        listItems = [];
        inList = false;
      }
      elements.push(<hr key={i} className="my-2 border-[var(--border)]" />);
      continue;
    }

    if (line.startsWith("- ") || line.startsWith("* ")) {
      inList = true;
      listItems.push(<li key={i}>{processInline(line.slice(2))}</li>);
      continue;
    }

    if (/^\d+\.\s/.test(line)) {
      if (inList && listItems.length > 0) {
        elements.push(<ul key={`list-${i}`}>{listItems}</ul>);
        listItems = [];
      }
      inList = true;
      listItems.push(<li key={i}>{processInline(line.replace(/^\d+\.\s/, ""))}</li>);
      continue;
    }

    if (inList) {
      const ListTag = listItems.length > 0 && /^\d/.test(lines[i - 1] || "") ? "ol" : "ul";
      elements.push(<ListTag key={`list-${i}`}>{listItems}</ListTag>);
      listItems = [];
      inList = false;
    }

    if (line.trim() === "") {
      continue;
    }

    elements.push(<p key={i}>{processInline(line)}</p>);
  }

  if (inList && listItems.length > 0) {
    elements.push(<ul key="list-end">{listItems}</ul>);
  }

  return <>{elements}</>;
}
