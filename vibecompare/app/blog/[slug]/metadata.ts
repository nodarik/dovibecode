import type { Metadata } from "next";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function generateMetadata(
  { params }: { params: { slug: string } }
): Promise<Metadata> {
  const { slug } = params;
  const supabase = await createSupabaseServerClient();
  const { data: post } = await supabase
    .from("blog_posts")
    .select("title, content_md")
    .eq("slug", slug)
    .maybeSingle();
  return {
    title: post ? post.title : "Blog Post",
    description: post?.content_md.slice(0, 140),
  };
}

