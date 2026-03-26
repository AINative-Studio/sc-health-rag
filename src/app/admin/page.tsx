"use client";

import { useEffect, useState } from "react";
import { BookOpen, MessageCircle, Database, Activity } from "lucide-react";
import { Guide } from "@/types";

export default function AdminOverview() {
  const [guides, setGuides] = useState<Guide[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Seed first, then fetch guides
    fetch("/api/seed", { method: "POST" })
      .then(() => fetch("/api/guides"))
      .then((r) => r.json())
      .then((data) => setGuides(data.guides || []))
      .catch(() => {})
      .finally(() => setIsLoading(false));
  }, []);

  const totalChunks = guides.reduce((acc, g) => acc + g.chunk_count, 0);
  const readyGuides = guides.filter((g) => g.status === "ready").length;

  const stats = [
    {
      label: "Total Guides",
      value: guides.length,
      icon: BookOpen,
      color: "text-blue-600 bg-blue-100",
    },
    {
      label: "Ready",
      value: readyGuides,
      icon: Activity,
      color: "text-green-600 bg-green-100",
    },
    {
      label: "Total Chunks",
      value: totalChunks,
      icon: Database,
      color: "text-purple-600 bg-purple-100",
    },
    {
      label: "Categories",
      value: new Set(guides.map((g) => g.category)).size,
      icon: MessageCircle,
      color: "text-amber-600 bg-amber-100",
    },
  ];

  return (
    <div className="max-w-4xl">
      <h1 className="text-2xl font-semibold text-[var(--foreground)] mb-1">
        Admin Dashboard
      </h1>
      <p className="text-sm text-[var(--muted-foreground)] mb-6">
        Manage your support guides and monitor the knowledge base.
      </p>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-[var(--card)] rounded-xl border border-[var(--border)] p-4 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-2">
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center ${stat.color}`}
              >
                <stat.icon size={18} />
              </div>
            </div>
            <div className="text-2xl font-bold text-[var(--foreground)]">
              {isLoading ? "..." : stat.value}
            </div>
            <div className="text-xs text-[var(--muted-foreground)]">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Recent Guides */}
      <div className="bg-[var(--card)] rounded-xl border border-[var(--border)] shadow-sm">
        <div className="px-4 py-3 border-b border-[var(--border)]">
          <h2 className="font-semibold text-[var(--foreground)]">
            Recent Guides
          </h2>
        </div>
        <div className="divide-y divide-[var(--border)]">
          {isLoading ? (
            <div className="px-4 py-8 text-center text-sm text-[var(--muted-foreground)]">
              Loading...
            </div>
          ) : guides.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-[var(--muted-foreground)]">
              No guides ingested yet. Upload your first guide to get started.
            </div>
          ) : (
            guides.slice(0, 5).map((guide) => (
              <div key={guide.id} className="px-4 py-3 flex items-center gap-3">
                <BookOpen
                  size={16}
                  className="text-[var(--muted-foreground)] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-[var(--foreground)] truncate">
                    {guide.title}
                  </div>
                  <div className="text-xs text-[var(--muted-foreground)]">
                    {guide.chunk_count} chunks &middot; {guide.category}
                  </div>
                </div>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full ${
                    guide.status === "ready"
                      ? "bg-green-100 text-green-700"
                      : guide.status === "processing"
                      ? "bg-amber-100 text-amber-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {guide.status}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
