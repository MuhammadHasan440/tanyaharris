import { NextRequest, NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/auth/adminSession";
import { getAdminDb } from "@/lib/firebase/admin";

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
    const { read } = (await req.json()) as { read?: boolean };
    const db = getAdminDb();
    await db
      .collection("contactMessages")
      .doc(id)
      .update({ read: Boolean(read) });
    return NextResponse.json({ success: true, id, read: Boolean(read) });
  } catch (err) {
    console.error("Admin PATCH message error:", err);
    return NextResponse.json(
      { error: "Failed to update message." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await verifyAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const db = getAdminDb();
    await db.collection("contactMessages").doc(id).delete();
    return NextResponse.json({ success: true, id });
  } catch (err) {
    console.error("Admin DELETE message error:", err);
    return NextResponse.json(
      { error: "Failed to delete message." },
      { status: 500 }
    );
  }
}
