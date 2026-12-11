import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase/client";
import { DEFAULT_BOOKS, DEFAULT_MERCH } from "@/lib/catalog/defaults";
import type { BookProduct, MerchProduct } from "@/types";

export async function fetchPublicBooksClient(): Promise<BookProduct[]> {
  try {
    const q = query(collection(db, "books"), where("available", "==", true));
    const snap = await getDocs(q);
    if (snap.empty) return DEFAULT_BOOKS;
    const items = snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<BookProduct, "id">),
    }));
    return items.sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));
  } catch {
    return DEFAULT_BOOKS;
  }
}

export async function fetchPublicMerchClient(): Promise<MerchProduct[]> {
  try {
    const q = query(collection(db, "merchandise"), where("available", "==", true));
    const snap = await getDocs(q);
    if (snap.empty) return DEFAULT_MERCH;
    const items = snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<MerchProduct, "id">),
    }));
    return items.sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));
  } catch {
    return DEFAULT_MERCH;
  }
}
