import { NextResponse } from "next/server";
// Read at request time on the server. LIFF_ID deliberately has no NEXT_PUBLIC_
// prefix, so Next.js never inlines it at build time — changing it in the
// server's .env + `docker compose up -d app` takes effect without a rebuild.
export const dynamic = "force-dynamic";
export async function GET() {
  return NextResponse.json({ liffId: process.env.LIFF_ID ?? null });
}
