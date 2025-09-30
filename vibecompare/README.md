# VibeCompare

A modern web application for comparing and discovering the best coding tools and development environments. Built with Next.js 14, TypeScript, TailwindCSS, and Supabase.

## Features

### 🎯 Core Features
- **Tool Discovery**: Browse and search through a comprehensive database of coding tools
- **Community Voting**: Upvote/downvote tools to help others discover the best options
- **Favorites System**: Save your favorite tools for quick access
- **Comments & Reviews**: Share experiences and insights about different tools
- **Leaderboard**: See the most popular tools ranked by community votes

### 🎨 Design & UX
- **Responsive Design**: Optimized for desktop and mobile devices
- **Dark/Light Mode**: Toggle between themes with preference persistence
- **Modern UI**: Built with shadcn/ui components and TailwindCSS
- **Smooth Animations**: Polished interactions and transitions

### 📝 Content Management
- **Blog System**: Read insights and updates about coding tools
- **Tool Details**: Comprehensive pages with descriptions, FAQs, and screenshots
- **Search & Filtering**: Find tools by name, price, and popularity

### 🔐 Authentication & User Management
- **Google OAuth**: Secure authentication via Supabase Auth
- **User Profiles**: Personalized experience with voting history and favorites
- **Protected Actions**: Voting and commenting restricted to authenticated users

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS + shadcn/ui components
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth (Google OAuth)
- **Icons**: Lucide React
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account

### 1. Clone the Repository

```bash
git clone <repository-url>
cd vibecompare
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Project Settings > API to get your keys
3. Set up Google OAuth in Authentication > Providers
4. Run the database schema:

```sql
-- Copy and run the contents of supabase-schema.sql in your Supabase SQL editor
```

5. Optionally, add sample data:

```sql
-- Copy and run the contents of sample-data.sql
```

### 4. Environment Variables

Copy `.env.local.example` to `.env.local` and fill in your Supabase credentials:

```bash
cp .env.local.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## Project Structure

```
vibecompare/
├── app/                    # Next.js App Router pages
│   ├── auth/              # Authentication routes
│   ├── blog/              # Blog pages
│   ├── contact/           # Contact page
│   ├── leaderboard/       # Leaderboard page
│   ├── tools/             # Tool detail pages
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   ├── comments-section.tsx
│   ├── filter-bar.tsx
│   ├── footer.tsx
│   ├── header.tsx
│   ├── theme-toggle.tsx
│   └── tool-card.tsx
├── lib/                   # Utility functions
│   ├── database.ts       # Database queries
│   ├── supabase.ts       # Supabase client
│   ├── supabase-server.ts # Server-side Supabase
│   ├── theme-provider.tsx # Theme context
│   └── utils.ts          # Utility functions
├── types/                 # TypeScript definitions
│   └── index.ts
├── public/               # Static assets
├── sample-data.sql       # Sample database data
├── supabase-schema.sql   # Database schema
└── README.md
```

## Database Schema

The application uses the following main tables:

- **tools**: Store tool information (name, description, logo, etc.)
- **votes**: User votes for tools (upvote/downvote)
- **favorites**: User favorite tools
- **comments**: User comments on tools
- **comment_votes**: Votes on comments
- **blog_posts**: Blog content
- **messages**: Contact form submissions

## Key Features Implementation

### Authentication
- Google OAuth integration via Supabase Auth
- Protected routes and actions
- User session management

### Voting System
- Real-time vote updates
- Prevents duplicate votes per user
- Optimistic UI updates

### Comments System
- Nested comments support (ready for replies)
- Comment voting
- Real-time updates

### Theme System
- Dark/light mode toggle
- Preference persistence in localStorage
- System theme detection

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

The app is optimized for Vercel deployment with proper Next.js configuration.

### Environment Variables for Production

Make sure to set these in your deployment platform:

```env
NEXT_PUBLIC_SUPABASE_URL=your_production_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_production_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_production_service_role_key
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

If you have any questions or need help, please:

1. Check the documentation
2. Search existing issues
3. Create a new issue if needed
4. Contact us via the contact form

---

Built with ❤️ by the VibeCompare team