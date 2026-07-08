'use client';

import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

interface StatCardProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  trend?: 'up' | 'down';
  className?: string;
}

export default function StatCard({ label, value, icon, trend, className }: StatCardProps) {
  const [displayed, setDisplayed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDisplayed(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={cn(
        'glass-card rounded-2xl p-5 transition-all duration-500',
        displayed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
        className
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-gray-400 text-sm">{label}</span>
        <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400">
          {icon}
        </div>
      </div>
      <p className="text-2xl font-bold text-white">{value}</p>
      {trend && (
        <span className={cn(
          'text-xs mt-1 inline-block',
          trend === 'up' ? 'text-green-400' : 'text-red-400'
        )}>
          {trend === 'up' ? '↑' : '↓'} Last 24h
        </span>
      )}
    </div>
  );
}
