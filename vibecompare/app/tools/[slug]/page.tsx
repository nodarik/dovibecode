import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ExternalLink, Calendar, ThumbsUp, ThumbsDown, Home, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { CommentsSection } from "@/components/comments-section"
import { createSupabaseServerClient } from "@/lib/supabase-server"
import { Tool, FAQ } from "@/types"

async function getTool(slug: string): Promise<Tool | null> {
  const supabase = await createSupabaseServerClient()

  const { data: tool, error } = await supabase
    .from('tools')
    .select('*')
    .eq('slug', slug)
    .single()

  if (error || !tool) {
    return null
  }

  // Get vote counts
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
}

async function getSimilarTools(currentToolId: string, limit = 3): Promise<Tool[]> {
  const supabase = await createSupabaseServerClient()

  const { data: tools, error } = await supabase
    .from('tools')
    .select('*')
    .neq('id', currentToolId)
    .limit(limit)

  if (error) {
    return []
  }

  // Get vote counts for each tool
  const toolsWithVotes = await Promise.all(
    (tools || []).map(async (tool) => {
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
    })
  )

  return toolsWithVotes
}

async function getCurrentUser() {
  const supabase = await createSupabaseServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

interface ToolPageProps {
  params: {
    slug: string
  }
}

export default async function ToolPage({ params }: ToolPageProps) {
  const tool = await getTool(params.slug)
  
  if (!tool) {
    notFound()
  }

  const [similarTools, user] = await Promise.all([
    getSimilarTools(tool.id),
    getCurrentUser()
  ])

  const faqData: FAQ[] = Array.isArray(tool.faq) ? tool.faq : []

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-8">
        <Link href="/" className="hover:text-primary transition-colors">
          <Home className="h-4 w-4" />
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/" className="hover:text-primary transition-colors">
          Tools
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground">{tool.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Tool Header */}
          <div className="flex items-start space-x-6">
            {tool.logo_url && (
              <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-muted flex-shrink-0">
                <Image
                  src={tool.logo_url}
                  alt={`${tool.name} logo`}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </div>
            )}
            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold mb-2">{tool.name}</h1>
                  <div className="flex items-center space-x-4 text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>
                        Released {new Date(tool.release_date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long'
                        })}
                      </span>
                    </div>
                    <span className="font-medium text-foreground">{tool.price}</span>
                  </div>
                </div>
                <Button asChild>
                  <Link
                    href={tool.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2"
                  >
                    <span>Visit Website</span>
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
              
              {/* Vote and Favorite Actions */}
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1 bg-muted px-3 py-1 rounded-full">
                  <ThumbsUp className="h-4 w-4" />
                  <span>{tool.upvotes}</span>
                </div>
                <div className="flex items-center space-x-1 bg-muted px-3 py-1 rounded-full">
                  <ThumbsDown className="h-4 w-4" />
                  <span>{tool.downvotes}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Screenshot */}
          {tool.screenshot_url && (
            <Card>
              <CardContent className="p-0">
                <div className="relative w-full h-96 rounded-lg overflow-hidden">
                  <Image
                    src={tool.screenshot_url}
                    alt={`${tool.name} screenshot`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 50vw"
                  />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Description */}
          <Card>
            <CardHeader>
              <CardTitle>About {tool.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                {tool.description}
              </p>
            </CardContent>
          </Card>

          {/* FAQ */}
          {faqData.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Frequently Asked Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {faqData.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger>{faq.question}</AccordionTrigger>
                      <AccordionContent>
                        <p className="text-muted-foreground">{faq.answer}</p>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          )}

          {/* Comments */}
          <Card>
            <CardHeader>
              <CardTitle>Community Discussion</CardTitle>
              <CardDescription>
                Share your experience and thoughts about {tool.name}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <CommentsSection toolId={tool.id} currentUserId={user?.id} />
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Tool Info */}
          <Card>
            <CardHeader>
              <CardTitle>Tool Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium mb-1">Price</h4>
                <p className="text-muted-foreground">{tool.price}</p>
              </div>
              <div>
                <h4 className="font-medium mb-1">Release Date</h4>
                <p className="text-muted-foreground">
                  {new Date(tool.release_date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-1">Community Votes</h4>
                <p className="text-muted-foreground">
                  {tool.total_votes} total votes
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Similar Tools */}
          {similarTools.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-4">Similar Tools</h3>
              <div className="space-y-4">
                {similarTools.map((similarTool) => (
                  <div key={similarTool.id} className="border rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      {similarTool.logo_url && (
                        <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                          <Image
                            src={similarTool.logo_url}
                            alt={`${similarTool.name} logo`}
                            fill
                            className="object-cover"
                            sizes="40px"
                          />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <Link 
                          href={`/tools/${similarTool.slug}`}
                          className="font-medium hover:text-primary transition-colors block truncate"
                        >
                          {similarTool.name}
                        </Link>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {similarTool.description}
                        </p>
                        <div className="flex items-center space-x-2 mt-2 text-sm text-muted-foreground">
                          <span>{similarTool.price}</span>
                          <span>•</span>
                          <span>{similarTool.upvotes} votes</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}