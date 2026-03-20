import { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Ticker from './components/Ticker';
import GlobalStats from './components/GlobalStats';
import CoinTable from './components/CoinTable';
import TrendingCoins from './components/TrendingCoins';
import NewsPanel from './components/NewsPanel';
import { fetchMarkets, fetchGlobal, fetchTrending, fetchNews, fetchFearGreed } from './api';

const REFRESH_MS = 120_000; // 2 minutes
const delay = (ms) => new Promise(r => setTimeout(r, ms));

export default function App() {
  // ── Theme ──────────────────────────────────────────────────────────────────
  const [dark, setDark] = useState(() =>
    localStorage.getItem('theme') === 'dark' ||
    (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)
  );
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  const [tab, setTab] = useState('markets');

  // ── Data ───────────────────────────────────────────────────────────────────
  const [coins,     setCoins]     = useState([]);
  const [global,    setGlobal]    = useState(null);
  const [trending,  setTrending]  = useState([]);
  const [news,      setNews]      = useState([]);
  const [fearGreed, setFearGreed] = useState(null);

  const [loadingCoins, setLoadingCoins] = useState(true);
  const [loadingTrend, setLoadingTrend] = useState(true);
  const [loadingNews,  setLoadingNews]  = useState(false); // lazy — only loads when tab opens
  const [errorCoins,   setErrorCoins]   = useState(null);
  const [errorNews,    setErrorNews]    = useState(null);
  const [refreshing,   setRefreshing]   = useState(false);
  const [lastUpdated,  setLastUpdated]  = useState('');

  // ── Loaders ────────────────────────────────────────────────────────────────
  const loadCoins = useCallback(async () => {
    setLoadingCoins(true);
    setErrorCoins(null);
    try {
      setCoins(await fetchMarkets());
    } catch (e) {
      setErrorCoins(e.message ?? 'Failed to load market data');
    } finally {
      setLoadingCoins(false);
    }
  }, []);

  const loadGlobal = useCallback(async () => {
    try {
      const [g, fg] = await Promise.all([fetchGlobal(), fetchFearGreed()]);
      setGlobal(g);
      setFearGreed(fg);
    } catch (_) { /* non-critical */ }
  }, []);

  const loadTrending = useCallback(async () => {
    setLoadingTrend(true);
    try {
      setTrending(await fetchTrending());
    } catch (_) { /* non-critical */ }
    finally { setLoadingTrend(false); }
  }, []);

  const loadNews = useCallback(async () => {
    setLoadingNews(true);
    setErrorNews(null);
    try {
      setNews(await fetchNews());
    } catch (e) {
      setErrorNews(e.message ?? 'Failed to load news');
    } finally {
      setLoadingNews(false);
    }
  }, []);

  // ── Initial load: markets first, then secondary data with gaps ────────────
  // News is NOT loaded on startup — only when the News tab is opened.
  // This cuts initial API calls from 5 down to 3.
  const refreshMarkets = useCallback(async (manual = false) => {
    if (manual) setRefreshing(true);
    await loadCoins();
    await delay(2000);
    await loadGlobal();
    await delay(2000);
    await loadTrending();
    setLastUpdated(new Date().toLocaleTimeString());
    if (manual) setRefreshing(false);
  }, [loadCoins, loadGlobal, loadTrending]);

  // Initial load
  useEffect(() => {
    refreshMarkets();
    const id = setInterval(() => refreshMarkets(), REFRESH_MS);
    return () => clearInterval(id);
  }, [refreshMarkets]);

  // Lazy-load news the first time the News tab is opened
  const newsLoaded = news.length > 0 || errorNews;
  useEffect(() => {
    if (tab === 'news' && !newsLoaded && !loadingNews) {
      loadNews();
    }
  }, [tab, newsLoaded, loadingNews, loadNews]);

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-page)' }}>
      <Navbar
        darkMode={dark}
        onToggle={() => setDark(d => !d)}
        lastUpdated={lastUpdated}
        refreshing={refreshing}
        onRefresh={() => refreshMarkets(true)}
      />

      <Ticker coins={coins.slice(0, 20)} />
      <GlobalStats global={global} fearGreed={fearGreed} />

      {/* Tab bar */}
      <div className="max-w-7xl mx-auto px-5 pt-6">
        <div className="flex gap-1 p-1 rounded-xl w-fit border"
             style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}>
          {[
            { id: 'markets', label: 'Markets' },
            { id: 'news',    label: 'News' },
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
                    className="px-5 py-2 text-sm font-bold rounded-lg transition-all"
                    style={tab === t.id
                      ? { backgroundColor: 'var(--accent)', color: 'var(--text-inv)' }
                      : { color: 'var(--text-3)' }
                    }>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-5 py-6 pb-16">
        {tab === 'markets' && (
          <div className="flex flex-col xl:flex-row gap-6">
            <div className="flex-1 min-w-0">
              <CoinTable
                coins={coins}
                loading={loadingCoins}
                error={errorCoins}
                onRetry={loadCoins}
              />
            </div>
            <div className="xl:w-64 shrink-0">
              <TrendingCoins coins={trending} loading={loadingTrend} />
            </div>
          </div>
        )}

        {tab === 'news' && (
          <NewsPanel
            news={news}
            loading={loadingNews}
            error={errorNews}
            onRetry={loadNews}
          />
        )}
      </main>

      <footer className="border-t py-6 text-center text-xs"
              style={{ borderColor: 'var(--border)', color: 'var(--text-3)' }}>
        LiveCoin &copy; {new Date().getFullYear()} — Data: CoinGecko · Alternative.me
      </footer>
    </div>
  );
}
