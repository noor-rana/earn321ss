'use client';

import { Check, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import GlassCard from '@/components/ui/GlassCard';
import Button from '@/components/ui/Button';
import { formatCurrency, calculateTotalReturn, calculateROI } from '@/lib/utils';

const plans = [
  { name: 'Starter', price: 10, daily: 3, duration: 65, color: 'from-gray-500 to-gray-600' },
  { name: 'Basic', price: 20, daily: 6, duration: 65, color: 'from-blue-500 to-blue-600' },
  { name: 'Silver', price: 30, daily: 9, duration: 65, color: 'from-purple-500 to-purple-600' },
  { name: 'Gold', price: 40, daily: 12, duration: 65, color: 'from-yellow-500 to-yellow-600' },
  { name: 'VIP', price: 50, daily: 15, duration: 65, color: 'from-green-400 to-green-600' },
];

export default function PlansSection() {
  return (
    <section id="plans" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Investment <span className="text-gradient">Plans</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Choose the perfect plan that suits your investment goals. All plans include guaranteed daily returns.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {plans.map((plan) => {
            const totalReturn = calculateTotalReturn(plan.price, plan.daily, plan.duration);
            const roi = calculateROI(plan.price, plan.daily, plan.duration);

            return (
              <GlassCard key={plan.name} glow="purple" className="text-center flex flex-col">
                <div className={`w-12 h-12 bg-gradient-to-br ${plan.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-3xl font-bold text-white mb-4">{formatCurrency(plan.price)}</p>

                <div className="space-y-3 mb-6 flex-1">
                  <div className="flex items-center justify-center space-x-2">
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-gray-400">{formatCurrency(plan.daily)} Daily Profit</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-gray-400">{plan.duration} Days Duration</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-gray-400">{formatCurrency(totalReturn)} Total Return</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-gray-400">{roi.toFixed(0)}% ROI</span>
                  </div>
                </div>

                <Link href="/register">
                  <Button className="w-full">Invest Now</Button>
                </Link>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
