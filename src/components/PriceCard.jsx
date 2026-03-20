import React from 'react';

// === SECTION: CONSTANTS & CONFIG ===
const COIN_ICONS = {
  bitcoin: '₿',
  ethereum: 'Ξ',
  solana: '◎',
  binancecoin: 'BNB'
};

// === SECTION: COMPONENTS ===

const PriceCard = ({ id, name, price, change24h }) => {
  const isPositive = change24h >= 0;
  
  return (
    <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-brand-blue/50 transition-all group">
      <div className="flex justify-between items-start mb-4">
        <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-xl font-bold text-brand-blue group-hover:scale-110 transition-transform">
          {COIN_ICONS[id] || '◈'}
        </div>
        <div className={`px-2 py-1 rounded text-xs font-bold font-space ${isPositive ? 'bg-brand-green/10 text-brand-green' : 'bg-brand-red/10 text-brand-red'}`}>
          {isPositive ? '+' : ''}{change24h.toFixed(2)}%
        </div>
      </div>
      
      <div>
        <h3 className="text-slate-400 text-sm font-medium mb-1">{name}</h3>
        <p className="text-2xl font-bold font-space text-white">
          <span className="text-slate-500 mr-1">$</span>
          {price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </p>
      </div>
    </div>
  );
};

export default PriceCard;
