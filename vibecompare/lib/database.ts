import { createSupabaseServerClient } from './supabase-server'
import { Tool, BlogPost, FilterOptions } from '@/types'

export async function getTools(filters?: FilterOptions, userId?: string): Promise<Tool[]> {
  try {
    const supabase = await createSupabaseServerClient()

  let query = supabase
    .from('tools')
    .select('*')

  // Apply search filter
  if (filters?.search) {
    query = query.or(`name.ilike.%${filters.search}%,description.ilike.%${filters.search}%`)
  }

  // Apply price filter
  if (filters?.price && filters.price !== 'all') {
    if (filters.price === 'free') {
      query = query.or('price.ilike.%free%,price.ilike.%$0%')
    } else if (filters.price === 'paid') {
      query = query.not('price', 'ilike', '%free%').not('price', 'ilike', '%$0%')
    }
  }

  // Apply sorting
  if (filters?.sort) {
    switch (filters.sort) {
      case 'newest':
        query = query.order('created_at', { ascending: false })
        break
      case 'oldest':
        query = query.order('created_at', { ascending: true })
        break
      case 'popularity':
        // This is a simplified popularity sort - in production you'd want a more sophisticated algorithm
        query = query.order('created_at', { ascending: false })
        break
      case 'price':
        query = query.order('price', { ascending: true })
        break
    }
  } else {
    query = query.order('created_at', { ascending: false })
  }

  const { data: tools, error } = await query

  if (error) {
    console.error('Error fetching tools:', error)
    return []
  }

  if (!tools) return []

  // Get vote counts and user data for all tools
  const toolsWithData = await Promise.all(
    tools.map(async (tool) => {
      // Get vote counts
      const { data: voteData } = await supabase
        .from('votes')
        .select('vote_type')
        .eq('tool_id', tool.id)

      const upvotes = voteData?.filter(v => v.vote_type === 'up').length || 0
      const downvotes = voteData?.filter(v => v.vote_type === 'down').length || 0

      let userVote = null
      let isFavorited = false

      if (userId) {
        const { data: userVoteData } = await supabase
          .from('votes')
          .select('vote_type')
          .eq('user_id', userId)
          .eq('tool_id', tool.id)
          .single()

        const { data: favoriteData } = await supabase
          .from('favorites')
          .select('id')
          .eq('user_id', userId)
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
        is_favorited: isFavorited,
      }
    })
  )

  return toolsWithData
  } catch (error) {
    console.error('Error in getTools:', error)
    return []
  }
}

export async function getTool(slug: string, userId?: string): Promise<Tool | null> {
  try {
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

  let userVote = null
  let isFavorited = false

  if (userId) {
    const { data: vote } = await supabase
      .from('votes')
      .select('vote_type')
      .eq('user_id', userId)
      .eq('tool_id', tool.id)
      .single()

    const { data: favorite } = await supabase
      .from('favorites')
      .select('id')
      .eq('user_id', userId)
      .eq('tool_id', tool.id)
      .single()

    userVote = vote?.vote_type || null
    isFavorited = !!favorite
  }

  return {
    ...tool,
    upvotes,
    downvotes,
    total_votes: upvotes + downvotes,
    user_vote: userVote,
    is_favorited: isFavorited,
  }
  } catch (error) {
    console.error('Error in getTool:', error)
    return null
  }
}

export async function getToolsForLeaderboard(): Promise<Tool[]> {
  try {
    const supabase = await createSupabaseServerClient()

  const { data: tools, error } = await supabase
    .from('tools')
    .select('*')

  if (error) {
    console.error('Error fetching leaderboard tools:', error)
    return []
  }

  if (!tools) return []

  // Get vote counts for each tool
  const toolsWithVotes = await Promise.all(
    tools.map(async (tool) => {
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
        total_votes: upvotes + downvotes,
      }
    })
  )

  return toolsWithVotes.sort((a, b) => b.upvotes - a.upvotes)
  } catch (error) {
    console.error('Error in getToolsForLeaderboard:', error)
    return []
  }
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  try {
    const supabase = await createSupabaseServerClient()

  const { data: posts, error } = await supabase
    .from('blog_posts')
    .select('*')
    .order('published_at', { ascending: false })

  if (error) {
    console.error('Error fetching blog posts:', error)
    return []
  }

  return posts?.map(post => ({
    ...post,
    excerpt: post.content_md.slice(0, 200) + '...'
  })) || []
  } catch (error) {
    console.error('Error in getBlogPosts:', error)
    return []
  }
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  try {
    const supabase = await createSupabaseServerClient()

  const { data: post, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('slug', slug)
    .single()

  if (error || !post) {
    return null
  }

  return post
  } catch (error) {
    console.error('Error in getBlogPost:', error)
    return null
  }
}

export async function getStats() {
  try {
    const supabase = await createSupabaseServerClient()

  const [
    { count: toolsCount },
    { count: votesCount },
    { count: commentsCount }
  ] = await Promise.all([
    supabase.from('tools').select('*', { count: 'exact', head: true }),
    supabase.from('votes').select('*', { count: 'exact', head: true }),
    supabase.from('comments').select('*', { count: 'exact', head: true })
  ])

  return {
    tools: toolsCount || 0,
    votes: votesCount || 0,
    comments: commentsCount || 0
  }
  } catch (error) {
    console.error('Error in getStats:', error)
    return {
      tools: 0,
      votes: 0,
      comments: 0
    }
  }
}