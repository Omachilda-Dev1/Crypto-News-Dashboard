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


