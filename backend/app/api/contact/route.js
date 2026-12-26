import { NextResponse } from "next/server";
import sendEmail from "@/app/lib/mail";
import { checkRateLimit, getClientIp } from "@/app/lib/rateLimit";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request) {
  try {
    const ip = getClientIp(request);
    const rl = checkRateLimit(`contact:${ip}`, 5, 10 * 60 * 1000);
    if (!rl.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: `Too many messages sent. Please try again in ${rl.retryAfterSec}s.`,
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const first = String(body?.first || "").trim();
    const last = String(body?.last || "").trim();
    const mobile = String(body?.mobile || "").replace(/[\s\-()]/g, "");
    const email = String(body?.email || "").trim().toLowerCase();
    const message = String(body?.message || "").trim();

    if (first.length < 2 || first.length > 40) {
      return NextResponse.json(
        { ok: false, error: "First name must be 2–40 characters." },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (mobile && !/^\+?[1-9]\d{6,14}$/.test(mobile)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid phone number." },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 1000) {
      return NextResponse.json(
        { ok: false, error: "Message must be 10–1000 characters." },
        { status: 400 }
      );
    }

    const adminEmail = process.env.EMAIL_USER?.trim();
    if (!adminEmail) {
      return NextResponse.json(
        { ok: false, error: "Admin email is not configured on the server." },
        { status: 500 }
      );
    }

    const fullName = `${first} ${last}`.trim();
    const htmlBody = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #222;">
        <h2 style="color: #16a34a;">Recycle Rally - New Contact Inquiry</h2>
        <p><strong>Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Mobile:</strong> ${mobile || "N/A"}</p>
        <p><strong>Message:</strong></p>
        <blockquote style="background: #f0fdf4; padding: 12px 16px; border-left: 4px solid #16a34a; margin: 8px 0;">
          ${message}
        </blockquote>
      </div>
    `;

    const mailResult = await sendEmail(
      adminEmail,
      `Recycle Rally Contact: ${fullName}`,
      `From ${fullName} (${email}, ${mobile || "N/A"}): ${message}`,
      htmlBody
    );

    if (!mailResult?.ok) {
      return NextResponse.json(
        { ok: false, error: mailResult?.error || "Failed to send message." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Thank you for reaching out! Your message has been sent to our team.",
    });
  } catch (error) {
    console.error("POST /api/contact error:", error);
    return NextResponse.json(
      { ok: false, error: "Server error while sending contact message." },
      { status: 500 }
    );
  }
}
