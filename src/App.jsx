import React, { useState, useEffect, useCallback } from 'react';
import MarketSummary from './components/MarketSummary';
import PriceCard from './components/PriceCard';
import NewsCard from './components/NewsCard';
import ErrorState from './components/ErrorState';
import { PriceCardSkeleton, NewsCardSkeleton } from './components/SkeletonLoaders';

const REFRESH_INTERVAL = 30; // seconds
const PRICE_API_URL = 'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana,binancecoin&vs_currencies=usd&include_24hr_change=true';
const NEWS_API_URL = 'https://min-api.cryptocompare.com/data/v2/news/?lang=EN';

// === SECTION: MAIN APP ===

const App = () => {
  // --- State for Crypto Prices ---
  const [prices, setPrices] = useState([]);
  const [loadingPrices, setLoadingPrices] = useState(true);
  const [errorPrices, setErrorPrices] = useState(null);
  const [timer, setTimer] = useState(REFRESH_INTERVAL);

  // --- State for News Feed ---
  const [news, setNews] = useState([]);
  const [loadingNews, setLoadingNews] = useState(true);
  const [errorNews, setErrorNews] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  // Fetch crypto prices from CoinGecko
  const fetchPrices = useCallback(async () => {
    try {
      setLoadingPrices(true);
      setErrorPrices(null);
      
      const response = await fetch(PRICE_API_URL);
      if (!response.ok) throw new Error('CoinGecko API Limit reached or server error');
      
      const data = await response.json();
      
      const transformedData = [
        { id: 'bitcoin', name: 'Bitcoin', price: data.bitcoin.usd, change24h: data.bitcoin.usd_24h_change },
        { id: 'ethereum', name: 'Ethereum', price: data.ethereum.usd, change24h: data.ethereum.usd_24h_change },
        { id: 'solana', name: 'Solana', price: data.solana.usd, change24h: data.solana.usd_24h_change },
        { id: 'binancecoin', name: 'BNB', price: data.binancecoin.usd, change24h: data.binancecoin.usd_24h_change },
      ];
      
      setPrices(transformedData);
    } catch (err) {
      console.error('Price Fetch Error:', err);
      setErrorPrices(err.message);
    } finally {
      setLoadingPrices(false);
      setTimer(REFRESH_INTERVAL);
    }
  }, []);

  // Fetch latest news from CryptoCompare
  const fetchNews = useCallback(async () => {
    try {
      setLoadingNews(true);
      setErrorNews(null);
      
      const response = await fetch(NEWS_API_URL);
      if (!response.ok) throw new Error('News API error');
      
      const data = await response.json();
      setNews(data.Data || []);
    } catch (err) {
      console.error('News Fetch Error:', err);
      setErrorNews(err.message);
    } finally {
      setLoadingNews(false);
    }
  }, []);

  // --- Initial Data Load ---
  useEffect(() => {
    fetchPrices();
    fetchNews();
  }, [fetchPrices, fetchNews]);

  // --- Handle Polling Timer ---
  useEffect(() => {
    const countdown = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          fetchPrices();
          return REFRESH_INTERVAL;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(countdown);
  }, [fetchPrices]);

  // --- Compute Market Mood ---
  const btcChange = prices.find(p => p.id === 'bitcoin')?.change24h || 0;
  const marketMood = btcChange >= 0 ? 'Bullish' : 'Bearish';

  // --- Filter and Search Logic ---
  const filteredNews = news.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          article.body.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = activeFilter === 'All' || 
                          article.tags.toLowerCase().includes(activeFilter.toLowerCase()) ||
                          article.categories.toLowerCase().includes(activeFilter.toLowerCase());
    
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen w-screen flex flex-col items-center overflow-x-hidden">
      {/* SECTION 3 — Market Summary Bar */}
      <MarketSummary 
        totalCoins={prices.length} 
        lastUpdated={new Date().toLocaleTimeString()} 
        marketMood={marketMood}
      />

      <main className="w-full max-w-6xl px-6 py-8 space-y-12">
        {/* SECTION 1 — Crypto Price Cards */}
        <section>
          <div className="flex justify-between items-end mb-6">
            <div>
              <h2 className="text-3xl font-bold font-dm text-white">Live Assets</h2>
              <p className="text-slate-500 text-sm mt-1">Real-time market updates</p>
            </div>
            <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 px-4 py-2 rounded-full">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Auto-Refresh</span>
              <div className="w-8 h-8 flex items-center justify-center bg-brand-blue/20 text-brand-blue rounded-full font-space text-sm font-bold">
                {timer}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {loadingPrices && prices.length === 0 ? (
              Array(4).fill(0).map((_, i) => <PriceCardSkeleton key={i} />)
            ) : errorPrices && prices.length === 0 ? (
              <div className="col-span-full">
                <ErrorState message={errorPrices} onRetry={fetchPrices} />
              </div>
            ) : (
              prices.map(coin => (
                <PriceCard key={coin.id} {...coin} />
              ))
            )}
          </div>
        </section>

        {/* SECTION 2 — News Feed */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-6">
            <div>
              <h2 className="text-2xl font-bold font-dm text-white">Crypto Pulse News</h2>
              <p className="text-slate-500 text-sm">Stay ahead of the market</p>
            </div>

            <div className="flex flex-col sm:flex-row w-full md:w-auto gap-3">
              {/* Search Bar */}
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search articles..."
                  className="bg-slate-900 border border-slate-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-brand-blue transition-colors w-full sm:w-64"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              {/* Filters */}
              <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800 overflow-x-auto no-scrollbar">
                {['All', 'Bitcoin', 'Ethereum', 'Solana'].map(filter => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`px-3 py-1 text-xs font-bold rounded-md transition-all whitespace-nowrap ${
                      activeFilter === filter 
                        ? 'bg-brand-blue text-white shadow-lg' 
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {loadingNews && news.length === 0 ? (
              Array(6).fill(0).map((_, i) => <NewsCardSkeleton key={i} />)
            ) : errorNews ? (
              <div className="col-span-full">
                <ErrorState message={errorNews} onRetry={fetchNews} />
              </div>
            ) : filteredNews.length === 0 ? (
              <div className="col-span-full py-12 text-center text-slate-500 font-dm">
                No articles matching "<span className="text-slate-300">{searchQuery}</span>" found in {activeFilter}.
              </div>
            ) : (
              filteredNews.map(article => (
                <NewsCard key={article.id} article={article} />
              ))
            )}
          </div>
        </section>
      </main>

      <footer className="w-full max-w-6xl px-6 py-8 border-t border-slate-800 mt-12 text-center text-slate-500 text-xs">
        &copy; {new Date().getFullYear()} PulseBoard - Real-time Crypto Analytics
      </footer>
    </div>
  );
};

export default App;
