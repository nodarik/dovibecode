import { createSupabaseServerClient } from "@/lib/supabase/server";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Link from "next/link";

type LeaderboardRow = {
  id: string;
  name: string;
  slug: string;
  logo_url: string | null;
  link: string | null;
  total_votes: number | null;
};

export default async function LeaderboardPage() {
  const supabase = await createSupabaseServerClient();

  const { data: tools } = await supabase.rpc("tools_with_vote_counts");
  // Fallback if RPC not present: compute counts with joins
  let rows: LeaderboardRow[] | null = tools as LeaderboardRow[] | null;
  if (!rows) {
    const { data } = await supabase
      .from("tools")
      .select("id, name, slug, logo_url, link");
    const { data: votes } = await supabase.from("votes").select("tool_id, vote_type");
    const voteMap = new Map<string, number>();
    (votes || []).forEach((v) => {
      const delta = v.vote_type === "up" ? 1 : -1;
      voteMap.set(v.tool_id, (voteMap.get(v.tool_id) || 0) + delta);
    });
    rows = (data || []).map((t) => ({ ...t, total_votes: voteMap.get(t.id) || 0 }));
  }

  rows = (rows || []).sort((a, b) => (b.total_votes || 0) - (a.total_votes || 0));

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Leaderboard</h1>
      <Table>
        <TableCaption>Top tools by upvotes</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Rank</TableHead>
            <TableHead>Logo</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Votes</TableHead>
            <TableHead>Link</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {(rows || []).map((r, idx) => (
            <TableRow key={r.id}>
              <TableCell>{idx + 1}</TableCell>
              <TableCell>
                <div className="relative h-8 w-8 overflow-hidden rounded">
                  {r.logo_url && <img src={r.logo_url} alt={r.name} className="h-full w-full object-contain" />}
                </div>
              </TableCell>
              <TableCell>
                <Link href={`/tools/${r.slug}`} className="hover:underline">{r.name}</Link>
              </TableCell>
              <TableCell>{r.total_votes || 0}</TableCell>
              <TableCell>
                {r.link && (
                  <a href={r.link} target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:underline">Visit</a>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

