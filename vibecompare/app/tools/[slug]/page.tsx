import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CommentSection } from "@/components/comment-section";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function ToolDetail({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const supabase = await createSupabaseServerClient();

  const { data: tool } = await supabase
    .from("tools")
    .select("id, name, slug, description, logo_url, price, release_date, link")
    .eq("slug", slug)
    .maybeSingle();

  if (!tool) return notFound();

  // Placeholder pricing and FAQ; could be expanded with more tables
  const pricing = [
    { tier: "Free", price: tool.price || "Free", features: ["Basic usage"] },
  ];
  const faq = [
    { q: `What is ${tool.name}?`, a: tool.description },
  ];

  const { data: similar } = await supabase
    .from("tools")
    .select("id, name, slug, description, logo_url, price, link")
    .neq("id", tool.id)
    .limit(6);

  return (
    <div className="space-y-8">
      <nav className="text-sm text-muted-foreground">
        <Link href="/" className="hover:underline">Home</Link> / <span>Tools</span> / <span className="text-foreground">{tool.name}</span>
      </nav>

      <header className="flex items-center gap-4">
        {tool.logo_url && (
          <div className="relative h-16 w-16 overflow-hidden rounded">
            <Image src={tool.logo_url} alt={tool.name} fill className="object-contain" />
          </div>
        )}
        <div>
          <h1 className="text-3xl font-bold">{tool.name}</h1>
          {tool.link && (
            <a href={tool.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:underline">
              Visit website <ExternalLink className="h-4 w-4" />
            </a>
          )}
          {tool.release_date && (
            <p className="text-xs text-muted-foreground">Released {new Date(tool.release_date).toLocaleDateString()}</p>
          )}
        </div>
      </header>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Description</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground whitespace-pre-wrap">{tool.description}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pricing</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pricing.map((p) => (
                <div key={p.tier} className="rounded-md border p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{p.tier}</span>
                    <span className="text-sm text-muted-foreground">{p.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      <section>
        <Accordion type="single" collapsible>
          {faq.map((f, i) => (
            <AccordionItem value={`item-${i}`} key={i}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {similar && similar.length > 0 && (
        <section>
          <h3 className="mb-4 text-lg font-semibold">Similar tools</h3>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((s) => (
              <Card key={s.id}>
                <CardHeader>
                  <CardTitle className="text-base">
                    <Link href={`/tools/${s.slug}`} className="hover:underline">{s.name}</Link>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-3">{s.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      <CommentSection toolId={tool.id} />
    </div>
  );
}

