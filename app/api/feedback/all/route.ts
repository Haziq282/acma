import { NextResponse } from "next/server";
import { feedbackService } from "@/services/feedback.service";

// GET /api/feedback/all — returns all feedback including hidden (admin only)
export async function GET() {
  try {
    const data = await feedbackService.getAllFeedback();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: "Failed to fetch feedback." }, { status: 500 });
  }
}
