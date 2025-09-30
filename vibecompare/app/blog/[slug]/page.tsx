import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const supabase = await createSupabaseServerClient();
  const { data: post } = await supabase
    .from("blog_posts")
    .select("id, title, slug, content_md, author, published_at")
    .eq("slug", slug)
    .maybeSingle();

  if (!post) return null;

  const { data: related } = await supabase
    .from("blog_posts")
    .select("id, title, slug")
    .neq("id", post.id)
    .limit(3);

  return (
    <article className="prose dark:prose-invert max-w-3xl">
      <nav className="mb-4 text-sm text-muted-foreground">
        <Link href="/blog" className="hover:underline">Blog</Link> / <span className="text-foreground">{post.title}</span>
      </nav>
      <h1 className="text-3xl font-bold">{post.title}</h1>
      <p className="text-xs text-muted-foreground">
        {post.author || "VibeCompare"} · {post.published_at ? new Date(post.published_at).toLocaleDateString() : "Draft"}
      </p>
      <div className="mt-6">
        <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug, rehypeAutolinkHeadings]}>
          {post.content_md}
        </ReactMarkdown>
      </div>

      {related && related.length > 0 && (
        <section className="mt-10">
          <h3 className="text-lg font-semibold">Related posts</h3>
          <ul className="list-disc pl-5">
            {related.map((r) => (
              <li key={r.id}>
                <Link href={`/blog/${r.slug}`} className="hover:underline">{r.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}

