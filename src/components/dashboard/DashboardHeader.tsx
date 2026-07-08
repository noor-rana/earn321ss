'use client';

import { Bell, Menu, Wallet } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

interface DashboardHeaderProps {
  username: string;
  balance: number;
  onMenuClick: () => void;
}

export default function DashboardHeader({ username, balance, onMenuClick }: DashboardHeaderProps) {
  return (
    <header className="glass border-b border-purple-500/10 px-4 sm:px-6 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button onClick={onMenuClick} className="lg:hidden text-gray-400 hover:text-white">
            <Menu className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-lg font-semibold text-white">Welcome back, {username}</h2>
            <p className="text-sm text-gray-500">Here&apos;s your financial overview</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="hidden sm:flex items-center space-x-2 glass-card rounded-xl px-4 py-2">
            <Wallet className="w-4 h-4 text-green-400" />
            <span className="text-sm font-medium text-white">{formatCurrency(balance)}</span>
          </div>
          <button className="relative text-gray-400 hover:text-white transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full" />
          </button>
        </div>
      </div>
    </header>
  );
}
