import { NextResponse } from "next/server";
import { queryLogStore } from "@/lib/store";

export async function GET() {
    try {
        const stats = queryLogStore.getStats();
        const recentLogs = queryLogStore.getAll().slice(0, 50);

        return NextResponse.json({
            stats,
            recentLogs,
        });
    } catch (error) {
        console.error("Analytics error:", error);
        return NextResponse.json(
            { error: "Failed to fetch analytics" },
            { status: 500 }
        );
    }
}
