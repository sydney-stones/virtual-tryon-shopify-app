# Simple Shopify App Setup Guide

## What You Have Now

You have your working Virtual Try-On demo with all the features. Now we're going to make it work as a Shopify app so fashion brands can install it.

## 🎯 Goal

Transform your demo into a Shopify app that:
- Brands can install from the Shopify App Store
- Adds a "Virtual Try-On" button to their product pages
- They pay monthly subscriptions (£900-£7,500/month)
- You earn recurring revenue

## 📋 Simple 3-Step Plan

### Step 1: Set Up Shopify Partner Account (10 minutes)

1. **Create Partner Account**
   - Go to https://partners.shopify.com/
   - Sign up (it's free)
   - Complete your profile

2. **Create a Test Store**
   - In Partner Dashboard → Stores → Add store
   - Choose "Development store"
   - This is where you'll test your app

### Step 2: Create Your Shopify App (30 minutes)

You already have the Shopify CLI installed. Now:

1. **Create a new Shopify app:**
   ```bash
   cd ~/
   shopify app init virtual-tryon
   ```

   When prompted:
   - Choose: **Remix** (recommended)
   - This creates a new folder with Shopify app template

2. **Copy your try-on code into it:**
   ```bash
   # Copy your Gemini service
   cp /Users/sydneystones/insta-tryon-shopify-app/services/geminiService.ts ~/virtual-tryon/app/services/

   # Copy your components
   cp -r /Users/sydneystones/insta-tryon-shopify-app/components ~/virtual-tryon/app/
   ```

3. **Set up environment variables:**
   ```bash
   cd ~/virtual-tryon

   # Add to .env file:
   echo "GEMINI_API_KEY=your_api_key_here" >> .env
   ```

### Step 3: Test It (15 minutes)

1. **Start the dev server:**
   ```bash
   npm run dev
   ```

2. **Install in your test store:**
   - Shopify CLI will give you a URL
   - Click it to install the app in your test store

3. **Add try-on button to products:**
   - The app will have an admin panel
   - Configure which products get the "Virtual Try-On" button

## 🔧 Key Changes You Need to Make

### 1. Make Try-On API Work Server-Side

**Current code** (runs in browser):
```typescript
// services/geminiService.ts - works in demo
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
```

**For Shopify** (must run on server):
```typescript
// app/routes/api.try-on.tsx
export async function action({ request }) {
  const { userImage, productImage } = await request.json();

  // Your existing Gemini code here
  const result = await generateVirtualTryOn(userImage, productImage);

  return json({ result });
}
```

### 2. Add Subscription Billing

Shopify handles billing for you! Just add this:

```typescript
// In your app setup
const subscription = await shopify.billing.request({
  plan: "Growth Plan",
  price: 2000, // £2,000/month
  interval: "EVERY_30_DAYS"
});
```

### 3. Create the Storefront Widget

This is what shoppers see on product pages:

```liquid
<!-- Your app creates this file -->
<!-- extensions/virtual-tryon-button/blocks/button.liquid -->

<button onclick="openVirtualTryOn()">
  Try This On Virtually
</button>

<script>
  function openVirtualTryOn() {
    // Calls your API
    fetch('/apps/virtual-tryon/api/try-on', {
      method: 'POST',
      body: JSON.stringify({ productId: '{{ product.id }}' })
    });
  }
</script>
```

## 💡 The Simplest Path Forward

Instead of migrating everything at once, do this:

### Week 1: Basic Working App
- [ ] Initialize Shopify app with `shopify app init`
- [ ] Copy your Gemini service code
- [ ] Create one API route: `/api/try-on`
- [ ] Test it works in your dev store

### Week 2: Add the Widget
- [ ] Create the storefront button extension
- [ ] Make it call your try-on API
- [ ] Test the full flow: customer clicks → uploads photo → sees result

### Week 3: Add Billing
- [ ] Set up subscription plans
- [ ] Add usage tracking
- [ ] Test with Shopify's test billing

### Week 4: Polish & Launch
- [ ] Create app listing
- [ ] Add screenshots and description
- [ ] Submit to Shopify App Store

## 🆘 If You Get Stuck

The Shopify CLI does most of the heavy lifting:

```bash
# Creates everything you need
shopify app init

# Runs your app locally
shopify app dev

# Deploys to production
shopify app deploy
```

## 📱 What Brands Will See

1. **They find your app** in Shopify App Store
2. **They click "Install"** - Shopify handles auth
3. **They configure** which products get try-on button
4. **Shopify bills them** monthly - you get paid automatically
5. **Their customers** use virtual try-on on product pages

## 💰 Revenue Flow

```
Customer uses try-on → Your API processes it → Track usage → Shopify bills the brand → You get paid
```

Shopify takes 20% only after you make $1M/year. Until then, it's free!

## 🎬 Next Action

**Right now, do this:**

```bash
# 1. Go to home directory
cd ~/

# 2. Create a Shopify app
shopify app init virtual-tryon

# 3. Follow the prompts (choose Remix)

# 4. Start it
cd virtual-tryon
npm run dev

# 5. See what a Shopify app looks like
```

This creates a working Shopify app skeleton. Then we'll add your try-on features to it.

---

**Want me to help with any specific step? Let me know!**
