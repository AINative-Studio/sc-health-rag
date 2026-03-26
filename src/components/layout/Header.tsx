"use client";

import Link from "next/link";
import { Heart, Settings } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[var(--primary)] flex items-center justify-center">
            <Heart size={18} className="text-white" />
          </div>
          <span className="font-semibold text-[var(--foreground)]">
            SC County <span className="text-[var(--muted-foreground)] font-normal">HHS Assistant</span>
          </span>
        </Link>

        <nav className="flex items-center gap-4">
          <Link
            href="/"
            className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
          >
            Chat
          </Link>
          <Link
            href="/admin"
            className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors flex items-center gap-1"
          >
            <Settings size={14} />
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
