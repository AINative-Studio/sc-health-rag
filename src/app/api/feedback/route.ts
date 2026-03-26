import { NextRequest, NextResponse } from "next/server";
import { conversationStore } from "@/lib/store";

export async function POST(request: NextRequest) {
  try {
    const { conversation_id, message_id, feedback } = await request.json();

    if (!conversation_id || !message_id || !feedback) {
      return NextResponse.json(
        { error: "conversation_id, message_id, and feedback are required" },
        { status: 400 }
      );
    }

    if (feedback !== "positive" && feedback !== "negative") {
      return NextResponse.json(
        { error: "feedback must be 'positive' or 'negative'" },
        { status: 400 }
      );
    }

    const success = conversationStore.updateMessageFeedback(
      conversation_id,
      message_id,
      feedback
    );

    if (!success) {
      return NextResponse.json(
        { error: "Message not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Feedback error:", error);
    return NextResponse.json(
      { error: "Failed to save feedback" },
      { status: 500 }
    );
  }
}
