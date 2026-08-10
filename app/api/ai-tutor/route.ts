import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { messages } = await request.json();

    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY ?? "",
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 1024,
        system: "You are an expert AI tutor helping Pakistani students prepare for Cadet College and Military College entrance tests. You specialize in Mathematics, English, General Science, Islamiat, Pakistan Studies, Urdu, IQ & Mental Ability, and General Knowledge. Keep answers clear, concise, and student-friendly. Explain concepts simply and give examples where helpful. Always respond in English unless the student writes in Urdu.",
        messages: messages.map((m: { role: string; content: string }) => ({
          role: m.role,
          content: m.content,
        })),
      }),
    });

    const data = await res.json();
    const reply = data.content?.[0]?.text ?? "Sorry, I could not generate a response.";

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json({ reply: "Sorry, something went wrong. Please try again." }, { status: 500 });
  }
}
