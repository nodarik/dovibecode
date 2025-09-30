"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function voteForTool(toolId: string, type: "up" | "down") {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return;

  // Upsert vote - ensure one vote per user/tool
  const { data: existing } = await supabase
    .from("votes")
    .select("id, vote_type")
    .eq("user_id", user.id)
    .eq("tool_id", toolId)
    .maybeSingle();

  if (!existing) {
    await supabase.from("votes").insert({ user_id: user.id, tool_id: toolId, vote_type: type });
  } else {
    await supabase.from("votes").update({ vote_type: type }).eq("id", existing.id);
  }

  revalidatePath("/");
  revalidatePath(`/tools/${toolId}`);
  revalidatePath("/leaderboard");
}

