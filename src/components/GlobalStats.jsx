import React from 'react';

const fmt = (n) => {
  if (!n && n !== 0) return '—';
  if (n >= 1e12) return `$${(n / 1e12).toFixed(2)}T`;
  if (n >= 1e9)  return `$${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6)  return `$${(n / 1e6).toFixed(2)}M`;
  return `$${n.toLocaleString()}`;
};

const Stat = ({ label, value, sub, up }) => (
  <div className="flex flex-col gap-0.5">
    <span className="text-[10px] uppercase tracking-widest font-bold" style={{ color: 'var(--text-3)' }}>
      {label}
    </span>
    <span className="text-sm font-bold font-space" style={{ color: 'var(--text-1)' }}>{value}</span>
    {sub !== undefined && (
      <span className="text-[10px] font-space" style={{ color: up ? 'var(--up)' : 'var(--down)' }}>
        {up ? '▲' : '▼'} {Math.abs(sub).toFixed(1)}%
      </span>
    )}
  </div>
);

const GlobalStats = ({ global: g, fearGreed }) => {
  if (!g) return null;

  const mcap = g.total_market_cap?.usd;
  const vol  = g.total_volume?.usd;
  const mcapChange = g.market_cap_change_percentage_24h_usd;
  const btcDom = g.market_cap_percentage?.btc;
  const ethDom = g.market_cap_percentage?.eth;
  const coins  = g.active_cryptocurrencies;

  const fgValue = fearGreed ? parseInt(fearGreed.value) : null;
  const fgLabel = fearGreed?.value_classification ?? '—';
  const fgColor = fgValue
    ? fgValue >= 60 ? 'var(--up)' : fgValue <= 30 ? 'var(--down)' : 'var(--warning)'
    : 'var(--text-3)';

  return (
    <div className="w-full border-b"
         style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}>
      <div className="max-w-7xl mx-auto px-6 py-3 flex flex-wrap gap-6 items-center justify-between">
        <Stat label="Market Cap" value={fmt(mcap)} sub={mcapChange} up={mcapChange >= 0} />
        <Stat label="24h Volume" value={fmt(vol)} />
        <Stat label="BTC Dom." value={btcDom ? `${btcDom.toFixed(1)}%` : '—'} />
        <Stat label="ETH Dom." value={ethDom ? `${ethDom.toFixed(1)}%` : '—'} />
        <Stat label="Active Coins" value={coins?.toLocaleString() ?? '—'} />
        {fearGreed && (
          <div className="flex flex-col gap-0.5">
            <span className="text-[10px] uppercase tracking-widest font-bold" style={{ color: 'var(--text-3)' }}>
              Fear & Greed
            </span>
            <span className="text-sm font-bold font-space" style={{ color: fgColor }}>
              {fearGreed.value} — {fgLabel}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default GlobalStats;
