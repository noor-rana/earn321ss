'use client';

import { Shield, Zap, BarChart3, Gift, HeadphonesIcon, Globe } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';

const features = [
  {
    icon: Shield,
    title: 'Secure Platform',
    description: 'Military-grade encryption and multi-layer security to protect your investments.',
  },
  {
    icon: Zap,
    title: 'Instant Withdrawals',
    description: 'Withdraw your earnings instantly with no delays or hidden fees.',
  },
  {
    icon: BarChart3,
    title: 'Real-Time Analytics',
    description: 'Track your portfolio performance with detailed charts and reports.',
  },
  {
    icon: Gift,
    title: 'Referral Bonuses',
    description: 'Earn additional income by referring friends and family.',
  },
  {
    icon: HeadphonesIcon,
    title: '24/7 Support',
    description: 'Our dedicated support team is available around the clock.',
  },
  {
    icon: Globe,
    title: 'Global Access',
    description: 'Invest from anywhere in the world with our global platform.',
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Why Choose <span className="text-gradient">EarnPK</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            We provide the most secure and profitable investment platform with cutting-edge technology.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <GlassCard key={index} glow="purple" className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-2xl mb-4">
                  <Icon className="w-7 h-7 text-purple-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-500 text-sm">{feature.description}</p>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
