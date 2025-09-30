import Image from "next/image"
import Link from "next/link"
import { ExternalLink, Trophy, Medal, Award } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { createSupabaseServerClient } from "@/lib/supabase-server"

async function getLeaderboardData() {
  const supabase = await createSupabaseServerClient()

  const { data: tools, error } = await supabase
    .from('tools')
    .select(`
      id,
      name,
      slug,
      logo_url,
      link,
      votes!inner(vote_type)
    `)

  if (error) {
    console.error('Error fetching leaderboard data:', error)
    return []
  }

  // Process and sort tools by upvotes
  const processedTools = await Promise.all((tools || []).map(async (tool) => {
    const { data: voteData } = await supabase
      .from('votes')
      .select('vote_type')
      .eq('tool_id', tool.id)

    const upvotes = voteData?.filter(v => v.vote_type === 'up').length || 0
    const downvotes = voteData?.filter(v => v.vote_type === 'down').length || 0

    return {
      ...tool,
      upvotes,
      downvotes,
      total_votes: upvotes + downvotes
    }
  }))

  return processedTools.sort((a, b) => b.upvotes - a.upvotes)
}

export default async function LeaderboardPage() {
  const tools = await getLeaderboardData()

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-6 w-6 text-yellow-500" />
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />
      case 3:
        return <Award className="h-6 w-6 text-amber-600" />
      default:
        return <span className="text-2xl font-bold text-muted-foreground">#{rank}</span>
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Leaderboard</h1>
        <p className="text-xl text-muted-foreground">
          Top coding tools ranked by community votes
        </p>
      </div>

      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Trophy className="h-6 w-6 text-yellow-500" />
            <span>Tool Rankings</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {tools.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No tools found. Be the first to add one!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {tools.map((tool, index) => {
                const rank = index + 1
                return (
                  <div
                    key={tool.id}
                    className={`flex items-center justify-between p-4 rounded-lg border ${
                      rank <= 3 ? 'bg-muted/50' : ''
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0 w-12 flex justify-center">
                        {getRankIcon(rank)}
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        {tool.logo_url && (
                          <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-muted">
                            <Image
                              src={tool.logo_url}
                              alt={`${tool.name} logo`}
                              fill
                              className="object-cover"
                              sizes="40px"
                            />
                          </div>
                        )}
                        <div>
                          <Link 
                            href={`/tools/${tool.slug}`}
                            className="font-semibold hover:text-primary transition-colors"
                          >
                            {tool.name}
                          </Link>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className="font-semibold text-lg">
                          {tool.upvotes} votes
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {tool.total_votes} total
                        </div>
                      </div>
                      
                      <Button variant="ghost" size="sm" asChild>
                        <Link
                          href={tool.link}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="text-center mt-8">
        <p className="text-muted-foreground mb-4">
          Don&apos;t see your favorite tool? Help us grow the community!
        </p>
        <Button asChild>
          <Link href="/">Explore Tools</Link>
        </Button>
      </div>
    </div>
  )
}