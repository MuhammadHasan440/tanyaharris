import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { getAdminDb, isAdminSdkConfigured } from "@/lib/firebase/admin";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function buildWelcomeHtml(email: string): string {
  return `
  <!DOCTYPE html>
  <html>
    <body style="margin:0;padding:0;background-color:#0A0A0C;font-family:Georgia,serif;color:#FFFDF8;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#0A0A0C;padding:40px 20px;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background-color:#141317;border:1px solid #D4AF37;border-radius:16px;overflow:hidden;">
              <tr>
                <td style="background:linear-gradient(135deg,#560D20 0%,#141317 100%);padding:36px 32px;text-align:center;border-bottom:1px solid rgba(212,175,55,0.3);">
                  <h1 style="margin:0;font-size:32px;color:#F5D77D;font-weight:700;">Tanya Harris ♡</h1>
                  <p style="margin:8px 0 0;font-family:Arial,sans-serif;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#D4AF37;">
                    Author · Speaker · Advocate
                  </p>
                </td>
              </tr>
              <tr>
                <td style="padding:36px 32px;">
                  <h2 style="margin:0 0 16px;font-size:24px;color:#FFFDF8;">Welcome to the Inner Circle!</h2>
                  <p style="margin:0 0 16px;font-family:Arial,sans-serif;font-size:15px;line-height:1.7;color:#E2DACB;">
                    Thank you for staying connected with Tanya Harris (${email}). You are now part of a community centered on <strong>Faith, Healing, and Purpose</strong>.
                  </p>
                  <p style="margin:0 0 24px;font-family:Arial,sans-serif;font-size:15px;line-height:1.7;color:#A8A196;">
                    You will receive devotional encouragement, upcoming book signing &amp; speaking tour dates, podcast updates, and special releases.
                  </p>
                  <div style="border-left:3px solid #D4AF37;padding-left:16px;margin:24px 0;font-style:italic;color:#F5D77D;font-size:17px;">
                    &ldquo;Stop living with questions&mdash;start living with exclamations.&rdquo;
                  </div>
                  <p style="margin:24px 0 0;font-family:Arial,sans-serif;font-size:13px;color:#A8A196;">
                    With grace and gratitude,<br/>
                    <strong style="color:#FFFDF8;">Tanya Harris</strong>
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>
  `;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body.email || "").trim().toLowerCase();

    if (!email || !EMAIL_RE.test(email) || email.length > 160) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!isAdminSdkConfigured()) {
      return NextResponse.json(
        { error: "Database is not configured on the server." },
        { status: 503 }
      );
    }

    const db = getAdminDb();
    const docId = email.replace(/[^a-z0-9._-]/g, "_");
    await db.collection("subscribers").doc(docId).set(
      {
        email,
        source: "Stay Connected",
        createdAt: new Date().toISOString(),
      },
      { merge: true }
    );

    let emailSent = false;
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT || 587);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpFrom = process.env.SMTP_FROM || smtpUser || "mrstaharris@gmail.com";

    if (smtpHost && smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"Tanya Harris" <${smtpFrom}>`,
        to: email,
        subject: "Welcome to Tanya Harris's Inner Circle ♡",
        html: buildWelcomeHtml(email),
      });
      emailSent = true;
    }

    return NextResponse.json({
      success: true,
      emailSent,
      message: "Thank you for subscribing! Welcome to the Inner Circle.",
    });
  } catch (err) {
    console.error("Newsletter subscription error:", err);
    return NextResponse.json(
      { error: "Unable to process subscription right now." },
      { status: 500 }
    );
  }
}
