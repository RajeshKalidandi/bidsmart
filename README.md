<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Supabase-Database-3FCF8E?style=for-the-badge&logo=supabase" alt="Supabase" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License" />
</p>

# 🔨 BidSmart

### The Bloomberg Terminal for Auctions

BidSmart is an **open-source**, AI-powered auction price prediction and bidding strategy platform for collectors and resellers. Stop bidding blind and start winning smart.

<p align="center">
  <a href="#features">Features</a> •
  <a href="#demo">Demo</a> •
  <a href="#quick-start">Quick Start</a> •
  <a href="#api-reference">API</a> •
  <a href="#contributing">Contributing</a> •
  <a href="#license">License</a>
</p>

---

## ✨ Features

### Core Features
- **🎯 Price Predictions** - AI-powered predictions with confidence intervals based on historical auction data
- **📊 Comparable Sales** - Instant access to similar items sold recently with prices and conditions
- **🎲 Bidding Strategies** - Custom bidding strategies based on competition and optimal timing
- **📈 Market Trends** - Real-time insights into auction market dynamics

### Pro Features
- **📦 Inventory Management** - Track purchases, costs, and calculate profits automatically
- **🔔 Price Alerts** - Get notified when underpriced items hit the market
- **📋 Tax Reports** - Export data for tax filing
- **🔌 API Access** - Integrate BidSmart into your own tools

### Supported Platforms
- eBay
- Heritage Auctions
- LiveAuctioneers
- More coming soon...

## 🎬 Demo

> Live demo coming soon! For now, clone the repo and run locally.

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | Next.js 16 (App Router) |
| **Frontend** | React 19, TailwindCSS 4 |
| **Backend** | Next.js API Routes |
| **Database** | Supabase (PostgreSQL) |
| **Auth** | Supabase Auth |
| **Storage** | Supabase Storage |
| **Payments** | Stripe |
| **Email** | Resend |
| **Language** | TypeScript |

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm
- Supabase account (free tier works)
- Stripe account (for payments, optional for dev)

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/bidsmart.git
cd bidsmart
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the schema from `supabase/schema.sql`
3. Go to **Settings > API** and copy your project URL and anon key
4. (Optional) Create a storage bucket named `auction-images`

### 3. Configure Environment Variables

```bash
cp env.example .env.local
```

Edit `.env.local` with your credentials:

```env
# Required
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxx
SUPABASE_SERVICE_ROLE_KEY=eyJxxx

# Payments (optional for development)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxx
STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx
STRIPE_COLLECTOR_PRICE_ID=price_xxx
STRIPE_PRO_PRICE_ID=price_xxx

# Email (optional)
RESEND_API_KEY=re_xxx

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

## 📁 Project Structure

```
bidsmart/
├── src/
│   ├── app/
│   │   ├── (auth)/              # Login, signup, password reset
│   │   ├── (dashboard)/         # Protected dashboard pages
│   │   ├── (marketing)/         # Public pages (pricing, features, etc.)
│   │   ├── api/                 # API routes
│   │   │   ├── analyze/         # Auction analysis endpoint
│   │   │   ├── alerts/          # Alert management
│   │   │   ├── inventory/       # Inventory CRUD
│   │   │   ├── cron/            # Background jobs
│   │   │   └── stripe/          # Payment webhooks
│   │   ├── page.tsx             # Landing page
│   │   ├── error.tsx            # Error boundary
│   │   ├── loading.tsx          # Loading state
│   │   └── not-found.tsx        # 404 page
│   ├── components/
│   │   ├── ui/                  # Reusable UI components
│   │   ├── layout/              # Header, Footer
│   │   └── [feature]/           # Feature-specific components
│   ├── lib/
│   │   ├── services/            # Business logic
│   │   │   ├── prediction.ts    # Price prediction engine
│   │   │   ├── scraper.ts       # Auction scraping
│   │   │   ├── storage.ts       # Image upload
│   │   │   ├── email.ts         # Email service
│   │   │   └── alerts.ts        # Alert system
│   │   └── supabase/            # Database clients
│   └── types/                   # TypeScript types
├── supabase/
│   └── schema.sql               # Database schema
├── vercel.json                  # Cron job configuration
└── env.example                  # Environment template
```

## 📡 API Reference

### Analysis

```http
POST /api/analyze
```

Analyze an auction URL or image.

**Request:**
```json
{
  "url": "https://ebay.com/itm/123456",
  // OR
  "imageBase64": "data:image/jpeg;base64,..."
}
```

**Response:**
```json
{
  "success": true,
  "auction": {
    "title": "Vintage Rolex Submariner",
    "platform": "ebay",
    "currentPrice": 8500
  },
  "prediction": {
    "low": 9200,
    "high": 11800,
    "median": 10500,
    "confidence": 87
  },
  "biddingStrategy": {
    "maxBid": 9100,
    "optimalBidTime": "Final 30 seconds",
    "winProbability": 72
  }
}
```

### Alerts (Pro)

```http
GET /api/alerts          # List alerts
POST /api/alerts         # Create alert
PATCH /api/alerts/:id    # Update alert
DELETE /api/alerts/:id   # Delete alert
```

### Inventory (Pro)

```http
GET /api/inventory       # List inventory
POST /api/inventory      # Add item
```

## 🔧 Configuration

### Cron Jobs

The app includes background jobs for:
- **Alert scanning** - Every 15 minutes
- **Monthly usage reset** - 1st of each month

Configure in `vercel.json` or your preferred cron service.

### Stripe Setup

1. Create products in Stripe Dashboard:
   - **Collector Plan**: $29/month
   - **Pro Plan**: $99/month
2. Copy price IDs to environment variables
3. Set up webhook endpoint: `https://yourdomain.com/api/stripe/webhook`

