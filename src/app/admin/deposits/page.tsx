'use client';

import { useState, useEffect } from 'react';
import { Download, Check, X } from 'lucide-react';
import toast from 'react-hot-toast';
import GlassCard from '@/components/ui/GlassCard';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function AdminDeposits() {
  const [deposits, setDeposits] = useState<any[]>([]);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/admin/deposits')
      .then(r => r.json())
      .then(data => setDeposits(data.deposits || []));
  }, []);

  const handleAction = async (depositId: string, action: string) => {
    setActionLoading(depositId);
    try {
      const res = await fetch('/api/admin/deposits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ depositId, action }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      toast.success(`Deposit ${action}ed successfully`);
      fetch('/api/admin/deposits')
        .then(r => r.json())
        .then(d => setDeposits(d.deposits || []));
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setActionLoading(null);
    }
  };

  const pendingDeposits = deposits.filter(d => d.status === 'pending');
  const otherDeposits = deposits.filter(d => d.status !== 'pending');

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-purple-500/10 rounded-xl">
          <Download className="w-6 h-6 text-purple-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Manage Deposits</h2>
          <p className="text-sm text-gray-500">Approve or reject deposit requests</p>
        </div>
      </div>

      <GlassCard>
        <h3 className="text-lg font-semibold text-white mb-4">Pending Deposits ({pendingDeposits.length})</h3>
        {pendingDeposits.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No pending deposits</p>
        ) : (
          <div className="space-y-3">
            {pendingDeposits.map((dep: any) => (
              <div key={dep.id} className="flex items-center justify-between p-4 rounded-xl bg-dark-700/30">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <p className="text-sm font-medium text-white">{dep.user?.username || 'Unknown'}</p>
                    <span className="text-xs text-gray-500">({dep.user?.email})</span>
                  </div>
                  <p className="text-lg font-bold text-white">{formatCurrency(dep.amount)}</p>
                  <p className="text-xs text-gray-500">{dep.network} · {dep.orderId} · {formatDate(dep.createdAt)}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => handleAction(dep.id, 'approve')}
                    loading={actionLoading === dep.id}
                  >
                    <Check className="w-4 h-4 mr-1" /> Approve
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => handleAction(dep.id, 'reject')}
                    loading={actionLoading === dep.id}
                  >
                    <X className="w-4 h-4 mr-1" /> Reject
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </GlassCard>

      {otherDeposits.length > 0 && (
        <GlassCard>
          <h3 className="text-lg font-semibold text-white mb-4">All Deposits</h3>
          <div className="space-y-2">
            {otherDeposits.map((dep: any) => (
              <div key={dep.id} className="flex items-center justify-between p-3 rounded-xl bg-dark-700/30">
                <div>
                  <p className="text-sm font-medium text-white">{dep.user?.username || 'Unknown'}</p>
                  <p className="text-sm text-white">{formatCurrency(dep.amount)}</p>
                  <p className="text-xs text-gray-500">{dep.orderId}</p>
                </div>
                <div className="text-right">
                  <Badge variant={dep.status === 'approved' ? 'success' : dep.status === 'rejected' ? 'danger' : 'warning'}>
                    {dep.status}
                  </Badge>
                  <p className="text-xs text-gray-500 mt-1">{formatDate(dep.createdAt)}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      )}
    </div>
  );
}
