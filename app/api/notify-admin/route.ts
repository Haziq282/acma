import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { name, email } = await request.json();

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "ACMA <onboarding@resend.dev>",
        to: process.env.ADMIN_EMAIL,
        subject: "New Student Signup — Action Required",
        html: `
          <div style="font-family:sans-serif;max-width:560px;margin:0 auto">
            <h2 style="color:#0f4c2a">New Student Registration</h2>
            <p>A new student has signed up and is waiting for your approval.</p>
            <table style="width:100%;border-collapse:collapse;margin:16px 0">
              <tr>
                <td style="padding:8px;font-weight:bold;color:#555">Name</td>
                <td style="padding:8px">${name}</td>
              </tr>
              <tr style="background:#f9f9f9">
                <td style="padding:8px;font-weight:bold;color:#555">Email</td>
                <td style="padding:8px">${email}</td>
              </tr>
            </table>
            <a href="https://acma-seven.vercel.app/admin/users"
               style="display:inline-block;background:#0f4c2a;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:bold">
              Review in Admin Panel
            </a>
            <p style="color:#999;font-size:12px;margin-top:24px">ACMA — AI Cadet & Medical Academy</p>
          </div>
        `,
      }),
    });

    if (!res.ok) {
      return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
