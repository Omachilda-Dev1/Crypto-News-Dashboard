import React from 'react';

// Scrolling ticker tape showing top coin prices
const Ticker = ({ coins = [] }) => {
  if (!coins.length) return null;

  const items = [...coins, ...coins]; // duplicate for seamless loop

  return (
    <div className="ticker-wrap border-b py-2 glass"
         style={{ backgroundColor: 'var(--bg-nav)', borderColor: 'var(--border)' }}>
      <div className="ticker-track">
        {items.map((coin, i) => {
          const up = coin.price_change_percentage_24h >= 0;
          return (
            <span key={`${coin.id}-${i}`}
                  className="flex items-center gap-1.5 px-5 text-xs font-space whitespace-nowrap">
              <img src={coin.image} alt={coin.symbol} className="w-4 h-4 rounded-full" />
              <span className="font-bold uppercase" style={{ color: 'var(--text-1)' }}>
                {coin.symbol}
              </span>
              <span style={{ color: 'var(--text-2)' }}>
                ${coin.current_price?.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </span>
              <span style={{ color: up ? 'var(--up)' : 'var(--down)' }}>
                {up ? '▲' : '▼'} {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
              </span>
              <span style={{ color: 'var(--border)' }}>|</span>
            </span>
          );
        })}
      </div>
    </div>
  );
};

export default Ticker;
