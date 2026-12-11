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
      .collection("contactMessages")
      .orderBy("createdAt", "desc")
      .limit(200)
      .get();
    const messages = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    return NextResponse.json({ messages });
  } catch (err) {
    console.error("Admin GET messages error:", err);
    return NextResponse.json(
      { error: "Failed to load contact messages." },
      { status: 500 }
    );
  }
}
