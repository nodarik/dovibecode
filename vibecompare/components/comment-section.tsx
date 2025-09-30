import { createSupabaseServerClient } from "@/lib/supabase/server";
import { addComment } from "@/lib/actions/comments";

interface CommentSectionProps {
  toolId: string;
}

export async function CommentSection({ toolId }: CommentSectionProps) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: comments } = await supabase
    .from("comments")
    .select("id, content, created_at, user_id")
    .eq("tool_id", toolId)
    .order("created_at", { ascending: false });

  async function submit(formData: FormData) {
    "use server";
    const content = String(formData.get("content") || "").trim();
    if (!content) return;
    await addComment(toolId, content);
  }

  return (
    <section className="space-y-4">
      <h3 className="text-lg font-semibold">Comments</h3>
      {user ? (
        <form action={submit} className="flex flex-col gap-2">
          <textarea name="content" className="min-h-24 w-full rounded-md border bg-background p-3 text-sm" placeholder="Share your thoughts..." />
          <button className="self-end rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground">Post</button>
        </form>
      ) : (
        <p className="text-sm text-muted-foreground">Login to post a comment.</p>
      )}
      <div className="space-y-3">
        {(comments || []).map((c) => (
          <div key={c.id} className="rounded-md border p-3">
            <p className="text-sm">{c.content}</p>
            <p className="mt-1 text-xs text-muted-foreground">{new Date(c.created_at).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

