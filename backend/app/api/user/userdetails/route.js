import clientPromise from "@/app/lib/mongodb";
import { getAuthUser } from "@/app/lib/auth";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ resmsg: true });
}

export async function POST(request) {
  try {
    const authUser = getAuthUser(request);
    if (!authUser || !ObjectId.isValid(authUser.userId)) {
      return NextResponse.json(
        { dbresponsre: [], error: "Authentication required" },
        { status: 401 }
      );
    }

    const client = await clientPromise;
    const db = client.db("wasteuserdtabase");
    const dbresponsre = await db
      .collection("users")
      .find(
        { _id: new ObjectId(authUser.userId) },
        { projection: { password: 0, otp: 0, otpExpiresAt: 0 } }
      )
      .toArray();

    return NextResponse.json({ dbresponsre });
  } catch (error) {
    console.error("POST /api/user/userdetails error:", error);
    return NextResponse.json({ dbresponsre: [] }, { status: 500 });
  }
}
