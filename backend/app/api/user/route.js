import clientPromise from "@/app/lib/mongodb";
import {
  hashPassword,
  normalizeEmail,
  signToken,
  verifyPassword,
} from "@/app/lib/auth";
import { checkRateLimit, getClientIp } from "@/app/lib/rateLimit";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("wasteuserdtabase");
    const dbresponsre = await db
      .collection("users")
      .find({}, { projection: { password: 0, otp: 0, otpExpiresAt: 0 } })
      .toArray();
    return NextResponse.json({ dbresponsre });
  } catch (error) {
    console.error("GET /api/user error:", error);
    return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const fetdata = await request.json();
    const email = normalizeEmail(fetdata?.email);
    const password = String(fetdata?.password || "");

    const ip = getClientIp(request);
    const rl = checkRateLimit(`login:${ip}:${email}`, 10, 5 * 60 * 1000);
    if (!rl.allowed) {
      return NextResponse.json(
        {
          request: false,
          message: `Too many login attempts. Please try again in ${rl.retryAfterSec}s.`,
        },
        { status: 429 }
      );
    }

    if (!email || !password) {
      return NextResponse.json(
        { request: false, message: "Email and password are required" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("wasteuserdtabase");
    const users = db.collection("users");
    const userDoc = await users.findOne({ email });

    if (!userDoc) {
      return NextResponse.json(
        { request: false, response: false, message: "Invalid email or password" },
        { status: 401 }
      );
    }

    const { valid, needsRehash } = verifyPassword(password, userDoc.password);
    if (!valid) {
      return NextResponse.json(
        { request: false, message: "Invalid email or password" },
        { status: 401 }
      );
    }

    // Transparently upgrade legacy plaintext password to salted scrypt hash
    if (needsRehash) {
      await users.updateOne(
        { _id: userDoc._id },
        { $set: { password: hashPassword(password) } }
      );
    }

    const token = signToken({
      userId: String(userDoc._id),
      email: userDoc.email,
      name: userDoc.name,
    });

    return NextResponse.json({
      request: true,
      token,
      userId: userDoc._id,
      name: userDoc.name,
      email: userDoc.email,
      mobialNum: userDoc.mobialNum || "",
    });
  } catch (error) {
    console.error("POST /api/user error:", error);
    return NextResponse.json(
      { request: false, message: "Server error during login" },
      { status: 500 }
    );
  }
}
