import { createSupabaseServerClient } from "@/lib/supabase/server";
import { FilterBar } from "@/components/filter-bar";
import { Input } from "@/components/ui/input";
import { ToolCard } from "@/components/tool-card";
import type { Tool } from "@/types/db";

export default async function Home({ searchParams }: { searchParams?: Record<string, string | string[] | undefined> }) {
  const params = searchParams || {};
  const supabase = await createSupabaseServerClient();

  const search = typeof params.q === "string" ? params.q : "";
  const sort = typeof params.sort === "string" ? params.sort : "popularity";

  let query = supabase.from("tools").select("id, name, slug, description, logo_url, price, release_date, link, created_at");
  if (search) query = query.ilike("name", `%${search}%`);

  const [{ data: tools }, { data: votes }, { data: comments }] = await Promise.all([
    query.order(sort === "newest" ? "created_at" : sort === "oldest" ? "created_at" : "name", { ascending: sort === "oldest" }),
    supabase.from("votes").select("id"),
    supabase.from("comments").select("id"),
  ]);

  const stats = {
    tools: tools?.length || 0,
    votes: votes?.length || 0,
    comments: comments?.length || 0,
  };

  return (
    <div className="space-y-8">
      <section className="text-center space-y-4">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">Find the best vibe coding tool for your project</h1>
        <form className="mx-auto max-w-xl">
          <Input name="q" placeholder="Search tools..." defaultValue={search} />
        </form>
        <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
          <span>{stats.tools} tools</span>
          <span>{stats.votes} votes</span>
          <span>{stats.comments} comments</span>
        </div>
      </section>

      <div className="flex items-center justify-between">
        <FilterBar />
      </div>

      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {((tools as Tool[]) || []).map((t) => (
          <ToolCard key={t.id} tool={t} />
        ))}
      </section>
    </div>
  );
}
