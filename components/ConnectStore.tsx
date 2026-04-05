'use client';

import { useState } from 'react';

export default function ConnectStore() {
  const [shopUrl, setShopUrl] = useState('');
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleConnect = async () => {
    setError('');
    
    // Validate shop URL
    let shop = shopUrl.trim().toLowerCase();
    
    // Remove https:// or http:// if present
    shop = shop.replace(/^https?:\/\//, '');
    
    // Remove trailing slash
    shop = shop.replace(/\/$/, '');
    
    // If user entered just the shop name, add .myshopify.com
    if (!shop.includes('.')) {
      shop = `${shop}.myshopify.com`;
    }
    
    // Validate format
    if (!shop.endsWith('.myshopify.com')) {
      setError('Please enter a valid Shopify store URL (e.g., yourstore.myshopify.com)');
      return;
    }

    setIsConnecting(true);
    
    // Redirect to OAuth flow
    window.location.href = `/api/auth/shopify?shop=${encodeURIComponent(shop)}`;
  };

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-[2rem] shadow-xl shadow-indigo-900/10 p-6 sm:p-8 border border-white/60 relative overflow-hidden text-left w-full">
      <div className="relative z-10">
        <div className="mb-6">
          <label className="block text-sm font-semibold text-slate-700 mb-2 ml-1">
            Connect your store
          </label>
          <div 
            className={`group relative bg-white border transition-all duration-300 rounded-xl overflow-hidden shadow-sm ${
              isFocused ? 'border-indigo-500 ring-4 ring-indigo-500/10' : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className={`w-5 h-5 transition-colors duration-300 ${isFocused ? 'text-indigo-500' : 'text-slate-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <input
              id="shop-url"
              type="text"
              value={shopUrl}
              onChange={(e) => setShopUrl(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              onKeyDown={(e) => e.key === 'Enter' && handleConnect()}
              placeholder="brandname.myshopify.com"
              className="w-full pl-11 pr-4 py-4 bg-transparent border-none text-slate-900 placeholder-slate-400 outline-none font-medium text-base h-full"
              disabled={isConnecting}
            />
          </div>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg flex items-center gap-2 mb-4 animate-shake border border-red-100">
            <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {error}
          </div>
        )}

        <button
          onClick={handleConnect}
          disabled={isConnecting || !shopUrl}
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/30 transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
        >
          {isConnecting ? (
            <>
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <span>Authenticating...</span>
            </>
          ) : (
            <>
              <span>Connect to Lumina</span>
              <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </>
          )}
        </button>
        
        <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500 font-medium">
          <svg className="w-3 h-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          Secure OAuth Integration
        </div>
      </div>
    </div>
  );
}
