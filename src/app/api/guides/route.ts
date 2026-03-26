import { NextRequest, NextResponse } from "next/server";
import { guideStore } from "@/lib/store";

export async function GET() {
  try {
    const guides = guideStore.getAll();
    return NextResponse.json({ guides });
  } catch (error) {
    console.error("Guides list error:", error);
    return NextResponse.json(
      { error: "Failed to fetch guides" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "Guide ID is required" },
        { status: 400 }
      );
    }

    const deleted = guideStore.delete(id);

    if (!deleted) {
      return NextResponse.json(
        { error: "Guide not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Guide delete error:", error);
    return NextResponse.json(
      { error: "Failed to delete guide" },
      { status: 500 }
    );
  }
}
