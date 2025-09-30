import { cookies } from "next/headers";
import { createServerClient, type CookieOptions } from "@supabase/ssr";

export async function createSupabaseServerClient() {
  const cookieStore = await cookies();

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      get(name: string) {
        return cookieStore.get(name)?.value;
      },
      // In RSC, cookies are read-only. No-ops keep types satisfied.
      set(_name: string, _value: string, _options: CookieOptions) {},
      remove(_name: string, _options: CookieOptions) {},
    },
  });
}

export async function createSupabaseRouteHandlerClient() {
  const cookieStore = await cookies();
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
  type CookieSetter = (opts: { name: string; value: string } & CookieOptions) => void;
  const mutable = cookieStore as unknown as { set: CookieSetter; get: (name: string) => { value: string } | undefined };
  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      get(name: string) {
        return mutable.get(name)?.value;
      },
      set(name: string, value: string, options: CookieOptions) {
        mutable.set({ name, value, ...options });
      },
      remove(name: string, options: CookieOptions) {
        mutable.set({ name, value: "", ...options });
      },
    },
  });
}

