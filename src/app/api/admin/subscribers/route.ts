import { NextRequest, NextResponse } from "next/server";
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
      .collection("subscribers")
      .orderBy("createdAt", "desc")
      .limit(500)
      .get();
    const subscribers = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    return NextResponse.json({ subscribers });
  } catch (err) {
    console.error("Admin GET subscribers error:", err);
    return NextResponse.json(
      { error: "Failed to load subscribers." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const admin = await verifyAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = (await req.json()) as { id?: string };
    if (!id) {
      return NextResponse.json({ error: "Missing subscriber ID." }, { status: 400 });
    }
    const db = getAdminDb();
    await db.collection("subscribers").doc(id).delete();
    return NextResponse.json({ success: true, id });
  } catch (err) {
    console.error("Admin DELETE subscriber error:", err);
    return NextResponse.json(
      { error: "Failed to delete subscriber." },
      { status: 500 }
    );
  }
}
