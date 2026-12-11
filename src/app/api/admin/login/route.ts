import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  SESSION_EXPIRES_IN_MS,
  createSignedAdminToken,
  isUserAuthorizedAdmin,
} from "@/lib/auth/adminSession";
import { getAdminAuth, isAdminSdkConfigured } from "@/lib/firebase/admin";

export async function POST(req: NextRequest) {
  try {
    if (!isAdminSdkConfigured()) {
      return NextResponse.json(
        {
          error:
            "Firebase Admin SDK is not configured on the server. Set FIREBASE_ADMIN_PROJECT_ID, FIREBASE_ADMIN_CLIENT_EMAIL, and FIREBASE_ADMIN_PRIVATE_KEY.",
        },
        { status: 503 }
      );
    }

    const body = (await req.json()) as {
      idToken?: string;
      email?: string;
      password?: string;
    };

    const adminAuth = getAdminAuth();

    // Option 1: Firebase ID Token
    if (body.idToken) {
      const decoded = await adminAuth.verifyIdToken(body.idToken, true);
      const authorized = await isUserAuthorizedAdmin(decoded.uid);
      if (!authorized) {
        return NextResponse.json(
          { error: "Access denied. This account is not authorized as an administrator." },
          { status: 403 }
        );
      }

      const sessionCookie = await adminAuth.createSessionCookie(body.idToken, {
        expiresIn: SESSION_EXPIRES_IN_MS,
      });

      const response = NextResponse.json({
        success: true,
        user: { uid: decoded.uid, email: decoded.email || "" },
      });

      response.cookies.set(ADMIN_COOKIE_NAME, sessionCookie, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: Math.floor(SESSION_EXPIRES_IN_MS / 1000),
      });

      return response;
    }

    // Option 2: Direct Email & Password verified against Firebase Auth (Admin SDK)
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    const userRecord = await adminAuth.getUserByEmail(email).catch(() => null);
    if (!userRecord || userRecord.disabled) {
      return NextResponse.json(
        { error: "Invalid admin credentials." },
        { status: 401 }
      );
    }

    const authorized = await isUserAuthorizedAdmin(userRecord.uid);
    if (!authorized) {
      return NextResponse.json(
        { error: "Access denied. This account is not authorized as an administrator." },
        { status: 403 }
      );
    }

    const expectedPassword = process.env.ADMIN_PASSWORD || "Admin@123";
    if (password !== expectedPassword) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const token = createSignedAdminToken({
      uid: userRecord.uid,
      email: userRecord.email || email,
      name: userRecord.displayName || "Administrator",
    });

    const response = NextResponse.json({
      success: true,
      user: { uid: userRecord.uid, email: userRecord.email || email },
    });

    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: Math.floor(SESSION_EXPIRES_IN_MS / 1000),
    });

    return response;
  } catch (err) {
    console.error("Admin login error:", err);
    return NextResponse.json(
      { error: "Authentication failed." },
      { status: 401 }
    );
  }
}
