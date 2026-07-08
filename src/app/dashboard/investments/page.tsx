'use client';

import { useState, useEffect } from 'react';
import { PieChart, TrendingUp, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import GlassCard from '@/components/ui/GlassCard';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import ProgressBar from '@/components/ui/ProgressBar';
import { formatCurrency, formatDate, calculateTotalReturn, calculateROI } from '@/lib/utils';

interface Plan {
  id: string;
  name: string;
  minAmount: number;
  maxAmount: number;
  dailyProfit: number;
  duration: number;
  description: string | null;
  isActive: boolean;
}

interface Investment {
  id: string;
  planId: string;
  amount: number;
  dailyProfit: number;
  totalProfit: number;
  duration: number;
  remainingDays: number;
  status: string;
  startDate: string;
  endDate: string;
  plan: Plan;
}

export default function InvestmentsPage() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [investments, setInvestments] = useState<Investment[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('/api/plans').then(r => r.json()).then(d => setPlans(d.plans || []));
    fetch('/api/user/investments').then(r => r.json()).then(d => setInvestments(d.investments || []));
  }, []);

  const handleInvest = async (planId: string) => {
    setLoading(true);
    try {
      const res = await fetch('/api/user/investments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      toast.success('Investment created successfully!');
      fetch('/api/user/investments').then(r => r.json()).then(d => setInvestments(d.investments || []));
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const activeInvestments = investments.filter(i => i.status === 'active');
  const completedInvestments = investments.filter(i => i.status === 'completed');

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-purple-500/10 rounded-xl">
          <PieChart className="w-6 h-6 text-purple-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Investment Plans</h2>
          <p className="text-sm text-gray-500">Choose a plan and start earning daily</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {plans.map((plan) => {
          const totalReturn = calculateTotalReturn(plan.minAmount, plan.dailyProfit, plan.duration);
          const roi = calculateROI(plan.minAmount, plan.dailyProfit, plan.duration);

          return (
            <GlassCard key={plan.id} glow="purple" className="text-center flex flex-col">
              <h3 className="text-lg font-bold text-white mb-1">{plan.name}</h3>
              <p className="text-2xl font-bold text-white mb-3">{formatCurrency(plan.minAmount)}</p>
              {plan.description && <p className="text-xs text-gray-500 mb-3">{plan.description}</p>}

              <div className="space-y-2 mb-4 flex-1">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Daily Profit</span>
                  <span className="text-green-400 font-medium">{formatCurrency(plan.dailyProfit)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Duration</span>
                  <span className="text-white">{plan.duration} Days</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Total Return</span>
                  <span className="text-white font-medium">{formatCurrency(totalReturn)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">ROI</span>
                  <span className="text-green-400 font-medium">{roi.toFixed(0)}%</span>
                </div>
              </div>

              <Button
                onClick={() => handleInvest(plan.id)}
                loading={loading}
                className="w-full"
                size="sm"
              >
                Invest Now
              </Button>
            </GlassCard>
          );
        })}
      </div>

      {activeInvestments.length > 0 && (
        <GlassCard>
          <h3 className="text-lg font-semibold text-white mb-4">Active Investments</h3>
          <div className="space-y-4">
            {activeInvestments.map((inv) => {
              const progress = ((inv.duration - inv.remainingDays) / inv.duration) * 100;
              return (
                <div key={inv.id} className="p-4 rounded-xl bg-dark-700/30">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-semibold text-white">{inv.plan?.name || 'Investment'}</p>
                      <p className="text-sm text-gray-500">{formatCurrency(inv.amount)} invested</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-green-400">+{formatCurrency(inv.dailyProfit)}/day</p>
                      <p className="text-xs text-gray-500">{inv.remainingDays} days left</p>
                    </div>
                  </div>
                  <ProgressBar value={progress} />
                  <div className="flex justify-between mt-1">
                    <span className="text-xs text-gray-500">{progress.toFixed(0)}% complete</span>
                    <span className="text-xs text-gray-500">{formatDate(inv.endDate)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </GlassCard>
      )}

      {completedInvestments.length > 0 && (
        <GlassCard>
          <h3 className="text-lg font-semibold text-white mb-4">Completed Investments</h3>
          <div className="space-y-2">
            {completedInvestments.map((inv) => (
              <div key={inv.id} className="flex items-center justify-between p-3 rounded-xl bg-dark-700/30">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-500/10 rounded-lg flex items-center justify-center">
                    <Check className="w-4 h-4 text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{inv.plan?.name || 'Investment'}</p>
                    <p className="text-xs text-gray-500">{formatDate(inv.endDate)}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-green-400">+{formatCurrency(inv.totalProfit)}</p>
                  <p className="text-xs text-gray-500">{formatCurrency(inv.amount)}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      )}
    </div>
  );
}
