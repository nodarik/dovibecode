import { createSupabaseServerClient } from "@/lib/supabase/server";

async function submitAction(formData: FormData) {
  "use server";
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const message = String(formData.get("message") || "").trim();
  if (!name || !email || !message) return;
  const supabase = await createSupabaseServerClient();
  await supabase.from("messages").insert({ name, email, message });
}

export default function ContactPage() {
  return (
    <div className="space-y-6 max-w-xl">
      <h1 className="text-3xl font-bold">Contact</h1>
      <form action={submitAction} className="space-y-3">
        <input name="name" placeholder="Name" className="w-full rounded-md border bg-background p-2 text-sm" />
        <input name="email" placeholder="Email" type="email" className="w-full rounded-md border bg-background p-2 text-sm" />
        <textarea name="message" placeholder="Message" className="min-h-40 w-full rounded-md border bg-background p-2 text-sm" />
        <button className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground">Submit</button>
      </form>
    </div>
  );
}

