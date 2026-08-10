import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { messages } = await request.json();

    const history = messages.slice(0, -1).map((m: { role: string; content: string }) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const lastMessage = messages[messages.length - 1].content;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system_instruction: {
            parts: [{
              text: "You are an expert AI tutor helping Pakistani students prepare for Cadet College and Military College entrance tests. You specialize in Mathematics, English, General Science, Islamiat, Pakistan Studies, Urdu, IQ & Mental Ability, and General Knowledge. Keep answers clear, concise, and student-friendly. Explain concepts simply with examples. Respond in English unless the student writes in Urdu."
            }]
          },
          contents: [
            ...history,
            { role: "user", parts: [{ text: lastMessage }] }
          ],
          generationConfig: { maxOutputTokens: 1024, temperature: 0.7 },
        }),
      }
    );

    const data = await res.json();
    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "Sorry, I could not generate a response.";

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json({ reply: "Something went wrong. Please try again." }, { status: 500 });
  }
}
