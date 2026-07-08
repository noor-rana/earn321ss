'use client';

import { cn } from '@/lib/utils';

interface ProgressBarProps {
  value: number;
  max?: number;
  className?: string;
  barClassName?: string;
}

export default function ProgressBar({ value, max = 100, className, barClassName }: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100);

  return (
    <div className={cn('w-full bg-dark-700 rounded-full h-2 overflow-hidden', className)}>
      <div
        className={cn(
          'h-full rounded-full bg-gradient-to-r from-purple-500 to-green-400 transition-all duration-500',
          barClassName
        )}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}
