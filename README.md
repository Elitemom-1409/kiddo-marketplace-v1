# 🧸 Kiddo Kount - Kids Products Marketplace

**Kiddo Kount** is a 100% static kids product price comparison marketplace. Compare prices across 10+ stores, discover products, read blogs, create custom print-on-demand items, and get AI-powered product recommendations — all running in your browser with zero server costs.

## ✨ Features

### 🛍️ Product Marketplace
- **50+ Products** across 6 categories (Clothing, Toys, Baby, Stationery, Footwear, Accessories)
- **Price Comparison** across Amazon, Flipkart, Meesho, Myntra, AJIO, Snapdeal, Tata Cliq, and more
- **Smart Filters** by category, age group, gender, price range, and rating

### 🎨 Print-on-Demand
- Custom T-Shirts, Mugs, Caps, Tote Bags, Puzzles, and Notebooks

### 📝 Blog
- **8+ Expert Articles** on parenting, shopping guides, and party planning

### 🤖 AI RAG Q&A System (Client-Side)
- **Self-Learning** Retrieval-Augmented Generation system — runs entirely in the browser
- **1000+ pre-built Q&A entries** from product data
- Frequency-based ranking improves with every query
- No server needed — zero latency

### 📊 Advertisement System
- 6 ad banners across multiple positions
- Local impression and click tracking
- Admin dashboard with analytics

### 🌐 GEO (Generative Engine Optimization)
- **llms.txt** — LLM-optimized site info for AI crawlers (ChatGPT, Gemini, Perplexity, Claude)
- **JSON-LD Structured Data** — Product, Organization, WebSite, FAQ, BlogPosting, BreadcrumbList
- **Dynamic XML Sitemap** — All products, blog posts, and pages
- **Enhanced robots.txt** — Optimized for search engines
- **Open Graph & Twitter Cards** — Rich social media previews

---

## 🚀 Deploy (Cloudflare Pages — 1 Click)

### Option 1: Cloudflare Pages Dashboard (Recommended)

1. Push this repo to GitHub
2. Go to [Cloudflare Dashboard](https://dash.cloudflare.com) → **Pages** → **Create a project**
3. Connect your GitHub repository
4. Set build configuration:

   | Setting | Value |
   |---------|-------|
   | **Build command** | `npm run build` |
   | **Build output directory** | `out` |
   | **Node.js version** | 20 |

5. Add environment variable: `NEXT_PUBLIC_SITE_URL` = your domain

That's it! No special compatibility flags, no `nodejs_compat`, no Workers configuration needed. This is a fully static site.

### Option 2: GitHub Actions (CI/CD)

Push to `main` branch — auto-deploys via `.github/workflows/deploy.yml`.

**Required GitHub Secrets:**
- `CF_API_TOKEN` — Cloudflare API token with Pages permissions
- `CF_ACCOUNT_ID` — Your Cloudflare account ID

---

## 🛠️ Local Development

```bash
# Install
npm install

# Dev server
npm run dev

# Static build
npm run build

# Output is in the 'out/' directory — ready to deploy anywhere!
```

---

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router (fully static)
│   ├── blog/              # Blog pages
│   ├── cart/              # Shopping cart
│   ├── checkout/          # Checkout
│   ├── compare/           # Price comparison
│   ├── products/          # Product listing and details
│   ├── print-on-demand/   # Custom products
│   ├── rag/               # AI Q&A page (client-side RAG)
│   ├── sitemap.ts         # Dynamic sitemap
│   └── robots.ts          # Robots.txt
├── components/
│   ├── ads/               # Advertisement components
│   ├── geo/               # GEO/structured data
│   ├── home/              # Homepage sections
│   ├── layout/            # Navbar, Footer
│   └── rag/               # RAG Q&A component
├── data/
│   ├── products.ts        # 50+ products, 8 blogs, POD data
│   └── ads.ts             # Advertisement banners
└── lib/
    ├── utils.ts           # Utilities
    ├── cart-context.tsx   # Cart state
    └── rag-store.ts       # RAG engine (client-side TF-IDF)
```

## 📄 License

MIT

Built with ❤️ for parents everywhere. Find the best deals for your little ones at Kiddo Kount!
