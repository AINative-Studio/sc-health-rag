"use client";

import { useEffect, useState } from "react";
import { BarChart3, TrendingUp, MessageCircle, Clock, RefreshCw } from "lucide-react";
import { QueryLog } from "@/types";

interface AnalyticsStats {
    totalQueries: number;
    avgLatencyMs: number;
    positiveCount: number;
    negativeCount: number;
    satisfactionRate: number;
}

export default function AnalyticsPage() {
    const [stats, setStats] = useState<AnalyticsStats | null>(null);
    const [recentLogs, setRecentLogs] = useState<QueryLog[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const fetchAnalytics = async () => {
        setIsLoading(true);
        try {
            const res = await fetch("/api/analytics");
            const data = await res.json();
            setStats(data.stats);
            setRecentLogs(data.recentLogs || []);
        } catch {
            console.error("Failed to fetch analytics");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchAnalytics();
    }, []);

    const statCards = [
        {
            label: "Total Queries",
            value: stats?.totalQueries ?? "—",
            icon: MessageCircle,
            color: "text-blue-600 bg-blue-100",
        },
        {
            label: "Avg Response Time",
            value: stats ? `${stats.avgLatencyMs}ms` : "—",
            icon: Clock,
            color: "text-green-600 bg-green-100",
        },
        {
            label: "Satisfaction",
            value: stats && stats.totalQueries > 0 ? `${stats.satisfactionRate}%` : "—",
            icon: TrendingUp,
            color: "text-purple-600 bg-purple-100",
        },
        {
            label: "Feedback",
            value:
                stats && (stats.positiveCount + stats.negativeCount) > 0
                    ? `${stats.positiveCount}+ / ${stats.negativeCount}-`
                    : "—",
            icon: BarChart3,
            color: "text-amber-600 bg-amber-100",
        },
    ];

    return (
        <div className="max-w-4xl">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-semibold text-[var(--foreground)] mb-1">
                        Analytics
                    </h1>
                    <p className="text-sm text-[var(--muted-foreground)]">
                        Monitor query patterns and support assistant performance.
                    </p>
                </div>
                <button
                    onClick={fetchAnalytics}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[var(--border)] text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)] transition-colors"
                >
                    <RefreshCw size={14} />
                    Refresh
                </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {statCards.map((stat) => (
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
                        <div className="text-xs text-[var(--muted-foreground)]">{stat.label}</div>
                    </div>
                ))}
            </div>

            {/* Recent queries */}
            <div className="bg-[var(--card)] rounded-xl border border-[var(--border)] shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-[var(--border)]">
                    <h3 className="text-sm font-semibold text-[var(--foreground)]">
                        Recent Queries
                    </h3>
                </div>
                {isLoading ? (
                    <div className="px-4 py-8 text-center text-sm text-[var(--muted-foreground)]">
                        Loading...
                    </div>
                ) : recentLogs.length === 0 ? (
                    <div className="px-4 py-8 text-center text-sm text-[var(--muted-foreground)]">
                        No queries logged yet. Start chatting to see analytics here.
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-[var(--border)] bg-[var(--muted)]/50">
                                    <th className="text-left px-4 py-2 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider">
                                        Query
                                    </th>
                                    <th className="text-left px-4 py-2 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider hidden sm:table-cell">
                                        Sources
                                    </th>
                                    <th className="text-left px-4 py-2 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider hidden md:table-cell">
                                        Latency
                                    </th>
                                    <th className="text-left px-4 py-2 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider">
                                        Mode
                                    </th>
                                    <th className="text-left px-4 py-2 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider hidden sm:table-cell">
                                        Time
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--border)]">
                                {recentLogs.map((log) => (
                                    <tr
                                        key={log.id}
                                        className="hover:bg-[var(--muted)]/30 transition-colors"
                                    >
                                        <td className="px-4 py-2.5">
                                            <span className="text-sm text-[var(--foreground)] truncate block max-w-[250px]">
                                                {log.query}
                                            </span>
                                        </td>
                                        <td className="px-4 py-2.5 hidden sm:table-cell">
                                            <span className="text-sm text-[var(--muted-foreground)]">
                                                {log.sources_count}
                                            </span>
                                        </td>
                                        <td className="px-4 py-2.5 hidden md:table-cell">
                                            <span className="text-sm text-[var(--muted-foreground)]">
                                                {log.latency_ms}ms
                                            </span>
                                        </td>
                                        <td className="px-4 py-2.5">
                                            <span
                                                className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                                                    log.mode === "full"
                                                        ? "bg-green-100 text-green-700"
                                                        : "bg-blue-100 text-blue-700"
                                                }`}
                                            >
                                                {log.mode}
                                            </span>
                                        </td>
                                        <td className="px-4 py-2.5 hidden sm:table-cell">
                                            <span className="text-xs text-[var(--muted-foreground)]">
                                                {new Date(log.created_at).toLocaleTimeString()}
                                            </span>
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
