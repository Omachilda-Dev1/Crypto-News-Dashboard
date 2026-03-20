import React from 'react';
import Sparkline from './Sparkline';

const pct = (v) => {
  if (v == null) return <span style={{ color: 'var(--text-3)' }}>—</span>;
  const up = v >= 0;
  return (
    <span style={{ color: up ? 'var(--up)' : 'var(--down)' }}>
      {up ? '+' : ''}{v.toFixed(2)}%
    </span>
  );
};

const usd = (v) =>
  v == null ? '—' :
  v >= 1e9  ? `$${(v / 1e9).toFixed(2)}B` :
  v >= 1e6  ? `$${(v / 1e6).toFixed(2)}M` :
  `$${v.toLocaleString(undefined, { maximumFractionDigits: 6 })}`;

const CoinRow = ({ coin, rank }) => {
  const up7 = (coin.price_change_percentage_7d_in_currency ?? 0) >= 0;
  return (
    <tr className="border-b transition-colors"
        style={{ borderColor: 'var(--border-subtle)' }}
        onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--bg-card-alt)'}
        onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}>
      <td className="py-3 px-4 text-xs font-space" style={{ color: 'var(--text-3)' }}>{rank}</td>
      <td className="py-3 px-4">
        <div className="flex items-center gap-2">
          <img src={coin.image} alt={coin.name} className="w-6 h-6 rounded-full" />
          <div>
            <div className="text-sm font-bold" style={{ color: 'var(--text-1)' }}>{coin.name}</div>
            <div className="text-[10px] uppercase font-space" style={{ color: 'var(--text-3)' }}>{coin.symbol}</div>
          </div>
        </div>
      </td>
      <td className="py-3 px-4 text-right font-space text-sm font-bold" style={{ color: 'var(--text-1)' }}>
        {usd(coin.current_price)}
      </td>
      <td className="py-3 px-4 text-right text-xs font-space">
        {pct(coin.price_change_percentage_1h_in_currency)}
      </td>
      <td className="py-3 px-4 text-right text-xs font-space">
        {pct(coin.price_change_percentage_24h_in_currency)}
      </td>
      <td className="py-3 px-4 text-right text-xs font-space">
        {pct(coin.price_change_percentage_7d_in_currency)}
      </td>
      <td className="py-3 px-4 text-right text-xs font-space hidden md:table-cell" style={{ color: 'var(--text-2)' }}>
        {usd(coin.market_cap)}
      </td>
      <td className="py-3 px-4 text-right text-xs font-space hidden lg:table-cell" style={{ color: 'var(--text-2)' }}>
        {usd(coin.total_volume)}
      </td>
      <td className="py-3 px-4 hidden xl:table-cell">
        <Sparkline
          data={coin.sparkline_in_7d?.price ?? []}
          positive={up7}
          width={80}
          height={28}
        />
      </td>
    </tr>
  );
};

const CoinTableSkeleton = () => (
  <tbody>
    {Array(10).fill(0).map((_, i) => (
      <tr key={i} className="border-b animate-pulse" style={{ borderColor: 'var(--border-subtle)' }}>
        {Array(9).fill(0).map((_, j) => (
          <td key={j} className="py-4 px-4">
            <div className="h-4 rounded" style={{ backgroundColor: 'var(--border)', width: j === 1 ? '120px' : '60px' }} />
          </td>
        ))}
      </tr>
    ))}
  </tbody>
);

const SORT_KEYS = {
  rank:   'market_cap_rank',
  price:  'current_price',
  '1h':   'price_change_percentage_1h_in_currency',
  '24h':  'price_change_percentage_24h_in_currency',
  '7d':   'price_change_percentage_7d_in_currency',
  mcap:   'market_cap',
  volume: 'total_volume',
};

const CoinTable = ({ coins, loading, error, onRetry }) => {
  const [sort, setSort] = React.useState({ key: 'rank', dir: 1 });
  const [search, setSearch] = React.useState('');

  const toggle = (key) =>
    setSort(s => ({ key, dir: s.key === key ? -s.dir : 1 }));

  const filtered = React.useMemo(() => {
    const q = search.toLowerCase();
    return (coins ?? [])
      .filter(c => !q || c.name.toLowerCase().includes(q) || c.symbol.toLowerCase().includes(q))
      .sort((a, b) => {
        const field = SORT_KEYS[sort.key];
        return ((a[field] ?? 0) - (b[field] ?? 0)) * sort.dir;
      });
  }, [coins, sort, search]);

  const Th = ({ label, sortKey, className = '' }) => (
    <th
      className={`py-3 px-4 text-[10px] uppercase tracking-wider font-bold cursor-pointer select-none whitespace-nowrap ${className}`}
      style={{ color: sort.key === sortKey ? 'var(--accent)' : 'var(--text-3)' }}
      onClick={() => sortKey && toggle(sortKey)}
    >
      {label} {sortKey && sort.key === sortKey ? (sort.dir === 1 ? '↑' : '↓') : ''}
    </th>
  );

  return (
    <div className="rounded-2xl border overflow-hidden"
         style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}>
      {/* Table header bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 px-5 py-4 border-b"
           style={{ borderColor: 'var(--border)' }}>
        <h2 className="text-lg font-bold" style={{ color: 'var(--text-1)' }}>
          Market — Top Coins
        </h2>
        <input
          type="text"
          placeholder="Search coin..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="text-sm px-3 py-1.5 rounded-lg border focus:outline-none w-full sm:w-48"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border)',
            color: 'var(--text-1)',
          }}
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead style={{ backgroundColor: 'var(--bg-surface)' }}>
            <tr>
              <Th label="#"      sortKey="rank" />
              <Th label="Coin"   />
              <Th label="Price"  sortKey="price"  className="text-right" />
              <Th label="1h"     sortKey="1h"     className="text-right" />
              <Th label="24h"    sortKey="24h"    className="text-right" />
              <Th label="7d"     sortKey="7d"     className="text-right" />
              <Th label="Mkt Cap" sortKey="mcap"  className="text-right hidden md:table-cell" />
              <Th label="Volume" sortKey="volume" className="text-right hidden lg:table-cell" />
              <Th label="7d Chart"                className="hidden xl:table-cell" />
            </tr>
          </thead>

          {loading && !coins?.length ? (
            <CoinTableSkeleton />
          ) : error && !coins?.length ? (
            <tbody>
              <tr>
                <td colSpan={9} className="py-12 text-center text-sm" style={{ color: 'var(--text-3)' }}>
                  {error} —{' '}
                  <button onClick={onRetry} style={{ color: 'var(--accent)' }} className="underline">
                    retry
                  </button>
                </td>
              </tr>
            </tbody>
          ) : (
            <tbody>
              {filtered.map((coin, i) => (
                <CoinRow key={coin.id} coin={coin} rank={coin.market_cap_rank ?? i + 1} />
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={9} className="py-10 text-center text-sm" style={{ color: 'var(--text-3)' }}>
                    No coins match "{search}"
                  </td>
                </tr>
              )}
            </tbody>
          )}
        </table>
      </div>
    </div>
  );
};

export default CoinTable;
