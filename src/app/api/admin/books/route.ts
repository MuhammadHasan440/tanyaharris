import { NextRequest, NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/auth/adminSession";
import { getAdminDb } from "@/lib/firebase/admin";
import { DEFAULT_BOOKS } from "@/lib/catalog/defaults";

export async function GET() {
  const admin = await verifyAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const db = getAdminDb();
    let snap = await db.collection("books").get();
    if (snap.empty) {
      const now = new Date().toISOString();
      const batch = db.batch();
      for (const b of DEFAULT_BOOKS) {
        const { id, ...rest } = b;
        batch.set(db.collection("books").doc(id), {
          ...rest,
          createdAt: now,
          updatedAt: now,
        });
      }
      await batch.commit();
      snap = await db.collection("books").get();
    }
    const books = snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a: Record<string, unknown>, b: Record<string, unknown>) => {
        return Number(a.sortOrder ?? 99) - Number(b.sortOrder ?? 99);
      });
    return NextResponse.json({ books });
  } catch (err) {
    console.error("Admin GET books error:", err);
    return NextResponse.json({ error: "Failed to load books." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const admin = await verifyAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const title = String(body.title || "").trim();
    const format = String(body.format || "").trim();
    if (!title || !format) {
      return NextResponse.json(
        { error: "Title and format are required." },
        { status: 400 }
      );
    }

    const now = new Date().toISOString();
    const docData = {
      title,
      subtitle: String(body.subtitle || "").trim(),
      format,
      description: String(body.description || "").trim(),
      price: body.isExternalOnly ? 0 : Math.max(0, Number(body.price || 0)),
      coverImage: String(body.coverImage || "/assets/images/book_mockup_3d.jpg").trim(),
      available: body.available !== false,
      featured: Boolean(body.featured),
      externalUrl: String(body.externalUrl || "").trim(),
      isExternalOnly: Boolean(body.isExternalOnly),
      sortOrder: Number(body.sortOrder ?? 10),
      createdAt: now,
      updatedAt: now,
    };

    const db = getAdminDb();
    const ref = await db.collection("books").add(docData);
    return NextResponse.json({ id: ref.id, ...docData }, { status: 201 });
  } catch (err) {
    console.error("Admin POST book error:", err);
    return NextResponse.json({ error: "Failed to create book." }, { status: 500 });
  }
}
