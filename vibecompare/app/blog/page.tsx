import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function BlogListPage() {
  const supabase = await createSupabaseServerClient();
  const { data: posts } = await supabase
    .from("blog_posts")
    .select("id, title, slug, content_md, author, published_at")
    .order("published_at", { ascending: false });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Blog</h1>
      <div className="space-y-4">
        {(posts || []).map((p) => (
          <article key={p.id} className="border rounded-md p-4">
            <h2 className="text-xl font-semibold">
              <Link href={`/blog/${p.slug}`} className="hover:underline">{p.title}</Link>
            </h2>
            <p className="text-xs text-muted-foreground">
              {p.author || "VibeCompare"} · {p.published_at ? new Date(p.published_at).toLocaleDateString() : "Draft"}
            </p>
            <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{p.content_md.slice(0, 180)}...</p>
            <Link href={`/blog/${p.slug}`} className="mt-2 inline-block text-sm text-primary hover:underline">Read More</Link>
          </article>
        ))}
      </div>
    </div>
  );
}

