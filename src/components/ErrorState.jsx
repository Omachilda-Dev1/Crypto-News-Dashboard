import React from 'react';

// === SECTION: COMPONENTS ===

const ErrorState = ({ message, onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-brand-red/10 border border-brand-red/20 rounded-2xl text-center space-y-4">
      <div className="w-12 h-12 bg-brand-red/20 rounded-full flex items-center justify-center text-brand-red">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </div>
      <div>
        <h3 className="text-lg font-bold text-white mb-1">Update Failed</h3>
        <p className="text-slate-400 text-sm max-w-xs">{message || "We couldn't reach the crypto servers."}</p>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-6 py-2 bg-brand-red hover:bg-red-600 text-white rounded-full transition-colors text-sm font-medium"
        >
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorState;
