import React from 'react';

const Navbar = ({ darkMode, onToggle, lastUpdated, refreshing, onRefresh }) => (
  <nav className="sticky top-0 z-50 w-full border-b glass"
       style={{ backgroundColor: 'var(--bg-nav)', borderColor: 'var(--border)' }}>
    <div className="max-w-7xl mx-auto px-5 h-14 flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg flex items-center justify-center text-sm font-bold"
             style={{ backgroundColor: 'var(--accent)', color: 'var(--text-inv)' }}>
          L
        </div>
        <span className="font-bold text-base tracking-tight" style={{ color: 'var(--text-1)' }}>
          LiveCoin
        </span>
        <span className="hidden sm:inline text-[10px] px-1.5 py-0.5 rounded font-bold uppercase"
              style={{ backgroundColor: 'var(--accent-sub)', color: 'var(--accent)' }}>
          Live
        </span>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-3">
        {lastUpdated && (
          <span className="hidden md:inline text-[10px] font-space" style={{ color: 'var(--text-3)' }}>
            Updated {lastUpdated}
          </span>
        )}

        {/* Refresh button */}
        <button
          onClick={onRefresh}
          disabled={refreshing}
          className="w-8 h-8 rounded-lg flex items-center justify-center border transition-colors"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)', color: 'var(--text-2)' }}
          title="Refresh data"
        >
          <span className={refreshing ? 'animate-spin inline-block' : ''}>↻</span>
        </button>

        {/* Dark mode toggle */}
        <button
          onClick={onToggle}
          className="w-8 h-8 rounded-lg flex items-center justify-center border transition-colors"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)', color: 'var(--text-2)' }}
          title={darkMode ? 'Light mode' : 'Dark mode'}
        >
        {darkMode ? (
          // Sun icon
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="5"/>
            <line x1="12" y1="1" x2="12" y2="3"/>
            <line x1="12" y1="21" x2="12" y2="23"/>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
            <line x1="1" y1="12" x2="3" y2="12"/>
            <line x1="21" y1="12" x2="23" y2="12"/>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
          </svg>
        ) : (
          // Moon icon
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
          </svg>
        )}
        </button>
      </div>
    </div>
  </nav>
);

export default Navbar;
