import React from 'react';

// === SECTION: COMPONENTS ===

const NewsCard = ({ article }) => {
  const { title, source_info, published_on, imageurl, url, tags } = article;
  
  // Convert UNIX timestamp to relative time (simplified for learning)
  const getTimeAgo = (timestamp) => {
    const seconds = Math.floor(Date.now() / 1000 - timestamp);
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  return (
    <a 
      href={url} 
      target="_blank" 
      rel="noopener noreferrer"
      className="bg-slate-900/40 border border-slate-800/50 p-4 rounded-xl flex gap-4 hover:bg-slate-800/50 hover:border-brand-blue/30 transition-all group"
    >
      <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0 bg-slate-800">
        <img 
          src={imageurl} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => e.target.src = 'https://via.placeholder.com/150'}
        />
      </div>
      
      <div className="flex flex-col justify-between py-0.5">
        <div>
          <h4 className="text-slate-200 font-medium line-clamp-2 leading-tight group-hover:text-white transition-colors">
            {title}
          </h4>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-brand-blue text-[10px] font-bold uppercase py-0.5 px-1.5 bg-brand-blue/10 rounded">
              {source_info.name}
            </span>
            <span className="text-slate-500 text-[10px] italic">
              {getTimeAgo(published_on)}
            </span>
          </div>
        </div>
        
        <div className="flex gap-1 mt-2">
          {tags.split('|').slice(0, 2).map(tag => (
            <span key={tag} className="text-[9px] text-slate-500">#{tag}</span>
          ))}
        </div>
      </div>
    </a>
  );
};

export default NewsCard;
