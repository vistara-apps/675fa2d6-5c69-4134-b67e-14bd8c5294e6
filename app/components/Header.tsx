'use client';

import { Wallet, Menu } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [isConnected, setIsConnected] = useState(false);

  const handleConnect = () => {
    setIsConnected(!isConnected);
  };

  return (
    <header className="border-b border-surface bg-surface/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center glow-effect">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <span className="text-xl font-semibold text-fg">Abstract AI</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={handleConnect}
              className="flex items-center gap-2 px-6 py-2.5 bg-accent text-white rounded-lg font-medium hover:bg-accent/90 transition-all duration-200 shadow-button"
            >
              <Wallet className="w-4 h-4" />
              {isConnected ? 'Connected' : 'Connect Wallet'}
            </button>
            
            <button className="p-2 hover:bg-surface rounded-lg transition-colors duration-200">
              <Menu className="w-6 h-6 text-fg" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
