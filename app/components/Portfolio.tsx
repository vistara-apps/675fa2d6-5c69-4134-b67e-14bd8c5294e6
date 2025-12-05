'use client';

import { Wallet, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const assets = [
  {
    symbol: 'ETH',
    name: 'Ethereum',
    balance: '2.45',
    value: '$4,234.50',
    change: '+5.2%',
    positive: true,
  },
  {
    symbol: 'USDC',
    name: 'USD Coin',
    balance: '5,847.32',
    value: '$5,847.32',
    change: '0.0%',
    positive: true,
  },
  {
    symbol: 'WBTC',
    name: 'Wrapped Bitcoin',
    balance: '0.08',
    value: '$2,376.50',
    change: '+3.8%',
    positive: true,
  },
];

const transactions = [
  {
    id: 1,
    type: 'deposit',
    asset: 'ETH',
    amount: '0.5',
    value: '$865.00',
    timestamp: '2 hours ago',
  },
  {
    id: 2,
    type: 'trade',
    asset: 'USDC',
    amount: '1,200',
    value: '$1,200.00',
    timestamp: '5 hours ago',
  },
  {
    id: 3,
    type: 'reward',
    asset: 'ETH',
    amount: '0.12',
    value: '$207.60',
    timestamp: '1 day ago',
  },
];

export function Portfolio() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-fg">Portfolio Overview</h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg font-medium hover:bg-accent/90 transition-colors duration-200">
          <Wallet className="w-4 h-4" />
          Manage Assets
        </button>
      </div>

      <div className="gradient-border p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-text-secondary text-sm mb-1">Total Balance</p>
            <p className="text-4xl font-bold text-fg">$12,458.32</p>
          </div>
          <div className="flex items-center gap-2 text-success">
            <TrendingUp className="w-5 h-5" />
            <span className="text-xl font-semibold">+12.5%</span>
          </div>
        </div>

        <div className="space-y-4">
          {assets.map((asset, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-surface rounded-lg hover:bg-surface/80 transition-colors duration-200"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <span className="text-accent font-bold">{asset.symbol}</span>
                </div>
                <div>
                  <p className="font-semibold text-fg">{asset.name}</p>
                  <p className="text-sm text-text-secondary">{asset.balance} {asset.symbol}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-fg">{asset.value}</p>
                <div className="flex items-center gap-1">
                  {asset.positive ? (
                    <ArrowUpRight className="w-4 h-4 text-success" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4 text-error" />
                  )}
                  <span
                    className={`text-sm ${
                      asset.positive ? 'text-success' : 'text-error'
                    }`}
                  >
                    {asset.change}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="gradient-border p-6">
        <h3 className="text-xl font-semibold text-fg mb-4">Recent Transactions</h3>
        <div className="space-y-3">
          {transactions.map((tx) => (
            <div
              key={tx.id}
              className="flex items-center justify-between p-4 bg-surface rounded-lg"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    tx.type === 'deposit'
                      ? 'bg-success/20'
                      : tx.type === 'trade'
                      ? 'bg-accent/20'
                      : 'bg-warning/20'
                  }`}
                >
                  {tx.type === 'deposit' ? (
                    <ArrowDownRight className="w-5 h-5 text-success" />
                  ) : tx.type === 'trade' ? (
                    <TrendingUp className="w-5 h-5 text-accent" />
                  ) : (
                    <TrendingUp className="w-5 h-5 text-warning" />
                  )}
                </div>
                <div>
                  <p className="font-medium text-fg capitalize">{tx.type}</p>
                  <p className="text-sm text-text-secondary">{tx.timestamp}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-fg">
                  {tx.amount} {tx.asset}
                </p>
                <p className="text-sm text-text-secondary">{tx.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
