'use client';

import { useState, useEffect } from 'react';
import { Users, DollarSign, TrendingUp, Download, Upload, PieChart } from 'lucide-react';
import StatCard from '@/components/ui/StatCard';
import GlassCard from '@/components/ui/GlassCard';
import Badge from '@/components/ui/Badge';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function AdminDashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/dashboard')
      .then(r => r.json())
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading || !data) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="glass-card rounded-2xl p-5 h-28" />
        ))}
      </div>
    );
  }

  const { stats, recentTransactions, recentUsers } = data;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white">Admin Dashboard</h2>
        <p className="text-sm text-gray-500">Overview of your platform</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard label="Total Users" value={stats.totalUsers.toString()} icon={<Users className="w-5 h-5" />} />
        <StatCard label="Total Deposits" value={formatCurrency(stats.totalDeposits)} icon={<Download className="w-5 h-5" />} />
        <StatCard label="Total Withdrawals" value={formatCurrency(stats.totalWithdrawals)} icon={<Upload className="w-5 h-5" />} />
        <StatCard label="Total Profit" value={formatCurrency(stats.totalProfit)} icon={<TrendingUp className="w-5 h-5" />} />
        <StatCard label="Active Investments" value={stats.activeInvestments.toString()} icon={<PieChart className="w-5 h-5" />} />
        <StatCard label="Pending" value={stats.pendingDeposits + stats.pendingWithdrawals} icon={<DollarSign className="w-5 h-5" />} trend="up" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <GlassCard>
          <h3 className="text-lg font-semibold text-white mb-4">Recent Users</h3>
          <div className="space-y-2">
            {recentUsers?.slice(0, 5).map((u: any) => (
              <div key={u.id} className="flex items-center justify-between p-2 rounded-lg bg-dark-700/30">
                <div>
                  <p className="text-sm text-white">{u.username}</p>
                  <p className="text-xs text-gray-500">{u.email}</p>
                </div>
                <Badge variant={u.role === 'admin' ? 'info' : 'default'}>{u.role}</Badge>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="text-lg font-semibold text-white mb-4">Recent Transactions</h3>
          <div className="space-y-2">
            {recentTransactions?.slice(0, 5).map((tx: any) => (
              <div key={tx.id} className="flex items-center justify-between p-2 rounded-lg bg-dark-700/30">
                <div>
                  <p className="text-sm text-white">{tx.user?.username || 'Unknown'}</p>
                  <p className="text-xs text-gray-500">{tx.description}</p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-medium ${tx.amount > 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {tx.amount > 0 ? '+' : ''}{formatCurrency(tx.amount)}
                  </p>
                  <Badge variant={tx.status === 'completed' ? 'success' : 'warning'}>{tx.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
