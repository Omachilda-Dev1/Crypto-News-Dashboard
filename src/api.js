// ── API Service Layer ────────────────────────────────────────────────────────
// Routes through Vite dev proxy (/cg → CoinGecko, /altme → alternative.me)
// Set VITE_COINGECKO_API_KEY in .env — free Demo key from coingecko.com/en/api/pricing

const CG    = '/cg';
const ALTME = '/altme';
const API_KEY = import.meta.env.VITE_COINGECKO_API_KEY ?? '';

// CoinGecko Demo keys must be sent as a header, not a query param
const cgHeaders = API_KEY ? { 'x-cg-demo-api-key': API_KEY } : {};

// ── Cache — 5 minute TTL, returns stale data on errors ──────────────────────
const cache = new Map();
const CACHE_TTL = 5 * 60 * 1000;

function fromCache(key, allowStale = false) {
  const entry = cache.get(key);
  if (!entry) return null;
  if (allowStale) return entry.data;
  return Date.now() - entry.ts < CACHE_TTL ? entry.data : null;
}
function toCache(key, data) {
  cache.set(key, { data, ts: Date.now() });
}

// ── Core fetch with stale-on-error fallback ──────────────────────────────────
async function apiFetch(url, headers = {}, timeout = 15000) {
  const fresh = fromCache(url);
  if (fresh) return fresh;

  const controller = new AbortController();
  const tid = setTimeout(() => controller.abort(), timeout);

  try {
    const res = await fetch(url, { signal: controller.signal, headers });
    clearTimeout(tid);

    if (res.status === 429) {
      const stale = fromCache(url, true);
      if (stale) { console.warn('Rate limited — serving cached data'); return stale; }
      throw new Error('Rate limited — try again in a moment');
    }

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();
    toCache(url, data);
    return data;
  } catch (err) {
    clearTimeout(tid);
    const stale = fromCache(url, true);
    if (stale) return stale;
    throw err;
  }
}

// Shorthand for CoinGecko calls (always includes auth header)
const cg = (path) => apiFetch(`${CG}${path}`, cgHeaders);

// ── Endpoints ────────────────────────────────────────────────────────────────

export async function fetchMarkets() {
  const data = await cg(
    '/coins/markets' +
    '?vs_currency=usd' +
    '&order=market_cap_desc' +
    '&per_page=50' +
    '&page=1' +
    '&sparkline=true' +
    '&price_change_percentage=1h,24h,7d'
  );
  return Array.isArray(data) ? data : [];
}

export async function fetchGlobal() {
  const data = await cg('/global');
  return data?.data ?? null;
}

export async function fetchTrending() {
  const data = await cg('/search/trending');
  return data?.coins?.map(c => c.item) ?? [];
}

export async function fetchNews() {
  const p1 = await cg('/news?page=1');
  await new Promise(r => setTimeout(r, 1000));
  const p2 = await cg('/news?page=2');
  return [
    ...(Array.isArray(p1?.data) ? p1.data : []),
    ...(Array.isArray(p2?.data) ? p2.data : []),
  ];
}

export async function fetchFearGreed() {
  const data = await apiFetch(`${ALTME}/fng/?limit=1`);
  return data?.data?.[0] ?? null;
}
