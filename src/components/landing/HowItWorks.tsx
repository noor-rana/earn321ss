'use client';

import { UserPlus, Wallet, TrendingUp, DollarSign } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';

const steps = [
  {
    icon: UserPlus,
    title: 'Create Account',
    description: 'Sign up in minutes and verify your email to get started.',
    step: '01',
  },
  {
    icon: Wallet,
    title: 'Make Deposit',
    description: 'Fund your account using USDT, BNB, or other supported cryptocurrencies.',
    step: '02',
  },
  {
    icon: TrendingUp,
    title: 'Choose Plan',
    description: 'Select an investment plan that matches your financial goals.',
    step: '03',
  },
  {
    icon: DollarSign,
    title: 'Start Earning',
    description: 'Watch your profits grow with daily returns and automated payouts.',
    step: '04',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            How It <span className="text-gradient">Works</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Get started in four simple steps and begin your journey to financial freedom.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                <GlassCard className="text-center">
                  <div className="relative mb-4">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500/20 to-green-500/20 rounded-2xl">
                      <Icon className="w-8 h-8 text-purple-400" />
                    </div>
                    <span className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-purple-500 to-green-400 rounded-full flex items-center justify-center text-xs font-bold text-white">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-gray-500 text-sm">{step.description}</p>
                </GlassCard>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-purple-500 to-green-400" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
