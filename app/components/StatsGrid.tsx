'use client';

import { TrendingUp, Cpu, Wallet, Activity } from 'lucide-react';

const stats = [
  {
    label: 'Total Portfolio Value',
    value: '$12,458.32',
    change: '+12.5%',
    icon: Wallet,
    positive: true,
  },
  {
    label: 'Active Trading Bots',
    value: '3',
    change: '2 profitable',
    icon: Activity,
    positive: true,
  },
  {
    label: 'DeSci Contributions',
    value: '156 hrs',
    change: '+24 hrs this week',
    icon: Cpu,
    positive: true,
  },
  {
    label: 'Total Earnings',
    value: '$2,847.91',
    change: '+8.3%',
    icon: TrendingUp,
    positive: true,
  },
];

export function StatsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="gradient-border p-6 hover:scale-105 transition-transform duration-200"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-accent/10 rounded-lg">
                <Icon className="w-6 h-6 text-accent" />
              </div>
              <span
                className={`text-sm font-medium ${
                  stat.positive ? 'text-success' : 'text-error'
                }`}
              >
                {stat.change}
              </span>
            </div>
            <div>
              <p className="text-text-secondary text-sm mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-fg">{stat.value}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
