// ── API Service Layer ────────────────────────────────────────────────────────
// Routes through Vite dev proxy (/cg → CoinGecko, /altme → alternative.me)
// Get a free Demo key at https://www.coingecko.com/en/api/pricing
// and set VITE_COINGECKO_API_KEY in .env to avoid rate limits.

const CG    = '/cg';
const ALTME = '/altme';
const API_KEY = import.meta.env.VITE_COINGECKO_API_KEY ?? '';

function cgUrl(path) {
  const sep = path.includes('?') ? '&' : '?';
  return API_KEY ? `${CG}${path}${sep}x_cg_demo_api_key=${API_KEY}` : `${CG}${path}`;
}

// ── Cache — 5 minute TTL, returns stale data on rate-limit ──────────────────
const cache = new Map();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

function fromCache(key, allowStale = false) {
  const entry = cache.get(key);
  if (!entry) return null;
  if (allowStale) return entry.data;           // return even if expired
  if (Date.now() - entry.ts < CACHE_TTL) return entry.data;
  return null;
}
function toCache(key, data) {
  cache.set(key, { data, ts: Date.now() });
}

// ── Fetch: returns cached stale data on 429 instead of throwing ──────────────
async function apiFetch(url, timeout = 15000) {
  // Fresh cache hit
  const fresh = fromCache(url);
  if (fresh) return fresh;

  const controller = new AbortController();
  const tid = setTimeout(() => controller.abort(), timeout);

  try {
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(tid);

    if (res.status === 429) {
      // Return stale cache if available, otherwise throw
      const stale = fromCache(url, true);
      if (stale) {
        console.warn('Rate limited — serving cached data for', url);
        return stale;
      }
      throw new Error('Rate limited — please add a free CoinGecko API key in .env');
    }

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();
    toCache(url, data);
    return data;
  } catch (err) {
    clearTimeout(tid);
    // On any network error, try stale cache before giving up
    const stale = fromCache(url, true);
    if (stale) return stale;
    throw err;
  }
}

// ── Endpoints ────────────────────────────────────────────────────────────────

export async function fetchMarkets() {
  const path =
    '/coins/markets' +
    '?vs_currency=usd' +
    '&order=market_cap_desc' +
    '&per_page=50' +
    '&page=1' +
    '&sparkline=true' +
    '&price_change_percentage=1h,24h,7d';
  const data = await apiFetch(cgUrl(path));
  return Array.isArray(data) ? data : [];
}

export async function fetchGlobal() {
  const data = await apiFetch(cgUrl('/global'));
  return data?.data ?? null;
}

export async function fetchTrending() {
  const data = await apiFetch(cgUrl('/search/trending'));
  return data?.coins?.map(c => c.item) ?? [];
}

export async function fetchNews() {
  const p1 = await apiFetch(cgUrl('/news?page=1'));
  await new Promise(r => setTimeout(r, 1500));
  const p2 = await apiFetch(cgUrl('/news?page=2'));
  return [
    ...(Array.isArray(p1?.data) ? p1.data : []),
    ...(Array.isArray(p2?.data) ? p2.data : []),
  ];
}

export async function fetchFearGreed() {
  const data = await apiFetch(`${ALTME}/fng/?limit=1`);
  return data?.data?.[0] ?? null;
}
