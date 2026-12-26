import clientPromise from "@/app/lib/mongodb";
import sendEmail from "@/app/lib/mail";
import { hashPassword, normalizeEmail } from "@/app/lib/auth";
import { checkRateLimit, getClientIp } from "@/app/lib/rateLimit";
import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const OTP_RE = /^\d{6}$/;
const PASSWORD_RE = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,64}$/;

export async function POST(request) {
  try {
    const body = await request.json();
    const action = body?.action;
    const email = normalizeEmail(body?.email);

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const ip = getClientIp(request);
    const rl = checkRateLimit(`forgot:${ip}:${email}`, 5, 10 * 60 * 1000);
    if (!rl.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: `Too many requests. Please try again in ${rl.retryAfterSec}s.`,
        },
        { status: 429 }
      );
    }

    const client = await clientPromise;
    const db = client.db("wasteuserdtabase");
    const users = db.collection("users");
    const user = await users.findOne({ email });

    if (!user) {
      return NextResponse.json(
        { ok: false, error: "User is not registered." },
        { status: 404 }
      );
    }

    if (action === "send-otp") {
      const otp = String(Math.floor(100000 + Math.random() * 900000));
      const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);

      await users.updateOne(
        { _id: user._id },
        { $set: { otp, otpExpiresAt } }
      );

      const htmlBody = `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #222;">
          <h2 style="color: #16a34a;">Recycle Rally - Password Reset OTP</h2>
          <p>Hi ${user.name || "User"},</p>
          <p>Use the following One-Time Password (OTP) to reset your Recycle Rally password. It is valid for 10 minutes.</p>
          <div style="font-size: 28px; font-weight: bold; letter-spacing: 6px; color: #15803d; padding: 12px 18px; background: #f0fdf4; border-radius: 8px; display: inline-block; margin: 10px 0;">
            ${otp}
          </div>
          <p>If you did not request this, you can safely ignore this email.</p>
        </div>
      `;

      const mailResult = await sendEmail(
        email,
        "Recycle Rally: Password Reset OTP",
        `Your Recycle Rally password reset OTP is: ${otp}`,
        htmlBody
      );

      if (!mailResult?.ok) {
        return NextResponse.json(
          { ok: false, error: mailResult?.error || "Failed to send OTP email." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message: `OTP sent to ${email}. Please check your inbox.`,
      });
    }

    if (action === "reset-password") {
      const otp = String(body?.otp || "").trim();
      const newPassword = String(body?.newPassword || "");

      if (!OTP_RE.test(otp)) {
        return NextResponse.json(
          { ok: false, error: "OTP must be a valid 6-digit code." },
          { status: 400 }
        );
      }

      if (!PASSWORD_RE.test(newPassword)) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Password must be 8–64 characters with uppercase, lowercase, number, and symbol.",
          },
          { status: 400 }
        );
      }

      if (!user.otp || user.otp !== otp) {
        return NextResponse.json(
          { ok: false, error: "Invalid OTP. Please check and try again." },
          { status: 400 }
        );
      }

      if (!user.otpExpiresAt || new Date(user.otpExpiresAt) < new Date()) {
        return NextResponse.json(
          { ok: false, error: "OTP has expired. Please request a new one." },
          { status: 400 }
        );
      }

      await users.updateOne(
        { _id: user._id },
        {
          $set: { password: hashPassword(newPassword) },
          $unset: { otp: "", otpExpiresAt: "" },
        }
      );

      return NextResponse.json({
        ok: true,
        message: "Password reset successful! You can now log in.",
      });
    }

    return NextResponse.json(
      { ok: false, error: "Invalid action." },
      { status: 400 }
    );
  } catch (error) {
    console.error("POST /api/forgot-password error:", error);
    return NextResponse.json(
      { ok: false, error: "Server error while processing password reset." },
      { status: 500 }
    );
  }
}
