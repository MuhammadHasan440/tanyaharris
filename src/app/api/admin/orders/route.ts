import { NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/auth/adminSession";
import { getAdminDb } from "@/lib/firebase/admin";

export async function GET() {
  const admin = await verifyAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const db = getAdminDb();
    const snap = await db
      .collection("orders")
      .orderBy("createdAt", "desc")
      .limit(200)
      .get();
    const orders = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    return NextResponse.json({ orders });
  } catch (err) {
    console.error("Admin GET orders error:", err);
    return NextResponse.json({ error: "Failed to load orders." }, { status: 500 });
  }
}
