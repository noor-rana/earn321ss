'use client';

import { useState, useEffect } from 'react';
import { Clock, ArrowDownLeft, ArrowUpRight, Gift, TrendingUp, Wallet } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';
import Badge from '@/components/ui/Badge';
import { formatCurrency, formatDate } from '@/lib/utils';

const typeIcons: Record<string, React.ReactNode> = {
  deposit: <ArrowDownLeft className="w-4 h-4 text-green-400" />,
  withdrawal: <ArrowUpRight className="w-4 h-4 text-red-400" />,
  profit: <TrendingUp className="w-4 h-4 text-green-400" />,
  investment: <Wallet className="w-4 h-4 text-purple-400" />,
  referral: <Gift className="w-4 h-4 text-yellow-400" />,
  bonus: <Gift className="w-4 h-4 text-blue-400" />,
};

export default function HistoryPage() {
  const [transactions, setTransactions] = useState<any[]>([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const [depositsRes, withdrawalsRes] = await Promise.all([
          fetch('/api/deposit').then(r => r.json()),
          fetch('/api/withdraw').then(r => r.json()),
        ]);

        const txns: any[] = [];

        (depositsRes.deposits || []).forEach((d: any) => {
          txns.push({
            id: d.id,
            type: 'deposit',
            amount: d.amount,
            description: `Deposit via ${d.network}`,
            status: d.status,
            createdAt: d.createdAt,
          });
        });

        (withdrawalsRes.withdrawals || []).forEach((w: any) => {
          txns.push({
            id: w.id,
            type: 'withdrawal',
            amount: -w.amount,
            description: `Withdrawal to ${w.network}`,
            status: w.status,
            createdAt: w.createdAt,
          });
        });

        txns.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        setTransactions(txns);
      } catch (err) {
        console.error(err);
      }
    };

    fetchHistory();
  }, []);

  const filtered = filter === 'all' ? transactions : transactions.filter(t => t.type === filter);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-purple-500/10 rounded-xl">
            <Clock className="w-6 h-6 text-purple-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Transaction History</h2>
            <p className="text-sm text-gray-500">View all your transactions</p>
          </div>
        </div>
      </div>

      <div className="flex space-x-2 overflow-x-auto pb-2">
        {['all', 'deposit', 'withdrawal', 'profit', 'investment', 'referral', 'bonus'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
              filter === f
                ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                : 'bg-dark-700/50 text-gray-400 border border-transparent hover:border-purple-500/30'
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <GlassCard>
        {filtered.length === 0 ? (
          <p className="text-gray-500 text-center py-12">No transactions found</p>
        ) : (
          <div className="space-y-2">
            {filtered.map((tx: any) => (
              <div key={tx.id} className="flex items-center justify-between p-3 rounded-xl bg-dark-700/30">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-dark-700 rounded-xl flex items-center justify-center">
                    {typeIcons[tx.type] || <Wallet className="w-4 h-4 text-gray-400" />}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white capitalize">{tx.type}</p>
                    <p className="text-xs text-gray-500">{tx.description}</p>
                    <p className="text-xs text-gray-600">{formatDate(tx.createdAt)}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-semibold ${tx.amount > 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {tx.amount > 0 ? '+' : ''}{formatCurrency(tx.amount)}
                  </p>
                  <Badge variant={tx.status === 'completed' || tx.status === 'approved' ? 'success' : tx.status === 'rejected' ? 'danger' : 'warning'}>
                    {tx.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        )}
      </GlassCard>
    </div>
  );
}
