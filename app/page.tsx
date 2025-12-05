'use client';

import { useEffect, useState } from 'react';
import { sdk } from '@farcaster/miniapp-sdk';
import { Header } from './components/Header';
import { StatsGrid } from './components/StatsGrid';
import { TradingBots } from './components/TradingBots';
import { DeSciProjects } from './components/DeSciProjects';
import { Portfolio } from './components/Portfolio';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'bots' | 'desci' | 'portfolio'>('bots');

  useEffect(() => {
    sdk.actions.ready();
  }, []);

  return (
    <main className="min-h-screen bg-bg">
      <Header />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-semibold text-fg mb-2">
            Abstract AI Financial Suite
          </h1>
          <p className="text-text-secondary text-lg">
            Automated, intelligent financial tools for passive income
          </p>
        </div>

        <StatsGrid />

        <div className="mt-8 mb-6">
          <div className="flex gap-4 border-b border-surface">
            <button
              onClick={() => setActiveTab('bots')}
              className={`px-6 py-3 font-medium transition-all duration-200 ${
                activeTab === 'bots'
                  ? 'text-accent border-b-2 border-accent'
                  : 'text-text-secondary hover:text-fg'
              }`}
            >
              Trading Bots
            </button>
            <button
              onClick={() => setActiveTab('desci')}
              className={`px-6 py-3 font-medium transition-all duration-200 ${
                activeTab === 'desci'
                  ? 'text-accent border-b-2 border-accent'
                  : 'text-text-secondary hover:text-fg'
              }`}
            >
              DeSci Projects
            </button>
            <button
              onClick={() => setActiveTab('portfolio')}
              className={`px-6 py-3 font-medium transition-all duration-200 ${
                activeTab === 'portfolio'
                  ? 'text-accent border-b-2 border-accent'
                  : 'text-text-secondary hover:text-fg'
              }`}
            >
              Portfolio
            </button>
          </div>
        </div>

        {activeTab === 'bots' && <TradingBots />}
        {activeTab === 'desci' && <DeSciProjects />}
        {activeTab === 'portfolio' && <Portfolio />}
      </div>
    </main>
  );
}
