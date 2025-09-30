export interface Tool {
  id: string
  name: string
  slug: string
  description: string
  logo_url: string
  price: string
  release_date: string
  link: string
  created_at: string
  screenshot_url?: string
  faq?: FAQ[]
  upvotes?: number
  downvotes?: number
  total_votes?: number
  is_favorited?: boolean
  user_vote?: 'up' | 'down' | null
}

export interface Vote {
  id: string
  user_id: string
  tool_id: string
  vote_type: 'up' | 'down'
  created_at: string
}

export interface Favorite {
  id: string
  user_id: string
  tool_id: string
  created_at: string
}

export interface Comment {
  id: string
  user_id: string
  tool_id: string
  content: string
  parent_id?: string
  created_at: string
  user_name?: string
  user_email?: string
  replies?: Comment[]
  upvotes?: number
  downvotes?: number
  user_vote?: 'up' | 'down' | null
}

export interface BlogPost {
  id: string
  title: string
  slug: string
  content_md: string
  author: string
  published_at: string
  excerpt?: string
  created_at: string
  updated_at?: string
}

export interface ContactMessage {
  id: string
  name: string
  email: string
  message: string
  created_at: string
}

export interface FAQ {
  question: string
  answer: string
}

export interface User {
  id: string
  email: string
  name?: string
  avatar_url?: string
  created_at: string
}

export type SortOption = 'newest' | 'oldest' | 'popularity' | 'price'
export type PriceFilter = 'all' | 'free' | 'paid'

export interface FilterOptions {
  sort: SortOption
  price: PriceFilter
  search?: string
}