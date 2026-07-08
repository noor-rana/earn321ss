'use client';

import { useState, useEffect } from 'react';
import { Upload, Check, X } from 'lucide-react';
import toast from 'react-hot-toast';
import GlassCard from '@/components/ui/GlassCard';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function AdminWithdrawals() {
  const [withdrawals, setWithdrawals] = useState<any[]>([]);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/admin/withdrawals')
      .then(r => r.json())
      .then(data => setWithdrawals(data.withdrawals || []));
  }, []);

  const handleAction = async (withdrawalId: string, action: string) => {
    setActionLoading(withdrawalId);
    try {
      const res = await fetch('/api/admin/withdrawals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ withdrawalId, action }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      toast.success(`Withdrawal ${action}ed successfully`);
      fetch('/api/admin/withdrawals')
        .then(r => r.json())
        .then(d => setWithdrawals(d.withdrawals || []));
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setActionLoading(null);
    }
  };

  const pendingWithdrawals = withdrawals.filter(w => w.status === 'pending');
  const otherWithdrawals = withdrawals.filter(w => w.status !== 'pending');

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-purple-500/10 rounded-xl">
          <Upload className="w-6 h-6 text-purple-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Manage Withdrawals</h2>
          <p className="text-sm text-gray-500">Approve or reject withdrawal requests</p>
        </div>
      </div>

      <GlassCard>
        <h3 className="text-lg font-semibold text-white mb-4">Pending Withdrawals ({pendingWithdrawals.length})</h3>
        {pendingWithdrawals.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No pending withdrawals</p>
        ) : (
          <div className="space-y-3">
            {pendingWithdrawals.map((w: any) => (
              <div key={w.id} className="flex items-center justify-between p-4 rounded-xl bg-dark-700/30">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <p className="text-sm font-medium text-white">{w.user?.username || 'Unknown'}</p>
                    <span className="text-xs text-gray-500">({w.user?.email})</span>
                  </div>
                  <p className="text-lg font-bold text-white">{formatCurrency(w.amount)}</p>
                  <p className="text-xs text-gray-500">{w.network} · {w.walletAddress?.slice(0, 12)}... · {formatDate(w.createdAt)}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => handleAction(w.id, 'approve')}
                    loading={actionLoading === w.id}
                  >
                    <Check className="w-4 h-4 mr-1" /> Approve
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => handleAction(w.id, 'reject')}
                    loading={actionLoading === w.id}
                  >
                    <X className="w-4 h-4 mr-1" /> Reject
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </GlassCard>

      {otherWithdrawals.length > 0 && (
        <GlassCard>
          <h3 className="text-lg font-semibold text-white mb-4">All Withdrawals</h3>
          <div className="space-y-2">
            {otherWithdrawals.map((w: any) => (
              <div key={w.id} className="flex items-center justify-between p-3 rounded-xl bg-dark-700/30">
                <div>
                  <p className="text-sm font-medium text-white">{w.user?.username || 'Unknown'}</p>
                  <p className="text-sm text-white">{formatCurrency(w.amount)}</p>
                  <p className="text-xs text-gray-500">{w.network}</p>
                </div>
                <div className="text-right">
                  <Badge variant={w.status === 'approved' ? 'success' : w.status === 'rejected' ? 'danger' : 'warning'}>
                    {w.status}
                  </Badge>
                  <p className="text-xs text-gray-500 mt-1">{formatDate(w.createdAt)}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      )}
    </div>
  );
}
