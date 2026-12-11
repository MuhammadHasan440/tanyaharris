import { NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/auth/adminSession";
import { getAdminDb } from "@/lib/firebase/admin";
import { DEFAULT_BOOKS, DEFAULT_MERCH } from "@/lib/catalog/defaults";

export async function POST() {
  const admin = await verifyAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const db = getAdminDb();
    const now = new Date().toISOString();
    let seededBooks = 0;
    let seededMerch = 0;

    const booksSnap = await db.collection("books").limit(1).get();
    if (booksSnap.empty) {
      const batch = db.batch();
      for (const b of DEFAULT_BOOKS) {
        const { id, ...rest } = b;
        batch.set(db.collection("books").doc(id), {
          ...rest,
          createdAt: now,
          updatedAt: now,
        });
        seededBooks++;
      }
      await batch.commit();
    }

    const merchSnap = await db.collection("merchandise").limit(1).get();
    if (merchSnap.empty) {
      const batch = db.batch();
      for (const m of DEFAULT_MERCH) {
        const { id, ...rest } = m;
        batch.set(db.collection("merchandise").doc(id), {
          ...rest,
          createdAt: now,
          updatedAt: now,
        });
        seededMerch++;
      }
      await batch.commit();
    }

    return NextResponse.json({
      success: true,
      seededBooks,
      seededMerch,
    });
  } catch (err) {
    console.error("Seed error:", err);
    return NextResponse.json(
      { error: "Failed to seed Firestore catalog." },
      { status: 500 }
    );
  }
}
