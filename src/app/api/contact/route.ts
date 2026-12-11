import { NextRequest, NextResponse } from "next/server";
import { getAdminDb, isAdminSdkConfigured } from "@/lib/firebase/admin";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Basic honeypot spam protection
    if (body.website && String(body.website).trim().length > 0) {
      return NextResponse.json({ success: true });
    }

    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const phone = String(body.phone || "").trim();
    const subject = String(body.subject || "").trim();
    const eventDate = String(body.eventDate || "").trim();
    const eventLocation = String(body.eventLocation || "").trim();
    const message = String(body.message || "").trim();

    if (!name || name.length < 2 || name.length > 120) {
      return NextResponse.json(
        { error: "Please provide your full name." },
        { status: 400 }
      );
    }

    if (!email || !EMAIL_RE.test(email) || email.length > 160) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!subject) {
      return NextResponse.json(
        { error: "Please select a subject or type of inquiry." },
        { status: 400 }
      );
    }

    if (!message || message.length < 5 || message.length > 5000) {
      return NextResponse.json(
        { error: "Please enter a message (at least 5 characters)." },
        { status: 400 }
      );
    }

    if (!isAdminSdkConfigured()) {
      return NextResponse.json(
        {
          error:
            "Server database is not yet configured. Please set FIREBASE_ADMIN_* environment variables.",
        },
        { status: 503 }
      );
    }

    const db = getAdminDb();
    const docData = {
      name,
      email,
      phone,
      subject,
      eventDate,
      eventLocation,
      message,
      read: false,
      createdAt: new Date().toISOString(),
    };

    const ref = await db.collection("contactMessages").add(docData);
    return NextResponse.json({ success: true, id: ref.id }, { status: 201 });
  } catch (err) {
    console.error("Contact form API error:", err);
    return NextResponse.json(
      { error: "Failed to submit your message. Please try again." },
      { status: 500 }
    );
  }
}
