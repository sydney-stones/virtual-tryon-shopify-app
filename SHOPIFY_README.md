# Virtual Try-On Shopify App

This repository contains the Shopify app version of the Virtual Try-On platform, migrated from the demo version.

## 📁 Project Structure

```
virtual-tryon-shopify-app/
├── app/
│   ├── components/          # React components
│   │   └── VirtualTryOn.tsx # Main try-on component
│   ├── config/
│   │   └── pricing.ts       # Subscription tiers configuration
│   ├── routes/              # API routes (Remix)
│   │   ├── api.try-on.ts    # Virtual try-on endpoint
│   │   └── api.track-usage.ts # Usage tracking endpoint
│   ├── services/
│   │   ├── gemini.server.ts  # Gemini AI integration
│   │   └── billing.server.ts # Billing & subscription logic
│   └── models/              # Data models (TODO)
├── extensions/
│   └── product-tryon/       # Shopify theme extension
│       └── blocks/
│           └── tryon-button.liquid # Try-on button widget
├── prisma/
│   └── schema.prisma        # Database schema
├── public/
│   └── widget/
│       └── virtual-tryon.js # Embeddable widget script
├── components/              # Original demo components
├── services/                # Original demo services
└── shopify.app.toml         # Shopify app configuration
```

## 🚀 Getting Started

### Prerequisites

1. **Shopify Partner Account**
   - Sign up at https://partners.shopify.com/
   - Create a development store

2. **Required Tools**
   - Node.js 18+ and npm
   - Shopify CLI (already installed)
   - PostgreSQL database
   - Gemini API key

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Set Up Environment Variables

Copy `.env.shopify` to `.env` and fill in your values:

```bash
cp .env.shopify .env
```

Update the following variables:
- `SHOPIFY_API_KEY` - From your Shopify Partner Dashboard
- `SHOPIFY_API_SECRET` - From your Shopify Partner Dashboard
- `DATABASE_URL` - Your PostgreSQL connection string
- `GEMINI_API_KEY` - Your Google Gemini API key
- `APP_URL` - Your app's public URL (Vercel, etc.)

### Step 3: Set Up Database

```bash
# Generate Prisma client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate

# (Optional) Open Prisma Studio to view data
npm run prisma:studio
```

### Step 4: Configure Shopify App

1. **Update shopify.app.toml**
   - Set `client_id` to your Shopify API key
   - Set `application_url` to your app's URL
   - Update `dev_store_url` to your development store

2. **Connect to Shopify**
   ```bash
   shopify app config link
   ```

### Step 5: Run Development Server

```bash
# Start Shopify app development server
npm run shopify

# Or run the original Vite dev server (for demo)
npm run dev
```

## 💰 Pricing Tiers

The app offers 4 subscription tiers (configured in [app/config/pricing.ts](app/config/pricing.ts)):

| Tier | Price/Month | Try-Ons Included | Overage Fee |
|------|-------------|------------------|-------------|
| **Starter** | £900 | 3,000 | £0.08/try-on |
| **Growth** | £2,000 | 10,000 | £0.08/try-on |
| **Premium** | £4,200 | 25,000 | £0.08/try-on |
| **Enterprise** | £7,500 | 50,000+ | £0.08/try-on |

## 🔧 Development

### Project Architecture

1. **Frontend (React)**
   - Embedded app UI using Shopify App Bridge
   - Dashboard for brand admins
   - Settings and analytics pages

2. **Backend (Remix API Routes)**
   - `/api/try-on` - Processes virtual try-on requests
   - `/api/track-usage` - Tracks usage for billing
   - Uses Gemini 2.5 Flash for AI processing

3. **Database (PostgreSQL + Prisma)**
   - Stores shop data, subscriptions, usage, settings
   - See [prisma/schema.prisma](prisma/schema.prisma) for full schema

4. **Storefront Widget**
   - Liquid template for theme extension
   - JavaScript widget for seamless integration
   - Fully customizable button appearance

### Key Files

- **[app/components/VirtualTryOn.tsx](app/components/VirtualTryOn.tsx)** - Main try-on component
- **[app/services/gemini.server.ts](app/services/gemini.server.ts)** - AI processing logic
- **[app/services/billing.server.ts](app/services/billing.server.ts)** - Subscription & usage tracking
- **[extensions/product-tryon/blocks/tryon-button.liquid](extensions/product-tryon/blocks/tryon-button.liquid)** - Storefront button
- **[public/widget/virtual-tryon.js](public/widget/virtual-tryon.js)** - Embeddable widget

## 📦 Deployment

### Deploy to Vercel

1. **Connect Repository**
   ```bash
   vercel
   ```

2. **Set Environment Variables**
   Add all variables from `.env` to Vercel dashboard

3. **Deploy**
   ```bash
   vercel --prod
   ```

4. **Update Shopify App URLs**
   In Partner Dashboard → Apps → Your App:
   - App URL: `https://your-app.vercel.app`
   - Redirect URLs: `https://your-app.vercel.app/auth/callback`

### Deploy with Shopify CLI

```bash
npm run deploy
```

## 🧪 Testing

### Test in Development Store

1. Install the app in your development store
2. Enable the "Virtual Try-On" app extension in theme editor
3. Add the try-on button to product pages
4. Test the full flow: upload photo → generate model → try on product

### Test Billing (Sandbox)

- Shopify provides a test credit card: `1` (Visa)
- Test different subscription tiers
- Verify usage tracking and overage charges

## 📚 Next Steps

### Phase 1: Complete Backend Integration
- [ ] Implement Shopify OAuth authentication
- [ ] Set up Shopify API client
- [ ] Implement subscription creation with Shopify Billing API
- [ ] Set up webhooks for subscription events

### Phase 2: Build Admin Dashboard
- [ ] Create main dashboard route (`app/routes/app._index.tsx`)
- [ ] Add product selection UI
- [ ] Build analytics dashboard
- [ ] Create settings page

### Phase 3: Polish & Test
- [ ] Add error handling and retry logic
- [ ] Implement rate limiting
- [ ] Add comprehensive logging
- [ ] Write unit and integration tests

### Phase 4: App Store Submission
- [ ] Create app listing
- [ ] Prepare screenshots and demo video
- [ ] Write privacy policy and terms of service
- [ ] Submit for review

## 📖 Documentation

- [Shopify Migration Guide](SHOPIFY_MIGRATION_GUIDE.md) - Full migration steps
- [Shopify App Development](https://shopify.dev/apps)
- [Shopify Billing API](https://shopify.dev/apps/billing)
- [Gemini API Docs](https://ai.google.dev/gemini-api/docs)

## 🤝 Support

For issues or questions:
1. Check [SHOPIFY_MIGRATION_GUIDE.md](SHOPIFY_MIGRATION_GUIDE.md)
2. Review [Shopify Dev Docs](https://shopify.dev/apps)
3. Join [Shopify Dev Discord](https://discord.gg/shopifydevs)

## 📄 License

Apache-2.0

---

**Ready to transform your fashion e-commerce with AI-powered virtual try-on! 🚀**
