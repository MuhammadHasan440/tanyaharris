import crypto from "crypto";
import { cookies } from "next/headers";
import { getAdminAuth, getAdminDb, isAdminSdkConfigured } from "@/lib/firebase/admin";

export const ADMIN_COOKIE_NAME = "th_admin_session";
export const SESSION_EXPIRES_IN_MS = 60 * 60 * 24 * 5 * 1000; // 5 days

export interface AdminUser {
  uid: string;
  email: string;
  name?: string;
}

function getSigningSecret(): string {
  return (
    process.env.FIREBASE_ADMIN_PRIVATE_KEY ||
    process.env.ADMIN_SESSION_SECRET ||
    "tanya-harris-fallback-secret"
  );
}

export function createSignedAdminToken(user: AdminUser): string {
  const payload = Buffer.from(
    JSON.stringify({
      uid: user.uid,
      email: user.email,
      name: user.name || "Administrator",
      exp: Date.now() + SESSION_EXPIRES_IN_MS,
    })
  ).toString("base64url");

  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("base64url");

  return `v1.${payload}.${sig}`;
}

function verifySignedAdminToken(token: string): AdminUser | null {
  if (!token.startsWith("v1.")) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [, payload, sig] = parts;

  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("base64url");

  if (sig !== expectedSig) return null;

  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!data.exp || Date.now() > Number(data.exp)) return null;
    return {
      uid: String(data.uid),
      email: String(data.email),
      name: data.name ? String(data.name) : "Administrator",
    };
  } catch {
    return null;
  }
}

export async function isUserAuthorizedAdmin(uid: string): Promise<boolean> {
  if (!isAdminSdkConfigured()) return false;
  const adminAuth = getAdminAuth();
  const userRecord = await adminAuth.getUser(uid);
  if (userRecord.customClaims?.admin === true) {
    return true;
  }

  const adminDb = getAdminDb();
  const adminDoc = await adminDb.collection("admins").doc(uid).get();
  if (adminDoc.exists && adminDoc.data()?.active !== false) {
    return true;
  }

  if (userRecord.email) {
    const emailLower = userRecord.email.toLowerCase();
    const allowedEmails = (process.env.ADMIN_EMAILS || "mrstaharris@gmail.com")
      .split(",")
      .map((e) => e.trim().toLowerCase())
      .filter(Boolean);
    if (allowedEmails.includes(emailLower)) {
      return true;
    }

    const byEmail = await adminDb
      .collection("admins")
      .where("email", "==", emailLower)
      .limit(1)
      .get();
    if (!byEmail.empty && byEmail.docs[0].data()?.active !== false) {
      return true;
    }
  }

  return false;
}

export async function verifyAdminSession(): Promise<AdminUser | null> {
  if (!isAdminSdkConfigured()) return null;

  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!sessionCookie) return null;

  // Support signed server-side Firebase Admin session token
  if (sessionCookie.startsWith("v1.")) {
    const parsed = verifySignedAdminToken(sessionCookie);
    if (!parsed) return null;
    try {
      const authorized = await isUserAuthorizedAdmin(parsed.uid);
      return authorized ? parsed : null;
    } catch {
      return null;
    }
  }

  // Also support native Firebase session cookies
  try {
    const adminAuth = getAdminAuth();
    const decoded = await adminAuth.verifySessionCookie(sessionCookie, true);
    const authorized = await isUserAuthorizedAdmin(decoded.uid);
    if (!authorized) return null;

    return {
      uid: decoded.uid,
      email: decoded.email || "",
      name: decoded.name || "Administrator",
    };
  } catch {
    return null;
  }
}
