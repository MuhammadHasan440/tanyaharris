import { getAdminDb, isAdminSdkConfigured } from "@/lib/firebase/admin";
import { DEFAULT_BOOKS, DEFAULT_MERCH } from "@/lib/catalog/defaults";
import type { BookProduct, MerchProduct } from "@/types";

export async function getPublicBooksServer(): Promise<BookProduct[]> {
  if (!isAdminSdkConfigured()) {
    return DEFAULT_BOOKS;
  }
  try {
    const db = getAdminDb();
    const snap = await db
      .collection("books")
      .where("available", "==", true)
      .get();
    if (snap.empty) {
      return DEFAULT_BOOKS;
    }
    const items = snap.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<BookProduct, "id">),
    }));
    return items.sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));
  } catch {
    return DEFAULT_BOOKS;
  }
}

export async function getPublicMerchServer(): Promise<MerchProduct[]> {
  if (!isAdminSdkConfigured()) {
    return DEFAULT_MERCH;
  }
  try {
    const db = getAdminDb();
    const snap = await db
      .collection("merchandise")
      .where("available", "==", true)
      .get();
    if (snap.empty) {
      return DEFAULT_MERCH;
    }
    const items = snap.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<MerchProduct, "id">),
    }));
    return items.sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));
  } catch {
    return DEFAULT_MERCH;
  }
}

export async function findTrustedProductById(
  id: string,
  type: "book" | "merch"
): Promise<{
  id: string;
  title: string;
  priceInCents: number;
  stock?: number;
  requiresSize?: boolean;
  sizes?: string[];
  image: string;
} | null> {
  if (isAdminSdkConfigured()) {
    try {
      const db = getAdminDb();
      const collectionName = type === "book" ? "books" : "merchandise";
      const doc = await db.collection(collectionName).doc(id).get();
      if (doc.exists) {
        const data = doc.data()!;
        if (data.available === false) return null;
        if (type === "book") {
          if (data.isExternalOnly || !data.price || data.price <= 0) return null;
          return {
            id: doc.id,
            title: String(data.title || "Book"),
            priceInCents: Math.round(Number(data.price) * 100),
            image: String(data.coverImage || "/assets/images/book_mockup_3d.jpg"),
          };
        } else {
          return {
            id: doc.id,
            title: String(data.name || "Merchandise"),
            priceInCents: Math.round(Number(data.price) * 100),
            stock: typeof data.stock === "number" ? data.stock : 99,
            requiresSize: Boolean(data.requiresSize),
            sizes: Array.isArray(data.sizes) ? data.sizes : [],
            image: String(data.image || "/assets/images/merch_collection.jpg"),
          };
        }
      }
    } catch {
      // Fall through to defaults if Firestore read fails
    }
  }

  if (type === "book") {
    const found = DEFAULT_BOOKS.find((b) => b.id === id && b.available && !b.isExternalOnly);
    if (!found || found.price <= 0) return null;
    return {
      id: found.id,
      title: found.title,
      priceInCents: Math.round(found.price * 100),
      image: found.coverImage,
    };
  } else {
    const found = DEFAULT_MERCH.find((m) => m.id === id && m.available);
    if (!found) return null;
    return {
      id: found.id,
      title: found.name,
      priceInCents: Math.round(found.price * 100),
      stock: found.stock,
      requiresSize: found.requiresSize,
      sizes: found.sizes,
      image: found.image,
    };
  }
}
