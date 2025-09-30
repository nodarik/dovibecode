import { NextResponse } from "next/server";

export async function GET() {
  const redirect = process.env.NEXT_PUBLIC_SITE_URL || "/";
  return NextResponse.redirect(redirect);
}

