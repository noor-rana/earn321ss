'use client';

import { useCounter } from '@/hooks/useCounter';
import { Users, DollarSign, Wallet, TrendingUp } from 'lucide-react';

function StatItem({ icon, target, label, prefix = '', suffix = '' }: {
  icon: React.ReactNode;
  target: number;
  label: string;
  prefix?: string;
  suffix?: string;
}) {
  const { count, ref } = useCounter(target);

  return (
    <div ref={ref} className="text-center p-6">
      <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-500/10 rounded-xl text-purple-400 mb-4">
        {icon}
      </div>
      <p className="text-3xl sm:text-4xl font-bold text-white mb-1">
        {prefix}{count.toLocaleString()}{suffix}
      </p>
      <p className="text-gray-500 text-sm">{label}</p>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatItem icon={<Users className="w-6 h-6" />} target={10000} label="Active Investors" suffix="+" />
            <StatItem icon={<DollarSign className="w-6 h-6" />} target={5000000} label="Total Invested" prefix="$" suffix="+" />
            <StatItem icon={<Wallet className="w-6 h-6" />} target={2500000} label="Total Paid" prefix="$" suffix="+" />
            <StatItem icon={<TrendingUp className="w-6 h-6" />} target={98} label="Satisfaction Rate" suffix="%" />
          </div>
        </div>
      </div>
    </section>
  );
}
