import clientPromise from "@/app/lib/mongodb";
import { hashPassword, normalizeEmail } from "@/app/lib/auth";
import { NextResponse } from "next/server";

const NAME_RE = /^[\p{L}\s\-']{2,50}$/u;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[1-9]\d{6,14}$/;
const PASSWORD_RE = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,64}$/;

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("wasteuserdtabase");
    const posts = await db
      .collection("users")
      .find({}, { projection: { password: 0, otp: 0, otpExpiresAt: 0 } })
      .toArray();
    return NextResponse.json({ posts });
  } catch (error) {
    console.error("GET /api/adduser error:", error);
    return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const fetdata = await request.json();
    const name = String(fetdata?.name || "").trim();
    const email = normalizeEmail(fetdata?.email);
    const password = String(fetdata?.password || "");
    const rawPhone = String(fetdata?.mobialNum || "").trim();
    const mobialNum = rawPhone.replace(/[\s\-()]/g, "");
    const acceptedTerms = Boolean(fetdata?.acceptedTerms);

    if (!NAME_RE.test(name)) {
      return NextResponse.json(
        {
          message: "invalid_name",
          error: "Full name must be 2–50 characters (letters, spaces, hyphens, apostrophes).",
        },
        { status: 400 }
      );
    }

    if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
      return NextResponse.json(
        { message: "invalid_email", error: "Please enter a valid email address (max 254 chars)." },
        { status: 400 }
      );
    }

    if (mobialNum && !PHONE_RE.test(mobialNum)) {
      return NextResponse.json(
        {
          message: "invalid_mobile",
          error: "Phone must be a valid 7–15 digit or E.164 number.",
        },
        { status: 400 }
      );
    }

    if (!PASSWORD_RE.test(password)) {
      return NextResponse.json(
        {
          message: "weak_password",
          error:
            "Password must be 8–64 characters with uppercase, lowercase, number, and symbol.",
        },
        { status: 400 }
      );
    }

    if (!acceptedTerms) {
      return NextResponse.json(
        {
          message: "terms_required",
          error: "You must accept the Terms & Privacy Policy.",
        },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("wasteuserdtabase");
    const existing = await db.collection("users").findOne({ email });

    if (existing) {
      return NextResponse.json(
        { message: "exists", error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    const dbres = await db.collection("users").insertOne({
      name,
      email,
      mobialNum,
      acceptedTerms: true,
      password: hashPassword(password),
      createdAt: new Date(),
    });

    if (dbres.acknowledged) {
      return NextResponse.json({ message: "addedd" }, { status: 201 });
    }

    return NextResponse.json({ message: "failed" }, { status: 500 });
  } catch (error) {
    console.error("POST /api/adduser error:", error);
    return NextResponse.json(
      { message: "failed", error: "Failed to create user" },
      { status: 500 }
    );
  }
}
