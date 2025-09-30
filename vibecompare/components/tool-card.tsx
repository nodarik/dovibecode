/* using standard img to avoid remote image config */
import Link from "next/link";
import { ExternalLink, Star, ThumbsDown, ThumbsUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { type Tool } from "@/types/db";

interface ToolCardProps {
  tool: Tool;
}

export function ToolCard({ tool }: ToolCardProps) {
  return (
    <Card className="flex flex-col">
      <CardHeader className="flex-row items-center gap-3">
        <div className="relative h-10 w-10 overflow-hidden rounded">
          {tool.logo_url ? (
            <img src={tool.logo_url} alt={tool.name} className="h-full w-full object-contain" />
          ) : (
            <div className="h-full w-full bg-muted" />
          )}
        </div>
        <div className="flex-1">
          <CardTitle className="text-base">
            <Link href={`/tools/${tool.slug}`} className="hover:underline">
              {tool.name}
            </Link>
          </CardTitle>
          <a
            href={tool.link || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className={cn("inline-flex items-center gap-1 text-xs text-muted-foreground hover:underline", !tool.link && "pointer-events-none opacity-50")}
          >
            Visit <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4">
        <p className="text-sm text-muted-foreground line-clamp-3">{tool.description}</p>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-xs text-muted-foreground">{tool.price || "Free"}</span>
          <div className="flex items-center gap-2">
            <form action={favoriteAction.bind(null, tool.id)}>
              <Button variant="ghost" size="icon" aria-label="Favorite"><Star className="h-4 w-4" /></Button>
            </form>
            <form action={voteAction.bind(null, tool.id, "up")}>
              <Button variant="ghost" size="icon" aria-label="Upvote"><ThumbsUp className="h-4 w-4" /></Button>
            </form>
            <form action={voteAction.bind(null, tool.id, "down")}>
              <Button variant="ghost" size="icon" aria-label="Downvote"><ThumbsDown className="h-4 w-4" /></Button>
            </form>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

async function favoriteAction(toolId: string) {
  "use server";
  const { toggleFavorite } = await import("@/lib/actions/favorites");
  await toggleFavorite(toolId);
}

async function voteAction(toolId: string, type: "up" | "down") {
  "use server";
  const { voteForTool } = await import("@/lib/actions/votes");
  await voteForTool(toolId, type);
}

