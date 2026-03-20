import React from 'react';

// === SECTION: COMPONENTS ===

const MarketSummary = ({ totalCoins, lastUpdated, marketMood }) => {
  const isBullish = marketMood === 'Bullish';

  return (
    <div className="w-full bg-slate-900/80 backdrop-blur-md border-b border-slate-800 py-2 px-6 flex justify-between items-center text-[10px] md:text-xs uppercase tracking-widest font-bold">
      <div className="flex gap-4 items-center">
        <span className="text-slate-500">Tracking: <span className="text-white">{totalCoins} Assets</span></span>
        <span className="text-slate-500">Mood: 
          <span className={`ml-2 px-2 py-0.5 rounded ${isBullish ? 'bg-brand-green/20 text-brand-green' : 'bg-brand-red/20 text-brand-red'}`}>
            {marketMood}
          </span>
        </span>
      </div>
      
      <div className="flex items-center gap-2">
        <span className="text-slate-500 hidden sm:inline">Last Sync:</span>
        <span className="text-slate-300 font-mono italic">{lastUpdated}</span>
        <div className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" title="System Live" />
      </div>
    </div>
  );
};

export default MarketSummary;
