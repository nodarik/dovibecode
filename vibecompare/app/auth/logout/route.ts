import { NextResponse } from "next/server";
import { createSupabaseRouteHandlerClient } from "@/lib/supabase/server";

export async function POST() {
  const supabase = await createSupabaseRouteHandlerClient();
  await supabase.auth.signOut();
  const redirect = process.env.NEXT_PUBLIC_SITE_URL || "/";
  return NextResponse.redirect(redirect);
}

