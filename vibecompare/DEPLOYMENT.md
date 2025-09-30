# Deployment Guide

This guide covers deploying VibeCompare to various platforms.

## Quick Start

1. **Set up Supabase Database**
2. **Configure Environment Variables**  
3. **Deploy to Vercel**

---

## 1. Supabase Setup

### Create a New Project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the project to be fully provisioned

### Set Up Database Schema

1. Go to the SQL Editor in your Supabase dashboard
2. Copy and paste the contents of `supabase-schema.sql`
3. Click "Run" to execute the schema

### Add Sample Data (Optional)

1. In the SQL Editor, copy and paste the contents of `sample-data.sql`
2. Click "Run" to add sample tools and blog posts

### Configure Authentication

1. Go to Authentication > Providers
2. Enable Google provider
3. Add your OAuth credentials:
   - **Client ID**: Get from Google Cloud Console
   - **Client Secret**: Get from Google Cloud Console
4. Add your domain to the redirect URLs

### Get API Keys

1. Go to Project Settings > API
2. Copy the following:
   - **Project URL**
   - **Anon key**
   - **Service role key** (keep this secret!)

---

## 2. Google OAuth Setup

### Create Google OAuth App

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing one
3. Enable Google+ API
4. Go to Credentials > Create Credentials > OAuth 2.0 Client IDs
5. Set authorized redirect URIs:
   - For development: `http://localhost:3000/auth/callback`
   - For production: `https://yourdomain.com/auth/callback`
   - Supabase callback: `https://your-project.supabase.co/auth/v1/callback`

---

## 3. Environment Variables

Create `.env.local` with:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Optional: For enhanced contact form
RESEND_API_KEY=your-resend-api-key
```

---

## 4. Deploy to Vercel

### Method 1: GitHub Integration (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Configure environment variables in Vercel dashboard
6. Deploy!

### Method 2: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow the prompts
```

### Vercel Configuration

The project includes proper configuration for Vercel deployment:

- `next.config.ts` - Next.js configuration
- `middleware.ts` - Auth middleware
- Proper static file handling

---

## 5. Deploy to Other Platforms

### Netlify

1. Build the project: `npm run build`
2. Upload the `.next` folder
3. Configure environment variables
4. Set build command: `npm run build`
5. Set publish directory: `.next`

### Railway

1. Connect your GitHub repository
2. Add environment variables
3. Deploy automatically on push

### Docker

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:

```bash
docker build -t vibecompare .
docker run -p 3000:3000 vibecompare
```

---

## 6. Environment-Specific Configuration

### Development

```env
NEXT_PUBLIC_SUPABASE_URL=http://localhost:54321
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-local-anon-key
```

### Staging

```env
NEXT_PUBLIC_SUPABASE_URL=https://staging-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-staging-anon-key
```

### Production

```env
NEXT_PUBLIC_SUPABASE_URL=https://production-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-production-anon-key
```

---

## 7. Post-Deployment Checklist

### Verify Core Features

- [ ] Home page loads correctly
- [ ] Tools display properly
- [ ] Search and filtering work
- [ ] Google OAuth login works
- [ ] Voting system functions
- [ ] Comments can be posted
- [ ] Blog pages load
- [ ] Contact form submits
- [ ] Dark/light mode toggle works

### Performance Checks

- [ ] Page load times < 3 seconds
- [ ] Images load properly
- [ ] Mobile responsiveness
- [ ] SEO meta tags present

### Security Checks

- [ ] Environment variables are secure
- [ ] RLS policies are enabled
- [ ] API keys are not exposed
- [ ] HTTPS is enforced

---

## 8. Monitoring and Analytics

### Add Analytics (Optional)

1. Google Analytics
2. Vercel Analytics
3. Supabase Analytics

### Error Monitoring

1. Sentry integration
2. Vercel error tracking
3. Supabase logs

---

## 9. Custom Domain (Optional)

### Vercel Custom Domain

1. Go to your project settings in Vercel
2. Add your custom domain
3. Configure DNS records
4. Update OAuth redirect URLs

---

## 10. Troubleshooting

### Common Issues

**Build Errors**
- Check TypeScript errors
- Verify all dependencies are installed
- Check environment variables

**Authentication Issues**
- Verify OAuth credentials
- Check redirect URLs
- Confirm Supabase configuration

**Database Issues**
- Check RLS policies
- Verify database schema
- Check API keys

**Performance Issues**
- Optimize images
- Check bundle size
- Review database queries

---

## Support

If you encounter issues:

1. Check the [troubleshooting guide](README.md#troubleshooting)
2. Review Supabase and Vercel documentation
3. Create an issue in the repository
4. Contact support via the contact form

---

**Happy Deploying! 🚀**