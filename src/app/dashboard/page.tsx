'use client';

import { useState, useEffect } from 'react';
import { Wallet, TrendingUp, ArrowUpRight, ArrowDownLeft, PieChart, DollarSign } from 'lucide-react';
import StatCard from '@/components/ui/StatCard';
import GlassCard from '@/components/ui/GlassCard';
import Badge from '@/components/ui/Badge';
import { formatCurrency, formatDate } from '@/lib/utils';

interface DashboardData {
  user: {
    balance: number;
    totalDeposited: number;
    totalWithdrawn: number;
    totalProfit: number;
    todayProfit: number;
  };
  investments: any[];
  transactions: any[];
  stats: {
    activeInvestments: number;
    completedInvestments: number;
    pendingDeposits: number;
    pendingWithdrawals: number;
  };
}

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/user').then(r => r.json()),
      fetch('/api/user/investments').then(r => r.json()),
    ]).then(([userData, investData]) => {
      setData({
        user: userData.user,
        investments: investData.investments || [],
        transactions: [],
        stats: {
          activeInvestments: (investData.investments || []).filter((i: any) => i.status === 'active').length,
          completedInvestments: (investData.investments || []).filter((i: any) => i.status === 'completed').length,
          pendingDeposits: 0,
          pendingWithdrawals: 0,
        },
      });
    }).finally(() => setLoading(false));
  }, []);

  if (loading || !data) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="glass-card rounded-2xl p-5 h-28" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Current Balance"
          value={formatCurrency(data.user.balance)}
          icon={<Wallet className="w-5 h-5" />}
          trend="up"
        />
        <StatCard
          label="Total Deposited"
          value={formatCurrency(data.user.totalDeposited)}
          icon={<ArrowDownLeft className="w-5 h-5" />}
        />
        <StatCard
          label="Total Withdrawn"
          value={formatCurrency(data.user.totalWithdrawn)}
          icon={<ArrowUpRight className="w-5 h-5" />}
        />
        <StatCard
          label="Total Profit"
          value={formatCurrency(data.user.totalProfit)}
          icon={<TrendingUp className="w-5 h-5" />}
          trend="up"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Today&apos;s Profit</p>
              <p className="text-2xl font-bold text-green-400">{formatCurrency(data.user.todayProfit)}</p>
            </div>
            <div className="p-3 bg-green-500/10 rounded-xl">
              <TrendingUp className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </GlassCard>
        <GlassCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Active Investments</p>
              <p className="text-2xl font-bold text-white">{data.stats.activeInvestments}</p>
            </div>
            <div className="p-3 bg-blue-500/10 rounded-xl">
              <PieChart className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </GlassCard>
        <GlassCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Pending Deposits</p>
              <p className="text-2xl font-bold text-yellow-400">{data.stats.pendingDeposits}</p>
            </div>
            <div className="p-3 bg-yellow-500/10 rounded-xl">
              <ArrowDownLeft className="w-6 h-6 text-yellow-400" />
            </div>
          </div>
        </GlassCard>
        <GlassCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Pending Withdrawals</p>
              <p className="text-2xl font-bold text-white">{data.stats.pendingWithdrawals}</p>
            </div>
            <div className="p-3 bg-purple-500/10 rounded-xl">
              <ArrowUpRight className="w-6 h-6 text-purple-400" />
            </div>
          </div>
        </GlassCard>
      </div>

      <GlassCard>
        <h3 className="text-lg font-semibold text-white mb-4">Active Investments</h3>
        {data.investments.filter(i => i.status === 'active').length === 0 ? (
          <p className="text-gray-500 text-center py-8">No active investments. Start investing now!</p>
        ) : (
          <div className="space-y-3">
            {data.investments.filter(i => i.status === 'active').map((inv: any) => (
              <div key={inv.id} className="flex items-center justify-between p-3 rounded-xl bg-dark-700/30">
                <div>
                  <p className="text-sm font-medium text-white">{inv.plan?.name || 'Investment'}</p>
                  <p className="text-xs text-gray-500">{inv.remainingDays} days remaining</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-green-400">+{formatCurrency(inv.dailyProfit)}/day</p>
                  <p className="text-xs text-gray-500">{formatCurrency(inv.amount)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </GlassCard>

      <GlassCard>
        <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
        <p className="text-gray-500 text-center py-8">No recent activity</p>
      </GlassCard>
    </div>
  );
}
