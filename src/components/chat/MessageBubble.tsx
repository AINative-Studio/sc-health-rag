"use client";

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

export function MessageBubble({ message, conversationId }: MessageBubbleProps) {
  const isUser = message.role === "user";

  if (message.isStreaming) {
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

  return (
    <div className="flex gap-3 px-4">
      <div className="w-8 h-8 rounded-full bg-[var(--primary)]/10 flex items-center justify-center shrink-0">
        <Heart size={16} className="text-[var(--primary)]" />
      </div>
      <div className="flex-1 max-w-[85%]">
        <div className="bg-[var(--muted)] px-4 py-3 rounded-2xl rounded-tl-md">
          <div className="markdown-content text-sm text-[var(--foreground)]">
            {renderMarkdown(message.content)}
          </div>
        </div>
        {message.sources && message.sources.length > 0 && (
          <SourceCard sources={message.sources} />
        )}
        {message.sources && message.sources.length > 1 && (
          <RelatedResources sources={message.sources} />
        )}
        <FeedbackButtons
          messageId={message.id}
          conversationId={conversationId}
          initialFeedback={message.feedback}
        />
      </div>
    </div>
  );
}

function renderMarkdown(text: string): React.ReactNode {
  // Simple markdown renderer for demo
  const lines = text.split("\n");
  const elements: React.ReactNode[] = [];
  let inList = false;
  let listItems: React.ReactNode[] = [];

  const processInline = (line: string): React.ReactNode => {
    // Bold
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

    // Headings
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

    // Horizontal rule
    if (line.trim() === "---") {
      if (inList) {
        elements.push(<ul key={`list-${i}`}>{listItems}</ul>);
        listItems = [];
        inList = false;
      }
      elements.push(<hr key={i} className="my-2 border-[var(--border)]" />);
      continue;
    }

    // List items
    if (line.startsWith("- ") || line.startsWith("* ")) {
      inList = true;
      listItems.push(<li key={i}>{processInline(line.slice(2))}</li>);
      continue;
    }

    // Numbered list items
    if (/^\d+\.\s/.test(line)) {
      if (inList && listItems.length > 0) {
        elements.push(<ul key={`list-${i}`}>{listItems}</ul>);
        listItems = [];
      }
      inList = true;
      listItems.push(<li key={i}>{processInline(line.replace(/^\d+\.\s/, ""))}</li>);
      continue;
    }

    // End list if we hit a non-list line
    if (inList) {
      const ListTag = listItems.length > 0 && /^\d/.test(lines[i - 1] || "") ? "ol" : "ul";
      elements.push(<ListTag key={`list-${i}`}>{listItems}</ListTag>);
      listItems = [];
      inList = false;
    }

    // Empty line
    if (line.trim() === "") {
      continue;
    }

    // Regular paragraph
    elements.push(<p key={i}>{processInline(line)}</p>);
  }

  // Close any remaining list
  if (inList && listItems.length > 0) {
    elements.push(<ul key="list-end">{listItems}</ul>);
  }

  return <>{elements}</>;
}
