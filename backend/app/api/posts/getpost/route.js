import clientPromise from "@/app/lib/mongodb";
import { getAuthUser } from "@/app/lib/auth";
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ test: "testscucess" });
}

export async function POST(request) {
  try {
    const authUser = getAuthUser(request);
    if (!authUser) {
      return NextResponse.json(
        { insertresponse: [], error: "Authentication required" },
        { status: 401 }
      );
    }

    const client = await clientPromise;
    const db = client.db("wasteuserdtabase");
    const insertresponse = await db
      .collection("posts")
      .find({
        $or: [
          { sellerId: authUser.userId },
          { userID: authUser.userId },
          { email: authUser.email },
        ],
      })
      .sort({ _id: -1 })
      .toArray();
    return NextResponse.json({ insertresponse });
  } catch (error) {
    console.error("POST /api/posts/getpost error:", error);
    return NextResponse.json(
      { insertresponse: [], error: "Failed to fetch user posts" },
      { status: 500 }
    );
  }
}
