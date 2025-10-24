# Shopify App Quick Start Guide

This guide will help you get your Virtual Try-On Shopify app up and running quickly.

## ✅ Prerequisites Checklist

Before you start, make sure you have:

- [x] Shopify Partner account (https://partners.shopify.com/)
- [x] Development store created in Partner Dashboard
- [x] Shopify CLI installed (already done ✓)
- [ ] PostgreSQL database (local or hosted)
- [ ] Gemini API key from Google AI Studio
- [ ] Node.js 18+ and npm installed

## 🚀 5-Minute Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

```bash
# Copy environment template
cp .env.shopify .env

# Edit .env and fill in:
# - SHOPIFY_API_KEY (from Partner Dashboard)
# - SHOPIFY_API_SECRET (from Partner Dashboard)
# - DATABASE_URL (your PostgreSQL connection)
# - GEMINI_API_KEY (from Google AI Studio)
```

### 3. Set Up Database

```bash
# Generate Prisma client
npm run prisma:generate

# Create database tables
npm run prisma:migrate
```

### 4. Configure Shopify App

Edit `shopify.app.toml` and update:
- `client_id` = your SHOPIFY_API_KEY
- `dev_store_url` = your development store URL

### 5. Start Development Server

```bash
npm run shopify
```

This will:
- Start the dev server
- Open your app in the development store
- Enable live reloading

## 🎯 What You've Built

You now have:

1. **Backend API** - `/api/try-on` and `/api/track-usage` endpoints
2. **Database Schema** - Shops, Subscriptions, Usage, Settings tables
3. **Shopify Extension** - Try-on button for product pages
4. **Widget** - Embeddable JavaScript widget
5. **Billing System** - 4 subscription tiers with usage tracking

## 🧪 Test Your App

### Test in Development Store

1. **Install the app:**
   - The Shopify CLI should have opened your dev store
   - Click "Install unlisted app"

2. **Add the widget to your theme:**
   - Go to Online Store → Themes → Customize
   - Click "Add section" on a product page
   - Select "Virtual Try-On Button"

3. **Test the flow:**
   - Visit a product page
   - Click "Virtual Try-On"
   - Upload a photo
   - See the AI-generated result!

## 📊 Next Steps

### Immediate (Week 1)
- [ ] Test the try-on flow end-to-end
- [ ] Customize the widget button styling
- [ ] Set up your production database (Railway, Supabase, etc.)

### Short-term (Week 2-4)
- [ ] Implement Shopify OAuth authentication
- [ ] Build the admin dashboard
- [ ] Set up billing integration
- [ ] Add analytics tracking

### Long-term (Month 2+)
- [ ] Beta test with 5-10 brands
- [ ] Collect feedback and iterate
- [ ] Submit to Shopify App Store
- [ ] Launch marketing campaign

## 🆘 Troubleshooting

### "Database connection failed"
- Check your `DATABASE_URL` in `.env`
- Make sure PostgreSQL is running
- Run `npm run prisma:migrate` again

### "Shopify API error"
- Verify `SHOPIFY_API_KEY` and `SHOPIFY_API_SECRET`
- Check that your app is installed in the dev store
- Review scopes in `shopify.app.toml`

### "Gemini API error"
- Verify your `GEMINI_API_KEY` is correct
- Check you have credits in Google AI Studio
- Ensure the API is enabled for your project

### "Widget not appearing"
- Make sure you added the app extension in theme editor
- Check browser console for JavaScript errors
- Verify the widget script is loading

## 📚 Resources

- **Full Migration Guide:** [SHOPIFY_MIGRATION_GUIDE.md](SHOPIFY_MIGRATION_GUIDE.md)
- **Detailed README:** [SHOPIFY_README.md](SHOPIFY_README.md)
- **Shopify Docs:** https://shopify.dev/apps
- **Gemini AI Docs:** https://ai.google.dev/gemini-api/docs

## 💡 Tips

1. **Use Prisma Studio** to view/edit database data:
   ```bash
   npm run prisma:studio
   ```

2. **Check logs** in the Shopify CLI terminal for debugging

3. **Test locally first** before deploying to production

4. **Start simple** - Get the basic try-on working, then add features

5. **Join communities:**
   - Shopify Dev Discord: https://discord.gg/shopifydevs
   - Reddit r/shopify: https://reddit.com/r/shopify

---

**Questions?** Check the full [SHOPIFY_MIGRATION_GUIDE.md](SHOPIFY_MIGRATION_GUIDE.md) for detailed instructions!
