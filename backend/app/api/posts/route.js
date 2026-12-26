import clientPromise from "@/app/lib/mongodb";
import { getAuthUser } from "@/app/lib/auth";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("wasteuserdtabase");
    const posts = await db
      .collection("posts")
      .find()
      .sort({ _id: -1 })
      .toArray();

    const sellerIds = [
      ...new Set(
        posts
          .map((p) => p.sellerId || p.userID)
          .filter((id) => id && ObjectId.isValid(id))
      ),
    ];

    const sellerMap = new Map();
    if (sellerIds.length > 0) {
      const sellers = await db
        .collection("users")
        .find(
          { _id: { $in: sellerIds.map((id) => new ObjectId(id)) } },
          { projection: { password: 0, otp: 0, otpExpiresAt: 0 } }
        )
        .toArray();
      for (const seller of sellers) {
        sellerMap.set(String(seller._id), seller);
      }
    }

    const dbresponse = posts.map((post) => {
      const seller = sellerMap.get(String(post.sellerId || post.userID || ""));
      return {
        ...post,
        status: post.status || "available",
        sellerName: seller?.name || post.username || "",
        sellerEmail: seller?.email || post.email || "",
        sellerMobile: seller?.mobialNum || post.mobialNum || "",
      };
    });

    return NextResponse.json({ dbresponse });
  } catch (error) {
    console.error("GET /api/posts error:", error);
    return NextResponse.json(
      { error: "Failed to fetch posts", dbresponse: [] },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const authUser = getAuthUser(request);
    if (!authUser) {
      return NextResponse.json(
        { messege: "notAdded", error: "Authentication required. Please log in." },
        { status: 401 }
      );
    }

    const fetdata = await request.json();
    const type = String(fetdata?.type || "").trim();
    const quantity = String(fetdata?.quantity || "").trim();
    const location = String(fetdata?.location || "").trim();
    const description = String(fetdata?.description || "").trim();

    if (type.length < 2 || type.length > 80) {
      return NextResponse.json(
        { messege: "notAdded", error: "Material type must be 2–80 characters." },
        { status: 400 }
      );
    }
    if (!/^[0-9]+(\.[0-9]+)?(\s?(kg|g|ton|tons|tonne|tonnes|lbs))?$/i.test(quantity)) {
      return NextResponse.json(
        { messege: "notAdded", error: "Enter a valid quantity (e.g., 50 or 50 kg)." },
        { status: 400 }
      );
    }
    if (location.length < 3 || location.length > 100) {
      return NextResponse.json(
        { messege: "notAdded", error: "Location must be 3–100 characters." },
        { status: 400 }
      );
    }
    if (description.length < 10 || description.length > 500) {
      return NextResponse.json(
        { messege: "notAdded", error: "Description must be 10–500 characters." },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("wasteuserdtabase");
    const insertresponse = await db.collection("posts").insertOne({
      type,
      quantity,
      location,
      description,
      imageUrl: fetdata.imageUrl || "",
      email: authUser.email,
      username: authUser.name,
      mobialNum: fetdata.mobialNum || "",
      sellerId: authUser.userId,
      status: "available",
      createdAt: new Date(),
    });

    if (insertresponse.acknowledged) {
      return NextResponse.json(
        {
          messege: "added",
          id: insertresponse.insertedId,
        },
        { status: 201 }
      );
    }

    return NextResponse.json({ messege: "notAdded" }, { status: 500 });
  } catch (error) {
    console.error("POST /api/posts error:", error);
    return NextResponse.json(
      { messege: "notAdded", error: "Failed to create post" },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    const authUser = getAuthUser(request);
    if (!authUser) {
      return NextResponse.json(
        { message: false, error: "Authentication required" },
        { status: 401 }
      );
    }

    const fetdata = await request.json();
    if (!fetdata?._id || !ObjectId.isValid(fetdata._id)) {
      return NextResponse.json(
        { message: false, error: "Invalid post id" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("wasteuserdtabase");
    const posts = db.collection("posts");
    const existing = await posts.findOne({ _id: new ObjectId(fetdata._id) });

    if (!existing) {
      return NextResponse.json(
        { message: false, error: "Listing not found" },
        { status: 404 }
      );
    }

    const isOwner =
      String(existing.sellerId || existing.userID || "") === authUser.userId ||
      String(existing.email || "").toLowerCase() === authUser.email;

    if (!isOwner) {
      return NextResponse.json(
        { message: false, error: "You can only delete your own listings" },
        { status: 403 }
      );
    }

    const deleteResponse = await posts.deleteOne({ _id: new ObjectId(fetdata._id) });
    return NextResponse.json({ message: deleteResponse.acknowledged });
  } catch (error) {
    console.error("DELETE /api/posts error:", error);
    return NextResponse.json({ message: false }, { status: 500 });
  }
}

export async function PATCH(request) {
  try {
    const authUser = getAuthUser(request);
    if (!authUser) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const apijson = await request.json();
    const postId = apijson?.id || apijson?._id;
    if (!postId || !ObjectId.isValid(postId)) {
      return NextResponse.json({ error: "Invalid post id" }, { status: 400 });
    }

    const nextStatus = apijson?.status;
    if (nextStatus !== "sold" && nextStatus !== "available") {
      return NextResponse.json(
        { error: "Status must be 'sold' or 'available'" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("wasteuserdtabase");
    const posts = db.collection("posts");
    const existing = await posts.findOne({ _id: new ObjectId(postId) });

    if (!existing) {
      return NextResponse.json({ error: "Listing not found" }, { status: 404 });
    }

    const isOwner =
      String(existing.sellerId || existing.userID || "") === authUser.userId ||
      String(existing.email || "").toLowerCase() === authUser.email;

    if (!isOwner) {
      return NextResponse.json(
        { error: "You can only update your own listings" },
        { status: 403 }
      );
    }

    const dbresponse = await posts.updateOne(
      { _id: new ObjectId(postId) },
      { $set: { status: nextStatus, updatedAt: new Date() } }
    );
    return NextResponse.json({ ok: true, status: nextStatus, dbresponse });
  } catch (error) {
    console.error("PATCH /api/posts error:", error);
    return NextResponse.json({ error: "Failed to update post" }, { status: 500 });
  }
}
