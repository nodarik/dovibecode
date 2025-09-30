"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function addComment(toolId: string, content: string, parentId?: string | null) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return;

  await supabase.from("comments").insert({ tool_id: toolId, user_id: user.id, content, parent_id: parentId ?? null });
  revalidatePath(`/tools/${toolId}`);
}

