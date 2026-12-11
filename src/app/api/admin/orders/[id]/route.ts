import { NextRequest, NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/auth/adminSession";
import { getAdminDb } from "@/lib/firebase/admin";

const ALLOWED_STATUSES = new Set([
  "pending",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
]);

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await verifyAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const { fulfillmentStatus } = (await req.json()) as {
      fulfillmentStatus?: string;
    };

    if (!fulfillmentStatus || !ALLOWED_STATUSES.has(fulfillmentStatus)) {
      return NextResponse.json(
        { error: "Invalid fulfillment status." },
        { status: 400 }
      );
    }

    const db = getAdminDb();
    const updates = {
      fulfillmentStatus,
      updatedAt: new Date().toISOString(),
    };
    await db.collection("orders").doc(id).update(updates);
    return NextResponse.json({ success: true, id, ...updates });
  } catch (err) {
    console.error("Admin PATCH order error:", err);
    return NextResponse.json(
      { error: "Failed to update order status." },
      { status: 500 }
    );
  }
}
