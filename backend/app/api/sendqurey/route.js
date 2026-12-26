import { NextResponse } from "next/server";
import sendEmail from "@/app/lib/mail";
import clientPromise from "@/app/lib/mongodb";
import { getAuthUser } from "@/app/lib/auth";
import { ObjectId } from "mongodb";

export async function GET() {
  return NextResponse.json({ status: true });
}

export async function POST(request) {
  try {
    const authUser = getAuthUser(request);
    if (!authUser || !ObjectId.isValid(authUser.userId)) {
      return NextResponse.json(
        { mailrespnse: false, error: "Authentication required. Please log in." },
        { status: 401 }
      );
    }

    const resdata = await request.json();
    const buyerLookupId = authUser.userId;

    if (!resdata?.email || !resdata?.type) {
      return NextResponse.json(
        {
          mailrespnse: false,
          error: "Missing seller email or product type",
        },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("wasteuserdtabase");
    const userdata = await db
      .collection("users")
      .find({ _id: new ObjectId(buyerLookupId) })
      .toArray();

    if (!userdata || userdata.length === 0) {
      return NextResponse.json(
        { mailrespnse: false, error: "Buyer user not found" },
        { status: 404 }
      );
    }

    const buyer = userdata[0];
    const htmlBody = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #222;">
        <h2 style="color: #00965b;">Recycle Rally - New Buy Request</h2>
        <p>A buyer is interested in purchasing your listed material.</p>
        <h3>Product Details</h3>
        <ul>
          <li><strong>Material:</strong> ${resdata.type}</li>
          ${resdata.quantity ? `<li><strong>Quantity:</strong> ${resdata.quantity}</li>` : ""}
          ${resdata.location ? `<li><strong>Location:</strong> ${resdata.location}</li>` : ""}
        </ul>
        <h3>Buyer Details</h3>
        <ul>
          <li><strong>Name:</strong> ${buyer.name || "N/A"}</li>
          <li><strong>Email:</strong> ${buyer.email || "N/A"}</li>
          <li><strong>Mobile:</strong> ${buyer.mobialNum || "N/A"}</li>
        </ul>
        <p>
          <a href="mailto:${buyer.email || ""}">Reply to Buyer</a>
          ${buyer.mobialNum ? ` | <a href="tel:${buyer.mobialNum}">Call Buyer</a>` : ""}
        </p>
      </div>
    `;

    const mailResult = await sendEmail(
      resdata.email,
      `Recycle Rally: Buy request for ${resdata.type}`,
      `Buyer ${buyer.name} (${buyer.email}, ${buyer.mobialNum || "N/A"}) wants to buy ${resdata.type}`,
      htmlBody
    );

    if (mailResult?.ok) {
      return NextResponse.json({
        mailrespnse: true,
        message: `Notification mail sent successfully to ${resdata.email}`,
      });
    }

    return NextResponse.json(
      {
        mailrespnse: false,
        error: mailResult?.error || "Failed to send email",
      },
      { status: 502 }
    );
  } catch (error) {
    console.error("POST /api/sendqurey error:", error);
    return NextResponse.json(
      { mailrespnse: false, error: "Failed to send buy request" },
      { status: 500 }
    );
  }
}
