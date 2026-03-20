import React from 'react';

const TrendingCoins = ({ coins = [], loading }) => {
  return (
    <div className="rounded-2xl border p-5"
         style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}>
      <h2 className="text-base font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--text-1)' }}>
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
             style={{ color: 'var(--accent)' }}>
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
        </svg>
        Trending
      </h2>

      {loading && !coins.length ? (
        <div className="space-y-3">
          {Array(7).fill(0).map((_, i) => (
            <div key={i} className="flex items-center gap-3 animate-pulse">
              <div className="w-7 h-7 rounded-full" style={{ backgroundColor: 'var(--border)' }} />
              <div className="flex-1 h-3 rounded" style={{ backgroundColor: 'var(--border)' }} />
              <div className="w-12 h-3 rounded" style={{ backgroundColor: 'var(--border)' }} />
            </div>
          ))}
        </div>
      ) : (
        <ol className="space-y-2.5">
          {coins.slice(0, 7).map((coin, i) => (
            <li key={coin.id} className="flex items-center gap-3">
              <span className="text-xs font-space w-4 text-right shrink-0" style={{ color: 'var(--text-3)' }}>
                {i + 1}
              </span>
              <img src={coin.small} alt={coin.name} className="w-6 h-6 rounded-full shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate" style={{ color: 'var(--text-1)' }}>{coin.name}</div>
                <div className="text-[10px] uppercase font-space" style={{ color: 'var(--text-3)' }}>{coin.symbol}</div>
              </div>
              <div className="text-xs font-space text-right shrink-0" style={{ color: 'var(--text-2)' }}>
                #{coin.market_cap_rank ?? '—'}
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
};

export default TrendingCoins;
