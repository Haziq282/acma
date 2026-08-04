import { NextResponse, type NextRequest } from "next/server";
import { feedbackService } from "@/services/feedback.service";
import type { CreateFeedbackInput } from "@/types/feedback";

// POST /api/feedback — submit new feedback
export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as CreateFeedbackInput;
    const result = await feedbackService.submitFeedback(body);

    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}

// PATCH /api/feedback — hide or restore feedback (admin only)
export async function PATCH(request: NextRequest) {
  try {
    const { id, action } = (await request.json()) as { id: string; action: "hide" | "restore" };

    if (!id || !action) {
      return NextResponse.json({ error: "Missing id or action." }, { status: 400 });
    }

    if (action === "hide") {
      await feedbackService.hideFeedback(id);
    } else {
      await feedbackService.restoreFeedback(id);
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
