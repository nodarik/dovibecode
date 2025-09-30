"use client"

import { useState, useEffect } from "react"
import { ToolCard } from "@/components/tool-card"
import { FilterBar } from "@/components/filter-bar"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import { Tool, FilterOptions } from "@/types"
import { createSupabaseClient } from "@/lib/supabase"

export default function HomePage() {
  const [tools, setTools] = useState<Tool[]>([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({ tools: 0, votes: 0, comments: 0 })
  const [filters, setFilters] = useState<FilterOptions>({
    sort: 'newest',
    price: 'all',
    search: ''
  })
  const [currentUserId, setCurrentUserId] = useState<string | undefined>()

  const supabase = createSupabaseClient()

  // Fetch user
  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setCurrentUserId(user?.id)
    }
    getUser()
  }, [supabase.auth])

  // Fetch tools and stats
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      
      try {
        // Fetch tools with basic query
        let query = supabase
          .from('tools')
          .select(`
            *,
            votes!inner(vote_type)
          `)

        // Apply search filter
        if (filters.search) {
          query = query.or(`name.ilike.%${filters.search}%,description.ilike.%${filters.search}%`)
        }

        // Apply price filter
        if (filters.price && filters.price !== 'all') {
          if (filters.price === 'free') {
            query = query.or('price.ilike.%free%,price.ilike.%$0%')
          } else if (filters.price === 'paid') {
            query = query.not('price', 'ilike', '%free%').not('price', 'ilike', '%$0%')
          }
        }

        // Apply sorting
        switch (filters.sort) {
          case 'newest':
            query = query.order('created_at', { ascending: false })
            break
          case 'oldest':
            query = query.order('created_at', { ascending: true })
            break
          case 'popularity':
            query = query.order('created_at', { ascending: false })
            break
          case 'price':
            query = query.order('price', { ascending: true })
            break
        }

        const { data: toolsData, error: toolsError } = await query

        if (toolsError) {
          console.error('Error fetching tools:', toolsError)
          // Fallback to simple query
          const { data: simpleTools } = await supabase
            .from('tools')
            .select('*')
            .order('created_at', { ascending: false })
          
          setTools(simpleTools || [])
        } else {
          // Process tools data to calculate votes
          const processedTools = await Promise.all((toolsData || []).map(async (tool) => {
            // Get vote counts
            const { data: voteData } = await supabase
              .from('votes')
              .select('vote_type')
              .eq('tool_id', tool.id)

            const upvotes = voteData?.filter(v => v.vote_type === 'up').length || 0
            const downvotes = voteData?.filter(v => v.vote_type === 'down').length || 0

            let userVote = null
            let isFavorited = false

            if (currentUserId) {
              const { data: userVoteData } = await supabase
                .from('votes')
                .select('vote_type')
                .eq('user_id', currentUserId)
                .eq('tool_id', tool.id)
                .single()

              const { data: favoriteData } = await supabase
                .from('favorites')
                .select('id')
                .eq('user_id', currentUserId)
                .eq('tool_id', tool.id)
                .single()

              userVote = userVoteData?.vote_type || null
              isFavorited = !!favoriteData
            }

            return {
              ...tool,
              upvotes,
              downvotes,
              total_votes: upvotes + downvotes,
              user_vote: userVote,
              is_favorited: isFavorited
            }
          }))

          setTools(processedTools)
        }

        // Fetch stats
        const [
          { count: toolsCount },
          { count: votesCount },
          { count: commentsCount }
        ] = await Promise.all([
          supabase.from('tools').select('*', { count: 'exact', head: true }),
          supabase.from('votes').select('*', { count: 'exact', head: true }),
          supabase.from('comments').select('*', { count: 'exact', head: true })
        ])

        setStats({
          tools: toolsCount || 0,
          votes: votesCount || 0,
          comments: commentsCount || 0
        })

      } catch (error) {
        console.error('Error fetching data:', error)
        setTools([])
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [filters, currentUserId, supabase])

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="text-center py-16 px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Find the best vibe coding tool for your project
        </h1>
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <Input
              placeholder="Search coding tools..."
              value={filters.search || ''}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="pl-10 h-12 text-lg"
            />
          </div>
        </div>
        <div className="flex justify-center space-x-8 text-muted-foreground">
          <div className="text-center">
            <div className="text-2xl font-bold text-foreground">{stats.tools}</div>
            <div className="text-sm">Tools</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-foreground">{stats.votes}</div>
            <div className="text-sm">Votes</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-foreground">{stats.comments}</div>
            <div className="text-sm">Comments</div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="mb-8">
        <FilterBar filters={filters} onFiltersChange={setFilters} />
      </section>

      {/* Tools Grid */}
      <section>
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-64 bg-muted rounded-lg animate-pulse" />
            ))}
          </div>
        ) : tools.length === 0 ? (
          <div className="text-center py-16">
            <h3 className="text-xl font-semibold mb-2">No tools found</h3>
            <p className="text-muted-foreground">
              {filters.search || filters.price !== 'all' 
                ? 'Try adjusting your filters' 
                : 'Be the first to add a tool!'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool) => (
              <ToolCard 
                key={tool.id} 
                tool={tool} 
                currentUserId={currentUserId}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}