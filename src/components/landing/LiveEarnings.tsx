'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, ArrowUpRight } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';

const transactions = [
  { user: 'John***', amount: '+$156.00', plan: 'VIP Plan', time: '2 min ago' },
  { user: 'Sarah***', amount: '+$78.00', plan: 'Gold Plan', time: '5 min ago' },
  { user: 'Mike***', amount: '+$45.00', plan: 'Silver Plan', time: '8 min ago' },
  { user: 'Emma***', amount: '+$195.00', plan: 'VIP Plan', time: '12 min ago' },
  { user: 'Alex***', amount: '+$39.00', plan: 'Basic Plan', time: '15 min ago' },
  { user: 'Lisa***', amount: '+$117.00', plan: 'Gold Plan', time: '20 min ago' },
];

export default function LiveEarnings() {
  const [visibleIndex, setVisibleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleIndex((prev) => (prev + 1) % transactions.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <div className="inline-flex items-center space-x-2 glass-card rounded-full px-4 py-1.5 text-sm mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-green-400 font-medium">Live</span>
              <span className="text-gray-400">Earnings Feed</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Live <span className="text-gradient">Earnings</span> in Real-Time
            </h2>
            <p className="text-gray-400 max-w-lg">
              Watch our investors earn in real-time. Every transaction is verified and recorded on our secure platform.
            </p>
          </div>

          <GlassCard>
            <div className="space-y-3">
              {transactions.map((tx, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-between p-3 rounded-xl transition-all duration-500 ${
                    index === visibleIndex
                      ? 'bg-purple-500/10 border border-purple-500/20'
                      : 'hover:bg-dark-700/50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-xl flex items-center justify-center">
                      <ArrowUpRight className="w-5 h-5 text-green-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{tx.user}</p>
                      <p className="text-xs text-gray-500">{tx.plan}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-green-400">{tx.amount}</p>
                    <p className="text-xs text-gray-500">{tx.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
