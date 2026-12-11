import { NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/auth/adminSession";

export async function GET() {
  const admin = await verifyAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ admin });
}
