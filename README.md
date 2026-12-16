# TheShopNest: React + Tailwind e-commerce store

A full e-commerce storefront built with **React 19**, **Tailwind CSS v4**, **React Router** and **Vite**, with an **AI shopping assistant** powered by Claude. It started from the [SuperSimpleDev ecommerce project](https://github.com/SuperSimpleDev/ecommerce-project) as a reference and was redesigned with a modern, store-style layout.

Products come live from the [DummyJSON REST API](https://dummyjson.com/docs/products): the store loads the `smartphones`, `tablets`, `laptops` and `mobile-accessories` categories (see `src/lib/dummyjson.js`), converts US dollar prices to naira at **today's exchange rate** (the server's `/api/rate` reads it from open.er-api.com twice a day and falls back to ₦1,500 per $1), and caches the result for an hour. The chatbot server reads the same API, so Nova recommends exactly what's on the shelf.

## Features

| Area | What's included |
|---|---|
| **Authentication** | Sign up (with password rules), log in, log out, **forgot password** with a 6-digit reset code, protected routes that send you back where you were |
| **Product listing** | Home page with hero, categories, deals and bestsellers; Shop page with search, category, price and rating filters, "on sale" toggle, 5 sort options, mobile filter drawer |
| **Product details** | Large image, rating, discount badge, features, stock warning, delivery date, quantity picker, Add to cart / Buy now, related products |
| **Shopping cart** | Add, remove, change quantity, header badge, saved per user; a guest cart is merged into the user's cart on login |
| **Checkout** | Shipping address, 3 delivery speeds with dates, **Paystack** online payment (card, bank transfer, USSD) or pay on delivery, promo code (`WELCOME10`), VAT, order summary, order confirmation page |
| **Order history** | All orders with status set by staff, progress bar, delivery date, search and "Buy it again" |
| **Wishlist** | Heart button on every product, wishlist page with "Add all to cart", guest wishlist kept after sign-in |
| **Reviews** | Shoppers who bought a product can rate and review it; reviews show a "Verified buyer" badge and update the product's rating |
| **Compare** | Compare up to 3 products side by side, with the best price and rating highlighted |
| **Admin dashboard** | `/admin`: revenue and low-stock overview, change order status (Processing → Delivered, or Cancelled), edit prices and stock, hide products, add new products |
| **AI chatbot** | "Nova" floating assistant: recommends real catalog products as cards with add-to-cart, compares products, tracks your orders, remembers what you viewed, answers shipping/returns/promo questions and knows what's in your cart. Uses Claude when an API key is set, and a built-in offline assistant otherwise |
| **Installable app** | Web app manifest and icons, so shoppers can add TheShopNest to their phone's home screen |

## Getting started

```bash
npm install
cp .env.example .env      # optional: add ANTHROPIC_API_KEY to turn on the Claude-powered chatbot
npm run dev               # site on http://localhost:5173, API on http://localhost:3001
```

Production:

```bash
npm run build
npm start                 # serves the built site and the API on http://localhost:3001
```

### Deploy to Render

`render.yaml` describes one Node web service: Render runs `npm ci && npm run build`, then `npm start`, and redeploys on every push to `main`. Environment variables (Render dashboard → service → **Environment**):

- `ANTHROPIC_API_KEY`: turns on the Claude-powered chatbot.
- `PAYSTACK_SECRET_KEY`: turns on online payments. Use your `sk_test_…` key from the Paystack dashboard (Settings → API Keys & Webhooks) to try it with test cards, then `sk_live_…` once Paystack activates your business. Without it, checkout offers the card form and pay on delivery.

### Admin dashboard

Sign in as `admin@theshopnest.ng` with the starting password `ShopNest2026` and open **Admin dashboard** from the account menu. Change the password with "Forgot password" after the first sign-in.

### Deploy to Netlify

The repo is ready for Netlify (`netlify.toml`): the site is built with `npm run build` and the chatbot API runs as Netlify Functions in `netlify/functions/` (`/api/chat` and `/api/health`).

1. In Netlify, choose **Add new project → Import an existing project**, pick GitHub and this repo. The build settings are read from `netlify.toml`.
2. Optional, for the Claude-powered chatbot: under **Project configuration → Environment variables**, add `ANTHROPIC_API_KEY`, then redeploy.

Without the key the site works fully and the chatbot runs in basic mode.

### AI assistant

The chatbot calls `POST /api/chat` (Express locally, a Netlify Function in production; shared logic in `server/chat.js`), so the API key never reaches the browser. It uses `claude-opus-5-5` (override with `CHAT_MODEL`), low effort for quick replies, prompt caching on the catalog and server-side refusal fallbacks. Without a key the widget shows "Basic mode" and answers with a local keyword and budget search (`src/lib/localAssistant.js`).

## How data is stored

Accounts, carts and orders are stored in the browser's `localStorage` by `src/lib/db.js`, and wishlists, reviews, compare lists and admin edits by `src/lib/store.js` (passwords are salted and SHA-256 hashed, and the reset code is shown on screen instead of being emailed). That means the admin dashboard sees the orders placed in the same browser. Paystack payments are confirmed on the server. Every function there is async, so you can swap it for a real backend (Express + a database, Supabase, Firebase) without touching the UI.

## Project structure

```
server/chat.js           Chatbot logic (shared)
server/index.js          Express server for local dev / Node hosting
server/rate.js           Live dollar to naira rate (/api/rate)
server/paystack.js       Paystack transaction start and verify
netlify/functions/       Netlify Functions for /api/chat and /api/health
src/lib/dummyjson.js     Fetches products from the DummyJSON API and maps them to the store format
src/context/ProductsContext.jsx  Loads the catalog once and shares it with every page
src/lib/                 db (mock backend), shipping/totals, formatting, offline assistant
src/context/             Auth, Cart and Toast providers
src/components/          Header, Footer, ProductCard, ChatWidget, ...
src/pages/               Home, Shop, ProductDetail, Cart, Checkout, OrderConfirmation, Orders, Wishlist, Compare, Admin, Login, Signup, ForgotPassword
```
