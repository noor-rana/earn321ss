'use client';

import { cn } from '@/lib/utils';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: 'green' | 'purple' | 'none';
  onClick?: () => void;
}

export default function GlassCard({ children, className, hover = true, glow = 'none', onClick }: GlassCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'glass-card rounded-2xl p-6 transition-all duration-300',
        hover && 'hover:-translate-y-1',
        glow === 'green' && 'glow-green',
        glow === 'purple' && 'glow-purple',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  );
}
