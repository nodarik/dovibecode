export type PriceInfo =
  | { type: "free" }
  | { type: "paid"; amountMonthly?: number | null; note?: string | null };

export interface Tool {
  id: string;
  name: string;
  slug: string;
  description: string;
  logo_url: string | null;
  price: string | null; // normalized string representation (e.g., "Free", "From $10/mo")
  release_date: string | null;
  link: string | null;
  created_at: string;
  // Derived fields
  upvotes?: number;
  downvotes?: number;
  total_votes?: number;
  is_favorite?: boolean;
}

export interface Vote {
  id: string;
  user_id: string;
  tool_id: string;
  vote_type: "up" | "down";
  created_at: string;
}

export interface Favorite {
  id: string;
  user_id: string;
  tool_id: string;
  created_at: string;
}

export interface Comment {
  id: string;
  user_id: string;
  tool_id: string;
  content: string;
  parent_id: string | null;
  created_at: string;
  user_email?: string | null;
  upvotes?: number;
  downvotes?: number;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content_md: string;
  author: string | null;
  published_at: string | null;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
}

