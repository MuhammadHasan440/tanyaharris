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

    if (body.title !== undefined) updates.title = String(body.title).trim();
    if (body.subtitle !== undefined) updates.subtitle = String(body.subtitle).trim();
    if (body.format !== undefined) updates.format = String(body.format).trim();
    if (body.description !== undefined) updates.description = String(body.description).trim();
    if (body.price !== undefined) updates.price = Math.max(0, Number(body.price));
    if (body.coverImage !== undefined) updates.coverImage = String(body.coverImage).trim();
    if (body.available !== undefined) updates.available = Boolean(body.available);
    if (body.featured !== undefined) updates.featured = Boolean(body.featured);
    if (body.externalUrl !== undefined) updates.externalUrl = String(body.externalUrl).trim();
    if (body.isExternalOnly !== undefined) updates.isExternalOnly = Boolean(body.isExternalOnly);
    if (body.sortOrder !== undefined) updates.sortOrder = Number(body.sortOrder);

    const db = getAdminDb();
    await db.collection("books").doc(id).update(updates);
    return NextResponse.json({ success: true, id, ...updates });
  } catch (err) {
    console.error("Admin PATCH book error:", err);
    return NextResponse.json({ error: "Failed to update book." }, { status: 500 });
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
    await db.collection("books").doc(id).delete();
    return NextResponse.json({ success: true, id });
  } catch (err) {
    console.error("Admin DELETE book error:", err);
    return NextResponse.json({ error: "Failed to delete book." }, { status: 500 });
  }
}
