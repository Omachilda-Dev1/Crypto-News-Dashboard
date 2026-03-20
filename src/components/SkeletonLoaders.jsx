import React from 'react';

// === SECTION: COMPONENTS ===

/**
 * Skeleton for Crypto Price Cards
 */
export const PriceCardSkeleton = () => (
  <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl animate-pulse">
    <div className="flex justify-between items-start mb-4">
      <div className="w-10 h-10 bg-slate-700 rounded-full" />
      <div className="w-16 h-6 bg-slate-700 rounded-lg" />
    </div>
    <div className="space-y-3">
      <div className="w-24 h-4 bg-slate-700 rounded" />
      <div className="w-32 h-8 bg-slate-700 rounded" />
    </div>
  </div>
);

/**
 * Skeleton for News Feed Items
 */
export const NewsCardSkeleton = () => (
  <div className="bg-slate-800/30 border border-slate-800 p-4 rounded-xl flex gap-4 animate-pulse">
    <div className="w-24 h-24 bg-slate-700 rounded-lg shrink-0" />
    <div className="flex-1 space-y-3 py-1">
      <div className="w-3/4 h-5 bg-slate-700 rounded" />
      <div className="flex gap-2">
        <div className="w-20 h-3 bg-slate-700 rounded" />
        <div className="w-16 h-3 bg-slate-700 rounded" />
      </div>
    </div>
  </div>
);
