'use client';

import { Bot, TrendingUp, Pause, Play, Settings2 } from 'lucide-react';

const bots = [
  {
    id: 1,
    name: 'Momentum Trader',
    strategy: 'Trend Following',
    status: 'active',
    profit: '+$847.32',
    profitPercent: '+15.2%',
    allocation: '$5,570',
    trades: 127,
  },
  {
    id: 2,
    name: 'Arbitrage Hunter',
    strategy: 'Cross-Exchange Arbitrage',
    status: 'active',
    profit: '+$423.18',
    profitPercent: '+8.7%',
    allocation: '$4,860',
    trades: 89,
  },
  {
    id: 3,
    name: 'Mean Reversion',
    strategy: 'Statistical Arbitrage',
    status: 'paused',
    profit: '-$124.50',
    profitPercent: '-2.1%',
    allocation: '$5,920',
    trades: 45,
  },
];

export function TradingBots() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-fg">AI Trading Bots</h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg font-medium hover:bg-accent/90 transition-colors duration-200">
          <Bot className="w-4 h-4" />
          Create New Bot
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {bots.map((bot) => (
          <div key={bot.id} className="gradient-border p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <Bot className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-fg">{bot.name}</h3>
                  <p className="text-sm text-text-secondary">{bot.strategy}</p>
                </div>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  bot.status === 'active'
                    ? 'bg-success/20 text-success'
                    : 'bg-warning/20 text-warning'
                }`}
              >
                {bot.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-text-secondary text-sm mb-1">Profit</p>
                <p className="text-xl font-bold text-fg">{bot.profit}</p>
                <p
                  className={`text-sm ${
                    bot.profitPercent.startsWith('+')
                      ? 'text-success'
                      : 'text-error'
                  }`}
                >
                  {bot.profitPercent}
                </p>
              </div>
              <div>
                <p className="text-text-secondary text-sm mb-1">Allocation</p>
                <p className="text-xl font-bold text-fg">{bot.allocation}</p>
                <p className="text-sm text-text-secondary">{bot.trades} trades</p>
              </div>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-surface hover:bg-surface/80 text-fg rounded-lg font-medium transition-colors duration-200">
                {bot.status === 'active' ? (
                  <>
                    <Pause className="w-4 h-4" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Resume
                  </>
                )}
              </button>
              <button className="flex items-center justify-center gap-2 px-4 py-2 bg-surface hover:bg-surface/80 text-fg rounded-lg font-medium transition-colors duration-200">
                <Settings2 className="w-4 h-4" />
              </button>
              <button className="flex items-center justify-center gap-2 px-4 py-2 bg-accent/10 hover:bg-accent/20 text-accent rounded-lg font-medium transition-colors duration-200">
                <TrendingUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