Events to listen for:
- `checkout.session.completed`
- `customer.subscription.updated`
- `customer.subscription.deleted`
- `invoice.payment_failed`

## 🤝 Contributing

We love contributions! See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

### Quick Contribution Guide

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Run tests: `npm run test`
5. Commit: `git commit -m 'Add amazing feature'`
6. Push: `git push origin feature/amazing-feature`
7. Open a Pull Request

### Development Commands

```bash
npm run dev          # Start development server
npm run build        # Production build
npm run lint         # Run ESLint
npm run type-check   # TypeScript check
```

## 📊 Pricing Tiers

| Feature | Free | Collector | Pro |
|---------|:----:|:---------:|:---:|
| Analyses/month | 5 | 100 | ∞ |
| Price predictions | ✓ | ✓ | ✓ |
| Platforms | eBay | All | All |
| Comparable sales | - | ✓ | ✓ |
| Bidding strategies | - | ✓ | ✓ |
| Market trends | - | ✓ | ✓ |
| Inventory management | - | - | ✓ |
| Price alerts | - | - | ✓ |
| API access | - | - | ✓ |
| **Price** | Free | $29/mo | $99/mo |

## 🚢 Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/bidsmart)

1. Click the button above or import from GitHub
2. Add environment variables
3. Deploy!

### Other Platforms

Works with any Next.js-compatible platform:
- Netlify
- Railway
- AWS Amplify
- Docker (self-hosted)

## 🗺️ Roadmap

- [x] Core price prediction engine
- [x] Multi-platform scraping
- [x] User authentication
- [x] Subscription billing
- [x] Inventory management
- [x] Price alerts
- [ ] AI image recognition (GPT-4 Vision)
- [ ] Real-time auction monitoring
- [ ] Mobile app (React Native)
- [ ] Chrome extension
- [ ] Public API with rate limiting
- [ ] White-label solutions

## 🐛 Known Issues

- TypeScript lint errors appear during build without Supabase env vars (works at runtime)
- Scraping may be rate-limited by auction sites in production

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org) - The React framework
- [Supabase](https://supabase.com) - Open source Firebase alternative
- [Tailwind CSS](https://tailwindcss.com) - Utility-first CSS
- [Lucide](https://lucide.dev) - Beautiful icons
- [Stripe](https://stripe.com) - Payment processing

---

<p align="center">
  Made with ❤️ by the BidSmart community
</p>

<p align="center">
  <a href="https://github.com/yourusername/bidsmart/stargazers">⭐ Star us on GitHub</a>
</p>
