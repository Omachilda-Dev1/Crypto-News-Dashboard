# LiveCoin

A real-time cryptocurrency dashboard that aggregates live market data and news from multiple public APIs. Built with React and Vite.

## Features

- Live prices, market cap, 24h volume, and 1h / 24h / 7d change for the top 50 coins
- 7-day sparkline charts per coin
- Sortable and searchable coin table
- Scrolling ticker tape with live prices
- Global market overview: total market cap, BTC/ETH dominance, Fear & Greed Index
- Trending coins sidebar
- Crypto news feed with keyword search and category filters
- Auto-refresh every 2 minutes with manual refresh
- Light and dark mode, persisted to localStorage

## Data Sources

| Source | Used For |
|---|---|
| CoinGecko API | Prices, market data, sparklines, global stats, trending, news |
| Alternative.me | Fear & Greed Index |

## Tech Stack

- React 18
- Vite 6
- Tailwind CSS v4

## Getting Started

```bash
npm install
npm run dev
```

App runs on `http://localhost:5173` by default.

Vite's dev proxy routes `/cg/*` to `api.coingecko.com` and `/altme/*` to `api.alternative.me` to handle CORS in development.

## API Key

The app works without a key but CoinGecko's public tier is rate-limited. A free Demo key removes that restriction.

1. Sign up at [coingecko.com/en/api/pricing](https://www.coingecko.com/en/api/pricing) — Demo plan is free
2. Open `.env` at the project root
3. Set `VITE_COINGECKO_API_KEY=your_key_here`
4. Restart the dev server

## Deployment (Vercel)

The `vercel.json` at the project root configures API rewrites so the proxy works in production exactly as it does in dev.

1. Push the project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and import the repo
3. Framework preset: Vite (auto-detected)
4. Add environment variable: `VITE_COINGECKO_API_KEY` = your key
5. Deploy

## Project Structure

```
src/
  api.js                  API service layer with caching and rate-limit handling
  App.jsx                 Root component, data orchestration and tab routing
  components/
    Navbar.jsx            Top navigation, theme toggle, manual refresh
    Ticker.jsx            Scrolling live price ticker
    GlobalStats.jsx       Market overview stats bar
    CoinTable.jsx         Sortable, searchable coin data table with sparklines
    Sparkline.jsx         SVG sparkline chart component
    TrendingCoins.jsx     Trending coins sidebar
    NewsPanel.jsx         News feed with search and category filters
    NewsCard.jsx          Individual news article card
```
