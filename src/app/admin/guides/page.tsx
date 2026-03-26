"use client";

import { useEffect, useState } from "react";
import { BookOpen, Trash2, RefreshCw, Search, Eye } from "lucide-react";
import Link from "next/link";
import { Guide, GuideCategory, CATEGORY_LABELS, CATEGORY_COLORS } from "@/types";
import { EmptyState } from "@/components/shared/EmptyState";
import { addToast } from "@/components/shared/Toast";

export default function GuidesPage() {
  const [guides, setGuides] = useState<Guide[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<GuideCategory | "all">("all");

  const fetchGuides = async () => {
    setIsLoading(true);
    try {
      // Ensure seeded
      await fetch("/api/seed", { method: "POST" });
      const res = await fetch("/api/guides");
      const data = await res.json();
      setGuides(data.guides || []);
    } catch {
      addToast("error", "Failed to fetch guides");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchGuides();
  }, []);

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}"? This will remove all associated chunks.`)) {
      return;
    }

    try {
      const res = await fetch(`/api/guides?id=${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      setGuides((prev) => prev.filter((g) => g.id !== id));
      addToast("success", `"${title}" deleted`);
    } catch {
      addToast("error", "Failed to delete guide");
    }
  };

  const filteredGuides = guides.filter((guide) => {
    const matchesSearch =
      !searchQuery ||
      guide.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guide.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      categoryFilter === "all" || guide.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--foreground)] mb-1">
            Guide Library
          </h1>
          <p className="text-sm text-[var(--muted-foreground)]">
            {guides.length} guides in the knowledge base
          </p>
        </div>
        <button
          onClick={fetchGuides}
          className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[var(--border)] text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)] transition-colors"
        >
          <RefreshCw size={14} />
          Refresh
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search guides..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-[var(--border)] bg-[var(--card)] text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)]"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) =>
            setCategoryFilter(e.target.value as GuideCategory | "all")
          }
          className="px-4 py-2 rounded-xl border border-[var(--border)] bg-[var(--card)] text-sm text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)]"
        >
          <option value="all">All Categories</option>
          {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-[var(--card)] rounded-xl border border-[var(--border)] shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="px-4 py-12 text-center text-sm text-[var(--muted-foreground)]">
            Loading guides...
          </div>
        ) : filteredGuides.length === 0 ? (
          <EmptyState
            title="No guides found"
            description={
              searchQuery || categoryFilter !== "all"
                ? "Try adjusting your search or filter"
                : "Upload your first guide to get started"
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--muted)]/50">
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider">
                    Title
                  </th>
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider hidden sm:table-cell">
                    Category
                  </th>
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider hidden md:table-cell">
                    Chunks
                  </th>
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider">
                    Status
                  </th>
                  <th className="text-right px-4 py-2.5 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {filteredGuides.map((guide) => (
                  <tr
                    key={guide.id}
                    className="hover:bg-[var(--muted)]/30 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <BookOpen
                          size={14}
                          className="text-[var(--muted-foreground)] shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-[var(--foreground)] truncate">
                            {guide.title}
                          </div>
                          {guide.description && (
                            <div className="text-xs text-[var(--muted-foreground)] truncate">
                              {guide.description}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                          CATEGORY_COLORS[guide.category as GuideCategory] || ""
                        }`}
                      >
                        {CATEGORY_LABELS[guide.category as GuideCategory] ||
                          guide.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <span className="text-sm text-[var(--muted-foreground)]">
                        {guide.chunk_count}
                      </span>
                    </td>
                    <td className="px-4 py-3">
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
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          href={`/admin/guides/${guide.id}`}
                          className="p-1.5 rounded-lg text-[var(--muted-foreground)] hover:text-[var(--primary)] hover:bg-[var(--primary)]/10 transition-colors"
                          title="View guide details"
                        >
                          <Eye size={14} />
                        </Link>
                        <button
                          onClick={() => handleDelete(guide.id, guide.title)}
                          className="p-1.5 rounded-lg text-[var(--muted-foreground)] hover:text-red-600 hover:bg-red-50 transition-colors"
                          title="Delete guide"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
