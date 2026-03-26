"use client";

export function StreamingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-4 py-3">
      <div className="flex gap-1">
        <div
          className="w-2 h-2 rounded-full bg-[var(--primary)]"
          style={{ animation: "bounce 1.4s infinite ease-in-out", animationDelay: "0s" }}
        />
        <div
          className="w-2 h-2 rounded-full bg-[var(--primary)]"
          style={{ animation: "bounce 1.4s infinite ease-in-out", animationDelay: "0.2s" }}
        />
        <div
          className="w-2 h-2 rounded-full bg-[var(--primary)]"
          style={{ animation: "bounce 1.4s infinite ease-in-out", animationDelay: "0.4s" }}
        />
      </div>
      <span className="text-xs text-[var(--muted-foreground)] ml-1">Thinking...</span>
      <style jsx>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
          40% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
