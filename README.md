# AiFee

A creator donation and product sales platform. Support creators you love with donations and discover unique digital products. Deploy in minutes, no local setup required.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fquantnexusai%2Fai-fee&env=NEXT_PUBLIC_SUPABASE_URL,NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,ANTHROPIC_API_KEY&envDescription=Get%20keys%20from%20Supabase%20and%20Anthropic&envLink=https%3A%2F%2Fgithub.com%2Fquantnexusai%2Fai-fee%23environment-variables&project-name=ai-fee&repository-name=ai-fee)

## Features

- **Creator Pages** — Beautiful public profiles with cover images, bios, and content
- **Donation System** — One-time donations with customizable minimums and public/private visibility
- **Digital Products** — Sell ebooks, presets, sample packs, illustrations, and more
- **Funding Goals** — Set targets and track progress with your community
- **AI Writing Assistant** — Claude-powered suggestions for bios, thank-you messages, and product descriptions
- **Admin Panel** — User management, content moderation, and platform analytics
- **Local Preview** — Full UI preview with sample data, no API keys required

## Quick Start

### Step 1: Get Your API Keys

Before deploying, you'll need:

1. **Supabase** — Create a free project at [supabase.com](https://supabase.com)
2. **Anthropic** — Get an API key at [console.anthropic.com](https://console.anthropic.com)

### Step 2: Deploy to Vercel

Click the deploy button above and enter your API keys when prompted.

### Step 3: Set Up Database

Run `supabase/schema.sql` in your Supabase SQL Editor (Settings > SQL Editor).

### Step 4: Done!

Your AiFee platform is now fully functional.

## Environment Variables

| Variable | Description | Where to Get |
|----------|-------------|--------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | Supabase > Settings > API |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key | Supabase > Settings > API |
| `ANTHROPIC_API_KEY` | Claude API key | console.anthropic.com |

## Local Development

For local UI development without API keys, the app includes sample data:

- Sample creators, posts, products, and goals displayed throughout
- Any credentials work for local auth
- Simulated Claude AI responses for the writing assistant

**Note:** This is for development only. Deployment requires valid API keys.

```bash
# Clone the repo
git clone https://github.com/quantnexusai/ai-fee.git
cd ai-fee

# Install dependencies
npm install

# Start dev server (no env vars needed for preview)
npm run dev
```

## Database Schema

| Table | Purpose |
|-------|---------|
| `profiles` | User profiles with creator-specific fields |
| `payments` | Donations and purchase records |
| `posts` | Creator content updates |
| `products` | Digital products for sale |
| `goals` | Fundraising goals with progress tracking |
| `comments` | Comments on posts |
| `likes` | Post likes |
| `notifications` | System alerts for users |
| `reviews` | Product ratings and feedback |
| `follows` | Creator follow relationships |
| `visits` | Profile visit tracking |

## Tech Stack

Next.js 15 · Tailwind CSS · Supabase · Claude API · Vercel

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for local development setup.

## Need Help?

For assistance with deployment, configuration, or customization (MCP servers, AI agents, etc.), contact us at **ari@quantnexus.ai**

## License

MIT License — use freely for personal or commercial projects.
