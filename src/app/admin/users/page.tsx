'use client';

import { useState, useEffect } from 'react';
import { Users, Ban, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import GlassCard from '@/components/ui/GlassCard';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function AdminUsers() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('/api/admin/users')
      .then(r => r.json())
      .then(data => setUsers(data.users || []));
  }, []);

  const toggleActive = async (userId: string) => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, action: 'toggle-active' }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      toast.success('User status updated');
      fetch('/api/admin/users')
        .then(r => r.json())
        .then(d => setUsers(d.users || []));
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-purple-500/10 rounded-xl">
          <Users className="w-6 h-6 text-purple-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Manage Users</h2>
          <p className="text-sm text-gray-500">View and manage platform users</p>
        </div>
      </div>

      <GlassCard>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-700/50">
                <th className="text-left p-3 text-gray-400 font-medium">User</th>
                <th className="text-left p-3 text-gray-400 font-medium">Role</th>
                <th className="text-right p-3 text-gray-400 font-medium">Balance</th>
                <th className="text-right p-3 text-gray-400 font-medium">Deposited</th>
                <th className="text-right p-3 text-gray-400 font-medium">Status</th>
                <th className="text-right p-3 text-gray-400 font-medium">Joined</th>
                <th className="text-right p-3 text-gray-400 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u: any) => (
                <tr key={u.id} className="border-b border-gray-800/50 hover:bg-dark-700/30">
                  <td className="p-3">
                    <p className="text-white font-medium">{u.username}</p>
                    <p className="text-gray-500 text-xs">{u.email}</p>
                  </td>
                  <td className="p-3">
                    <Badge variant={u.role === 'admin' ? 'info' : 'default'}>{u.role}</Badge>
                  </td>
                  <td className="p-3 text-right text-white">{formatCurrency(u.balance)}</td>
                  <td className="p-3 text-right text-white">{formatCurrency(u.totalDeposited)}</td>
                  <td className="p-3 text-right">
                    <Badge variant={u.isActive ? 'success' : 'danger'}>{u.isActive ? 'Active' : 'Banned'}</Badge>
                  </td>
                  <td className="p-3 text-right text-gray-400 text-xs">{formatDate(u.createdAt)}</td>
                  <td className="p-3 text-right">
                    <Button
                      size="sm"
                      variant={u.isActive ? 'danger' : 'primary'}
                      onClick={() => toggleActive(u.id)}
                      loading={loading}
                    >
                      {u.isActive ? <Ban className="w-3 h-3 mr-1" /> : <Check className="w-3 h-3 mr-1" />}
                      {u.isActive ? 'Ban' : 'Unban'}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}
