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
    const body = await req.json();
    const updates: Record<string, unknown> = {
      updatedAt: new Date().toISOString(),
    };

    if (body.name !== undefined) updates.name = String(body.name).trim();
    if (body.description !== undefined) updates.description = String(body.description).trim();
    if (body.price !== undefined) updates.price = Math.max(0, Number(body.price));
    if (body.category !== undefined) updates.category = String(body.category).trim();
    if (body.image !== undefined) updates.image = String(body.image).trim();
    if (body.sizes !== undefined) {
      const sizes = Array.isArray(body.sizes)
        ? body.sizes.map((s: unknown) => String(s).trim()).filter(Boolean)
        : [];
      updates.sizes = sizes;
      updates.requiresSize = Boolean(body.requiresSize ?? sizes.length > 0);
    }
    if (body.stock !== undefined) updates.stock = Math.max(0, Number(body.stock));
    if (body.available !== undefined) updates.available = Boolean(body.available);
    if (body.featured !== undefined) updates.featured = Boolean(body.featured);
    if (body.sortOrder !== undefined) updates.sortOrder = Number(body.sortOrder);

    const db = getAdminDb();
    await db.collection("merchandise").doc(id).update(updates);
    return NextResponse.json({ success: true, id, ...updates });
  } catch (err) {
    console.error("Admin PATCH merch error:", err);
    return NextResponse.json(
      { error: "Failed to update merchandise item." },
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
    await db.collection("merchandise").doc(id).delete();
    return NextResponse.json({ success: true, id });
  } catch (err) {
    console.error("Admin DELETE merch error:", err);
    return NextResponse.json(
      { error: "Failed to delete merchandise item." },
      { status: 500 }
    );
  }
}
