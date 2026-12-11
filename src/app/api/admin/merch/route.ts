import { NextRequest, NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/auth/adminSession";
import { getAdminDb } from "@/lib/firebase/admin";
import { DEFAULT_MERCH } from "@/lib/catalog/defaults";

export async function GET() {
  const admin = await verifyAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const db = getAdminDb();
    let snap = await db.collection("merchandise").get();
    if (snap.empty) {
      const now = new Date().toISOString();
      const batch = db.batch();
      for (const m of DEFAULT_MERCH) {
        const { id, ...rest } = m;
        batch.set(db.collection("merchandise").doc(id), {
          ...rest,
          createdAt: now,
          updatedAt: now,
        });
      }
      await batch.commit();
      snap = await db.collection("merchandise").get();
    }
    const merchandise = snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a: Record<string, unknown>, b: Record<string, unknown>) => {
        return Number(a.sortOrder ?? 99) - Number(b.sortOrder ?? 99);
      });
    return NextResponse.json({ merchandise });
  } catch (err) {
    console.error("Admin GET merch error:", err);
    return NextResponse.json(
      { error: "Failed to load merchandise." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const admin = await verifyAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const price = Number(body.price);

    if (!name || Number.isNaN(price) || price < 0) {
      return NextResponse.json(
        { error: "Product name and valid price are required." },
        { status: 400 }
      );
    }

    const sizes = Array.isArray(body.sizes)
      ? body.sizes.map((s: unknown) => String(s).trim()).filter(Boolean)
      : [];
    const now = new Date().toISOString();

    const docData = {
      name,
      description: String(body.description || "").trim(),
      price,
      category: String(body.category || "apparel").trim(),
      image: String(body.image || "/assets/images/merch_collection.jpg").trim(),
      sizes,
      requiresSize: Boolean(body.requiresSize || sizes.length > 0),
      stock: Math.max(0, parseInt(String(body.stock ?? 25), 10) || 0),
      available: body.available !== false,
      featured: Boolean(body.featured),
      sortOrder: Number(body.sortOrder ?? 10),
      createdAt: now,
      updatedAt: now,
    };

    const db = getAdminDb();
    const ref = await db.collection("merchandise").add(docData);
    return NextResponse.json({ id: ref.id, ...docData }, { status: 201 });
  } catch (err) {
    console.error("Admin POST merch error:", err);
    return NextResponse.json(
      { error: "Failed to create merchandise item." },
      { status: 500 }
    );
  }
}
