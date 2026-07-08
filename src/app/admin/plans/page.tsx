'use client';

import { useState, useEffect } from 'react';
import { PieChart, Plus, ToggleLeft, ToggleRight } from 'lucide-react';
import toast from 'react-hot-toast';
import GlassCard from '@/components/ui/GlassCard';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import { formatCurrency } from '@/lib/utils';

export default function AdminPlans() {
  const [plans, setPlans] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: '',
    minAmount: '',
    maxAmount: '',
    dailyProfit: '',
    duration: '',
    description: '',
  });

  useEffect(() => {
    fetch('/api/admin/plans')
      .then(r => r.json())
      .then(data => setPlans(data.plans || []));
  }, []);

  const togglePlan = async (planId: string) => {
    setActionLoading(planId);
    try {
      const res = await fetch('/api/admin/plans', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId, action: 'toggle' }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      toast.success('Plan updated');
      fetch('/api/admin/plans').then(r => r.json()).then(d => setPlans(d.plans || []));
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setActionLoading(null);
    }
  };

  const createPlan = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionLoading('create');
    try {
      const res = await fetch('/api/admin/plans', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          minAmount: parseFloat(form.minAmount),
          maxAmount: parseFloat(form.maxAmount),
          dailyProfit: parseFloat(form.dailyProfit),
          duration: parseInt(form.duration),
          description: form.description,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      toast.success('Plan created');
      setShowModal(false);
      setForm({ name: '', minAmount: '', maxAmount: '', dailyProfit: '', duration: '', description: '' });
      fetch('/api/admin/plans').then(r => r.json()).then(d => setPlans(d.plans || []));
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-purple-500/10 rounded-xl">
            <PieChart className="w-6 h-6 text-purple-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Investment Plans</h2>
            <p className="text-sm text-gray-500">Manage investment plans</p>
          </div>
        </div>
        <Button onClick={() => setShowModal(true)}>
          <Plus className="w-4 h-4 mr-1" /> Add Plan
        </Button>
      </div>

      <GlassCard>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-700/50">
                <th className="text-left p-3 text-gray-400 font-medium">Name</th>
                <th className="text-right p-3 text-gray-400 font-medium">Min Amount</th>
                <th className="text-right p-3 text-gray-400 font-medium">Daily Profit</th>
                <th className="text-right p-3 text-gray-400 font-medium">Duration</th>
                <th className="text-right p-3 text-gray-400 font-medium">Status</th>
                <th className="text-right p-3 text-gray-400 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {plans.map((plan) => (
                <tr key={plan.id} className="border-b border-gray-800/50 hover:bg-dark-700/30">
                  <td className="p-3">
                    <p className="text-white font-medium">{plan.name}</p>
                    {plan.description && <p className="text-gray-500 text-xs">{plan.description}</p>}
                  </td>
                  <td className="p-3 text-right text-white">{formatCurrency(plan.minAmount)}</td>
                  <td className="p-3 text-right text-green-400">{formatCurrency(plan.dailyProfit)}</td>
                  <td className="p-3 text-right text-white">{plan.duration}d</td>
                  <td className="p-3 text-right">
                    <Badge variant={plan.isActive ? 'success' : 'danger'}>
                      {plan.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </td>
                  <td className="p-3 text-right">
                    <Button
                      size="sm"
                      variant={plan.isActive ? 'ghost' : 'primary'}
                      onClick={() => togglePlan(plan.id)}
                      loading={actionLoading === plan.id}
                    >
                      {plan.isActive ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Create Investment Plan">
        <form onSubmit={createPlan} className="space-y-4">
          <Input label="Plan Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Min Amount ($)" type="number" value={form.minAmount} onChange={(e) => setForm({ ...form, minAmount: e.target.value })} required />
            <Input label="Max Amount ($)" type="number" value={form.maxAmount} onChange={(e) => setForm({ ...form, maxAmount: e.target.value })} required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Daily Profit ($)" type="number" value={form.dailyProfit} onChange={(e) => setForm({ ...form, dailyProfit: e.target.value })} required />
            <Input label="Duration (Days)" type="number" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} required />
          </div>
          <Input label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <Button type="submit" loading={actionLoading === 'create'} className="w-full">Create Plan</Button>
        </form>
      </Modal>
    </div>
  );
}
