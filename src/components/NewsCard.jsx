import React from 'react';

const ago = (dateStr) => {
  const s = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
  if (s < 60)    return `${s}s ago`;
  if (s < 3600)  return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
};

const NewsCard = ({ article }) => {
  const { title, description, news_site, crawled_at, thumb_2x, url } = article;

  return (
    <a href={url} target="_blank" rel="noopener noreferrer"
       className="flex gap-3 p-4 rounded-xl border transition-all duration-200 group"
       style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
       onMouseEnter={e => {
         e.currentTarget.style.borderColor = 'var(--accent)';
         e.currentTarget.style.backgroundColor = 'var(--bg-card-alt)';
       }}
       onMouseLeave={e => {
         e.currentTarget.style.borderColor = 'var(--border-subtle)';
         e.currentTarget.style.backgroundColor = 'var(--bg-card)';
       }}>

      {/* Thumbnail */}
      <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0"
           style={{ backgroundColor: 'var(--bg-surface)' }}>
        <img src={thumb_2x} alt=""
             className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
             onError={e => {
               e.target.onerror = null;
               e.target.src = `https://placehold.co/80x80/044226/10EF89?text=${encodeURIComponent(news_site?.[0] ?? 'N')}`;
             }} />
      </div>

      {/* Content */}
      <div className="flex flex-col justify-between min-w-0 flex-1">
        <div>
          <h4 className="text-sm font-semibold leading-snug line-clamp-2 mb-1"
              style={{ color: 'var(--text-1)' }}>
            {title}
          </h4>
          <p className="text-xs line-clamp-2 hidden sm:block" style={{ color: 'var(--text-3)' }}>
            {description}
          </p>
        </div>
        <div className="flex items-center gap-2 mt-2 flex-wrap">
          <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded"
                style={{ backgroundColor: 'var(--accent-sub)', color: 'var(--accent)' }}>
            {news_site ?? 'Unknown'}
          </span>
          <span className="text-[10px] font-space" style={{ color: 'var(--text-3)' }}>
            {crawled_at ? ago(crawled_at) : ''}
          </span>
        </div>
      </div>
    </a>
  );
};

export default NewsCard;
