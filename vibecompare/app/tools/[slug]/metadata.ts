import type { Metadata } from "next";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function generateMetadata(
  { params }: { params: { slug: string } }
): Promise<Metadata> {
  const { slug } = params;
  const supabase = await createSupabaseServerClient();
  const { data: tool } = await supabase
    .from("tools")
    .select("name, description")
    .eq("slug", slug)
    .maybeSingle();
  return {
    title: tool ? `${tool.name}` : "Tool",
    description: tool?.description || undefined,
  };
}

