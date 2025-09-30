import Link from "next/link";
import { ToggleThemeButton } from "@/components/ui/toggle-theme";
import { Button } from "@/components/ui/button";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function Header() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <header className="fixed top-0 inset-x-0 z-40 h-20 border-b bg-background/80 backdrop-blur">
      <div className="container mx-auto flex h-full items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <ToggleThemeButton />
        </div>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/" className="hover:underline">Home</Link>
          <Link href="/blog" className="hover:underline">Blog</Link>
          <Link href="/leaderboard" className="hover:underline">Leaderboard</Link>
          <Link href="/contact" className="hover:underline">Contact</Link>
        </nav>
        <div>
          {user ? (
            <form action="/auth/logout" method="post">
              <Button type="submit" variant="outline">Logout</Button>
            </form>
          ) : (
            <a href="/auth/login">
              <Button>Login</Button>
            </a>
          )}
        </div>
      </div>
    </header>
  );
}

