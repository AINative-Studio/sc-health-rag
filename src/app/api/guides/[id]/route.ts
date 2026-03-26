import { NextRequest, NextResponse } from "next/server";
import { guideStore, chunkStore } from "@/lib/store";

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const guide = guideStore.getById(id);

        if (!guide) {
            return NextResponse.json(
                { error: "Guide not found" },
                { status: 404 }
            );
        }

        const chunks = chunkStore.getByGuideId(id);

        return NextResponse.json({ guide, chunks });
    } catch (error) {
        console.error("Guide detail error:", error);
        return NextResponse.json(
            { error: "Failed to fetch guide" },
            { status: 500 }
        );
    }
}
