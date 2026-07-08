'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard, Wallet, ArrowUpRight, ArrowDownLeft,
  PieChart, Clock, Gift, User, Settings, Shield,
  LogOut, TrendingUp, Bell
} from 'lucide-react';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/deposit', label: 'Deposit', icon: ArrowDownLeft },
  { href: '/dashboard/withdraw', label: 'Withdraw', icon: ArrowUpRight },
  { href: '/dashboard/investments', label: 'Investments', icon: PieChart },
  { href: '/dashboard/history', label: 'History', icon: Clock },
  { href: '/dashboard/referrals', label: 'Referrals', icon: Gift },
  { href: '/dashboard/profile', label: 'Profile', icon: User },
  { href: '/dashboard/settings', label: 'Settings', icon: Settings },
  { href: '/dashboard/security', label: 'Security', icon: Shield },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onClose} />
      )}
      <aside
        className={cn(
          'fixed lg:sticky top-16 left-0 h-[calc(100vh-4rem)] w-64 glass border-r border-purple-500/10 z-40 transition-transform duration-300',
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        <div className="p-4 space-y-1 overflow-y-auto h-full">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  'flex items-center space-x-3 px-4 py-2.5 rounded-xl text-sm transition-all duration-200',
                  isActive
                    ? 'bg-gradient-to-r from-purple-500/20 to-blue-500/10 text-white border border-purple-500/20'
                    : 'text-gray-400 hover:text-white hover:bg-dark-700/50'
                )}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
          <hr className="border-gray-700/50 my-2" />
          <Link
            href="/"
            className="flex items-center space-x-3 px-4 py-2.5 rounded-xl text-sm text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
          >
            <LogOut className="w-4 h-4" />
            <span>Back to Site</span>
          </Link>
        </div>
      </aside>
    </>
  );
}
