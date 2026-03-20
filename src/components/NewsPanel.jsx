import React, { useState } from 'react';
import NewsCard from './NewsCard';

const FILTERS = ['All', 'Bitcoin', 'Ethereum', 'Solana', 'BNB', 'DeFi', 'NFT', 'Regulation'];

const NewsSkeleton = () => (
  <div className="flex gap-3 p-4 rounded-xl border animate-pulse"
       style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}>
    <div className="w-20 h-20 rounded-lg shrink-0" style={{ backgroundColor: 'var(--border)' }} />
    <div className="flex-1 space-y-2 py-1">
      <div className="h-4 rounded w-full" style={{ backgroundColor: 'var(--border)' }} />
      <div className="h-4 rounded w-4/5" style={{ backgroundColor: 'var(--border)' }} />
      <div className="h-3 rounded w-1/3 mt-3" style={{ backgroundColor: 'var(--border)' }} />
    </div>
  </div>
);

const NewsPanel = ({ news, loading, error, onRetry }) => {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = React.useMemo(() => {
    const q = search.toLowerCase();
    return (news ?? []).filter(a => {
      const matchSearch = !q ||
        a.title?.toLowerCase().includes(q) ||
        a.description?.toLowerCase().includes(q);
      const matchFilter = filter === 'All' ||
        a.title?.toLowerCase().includes(filter.toLowerCase()) ||
        a.description?.toLowerCase().includes(filter.toLowerCase()) ||
        a.news_site?.toLowerCase().includes(filter.toLowerCase());
      return matchSearch && matchFilter;
    });
  }, [news, filter, search]);

  return (
    <div className="space-y-4">
      {/* Header + controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <h2 className="text-lg font-bold" style={{ color: 'var(--text-1)' }}>
          Latest Crypto News
        </h2>
        <input
          type="text"
          placeholder="Search news..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="text-sm px-3 py-1.5 rounded-lg border focus:outline-none w-full sm:w-52"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border)',
            color: 'var(--text-1)',
          }}
        />
      </div>

      {/* Filter chips */}
      <div className="flex gap-2 flex-wrap">
        {FILTERS.map(f => (
          <button key={f} onClick={() => setFilter(f)}
                  className="px-3 py-1 text-xs font-bold rounded-full border transition-all"
                  style={filter === f
                    ? { backgroundColor: 'var(--accent)', color: 'var(--text-inv)', borderColor: 'var(--accent)' }
                    : { backgroundColor: 'transparent', color: 'var(--text-3)', borderColor: 'var(--border)' }
                  }>
            {f}
          </button>
        ))}
      </div>

      {/* Articles */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {loading && !news?.length
          ? Array(6).fill(0).map((_, i) => <NewsSkeleton key={i} />)
          : error
            ? (
              <div className="col-span-full py-10 text-center text-sm" style={{ color: 'var(--text-3)' }}>
                {error} —{' '}
                <button onClick={onRetry} style={{ color: 'var(--accent)' }} className="underline">retry</button>
              </div>
            )
            : filtered.length === 0
              ? (
                <div className="col-span-full py-10 text-center text-sm" style={{ color: 'var(--text-3)' }}>
                  No articles found for "{search || filter}"
                </div>
              )
              : filtered.slice(0, 20).map(a => <NewsCard key={a.id} article={a} />)
        }
      </div>
    </div>
  );
};

export default NewsPanel;
