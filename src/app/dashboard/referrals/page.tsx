'use client';

import { useState, useEffect } from 'react';
import { Gift, Copy, Check, Users, TrendingUp } from 'lucide-react';
import toast from 'react-hot-toast';
import GlassCard from '@/components/ui/GlassCard';
import Button from '@/components/ui/Button';
import { formatCurrency, formatDate } from '@/lib/utils';

interface ReferralStats {
  totalReferrals: number;
  activeReferrals: number;
  referralEarnings: number;
  referralCode: string;
}

interface Referral {
  id: string;
  username: string;
  email: string;
  createdAt: string;
  totalDeposited: number;
}

export default function ReferralsPage() {
  const [stats, setStats] = useState<ReferralStats | null>(null);
  const [referrals, setReferrals] = useState<Referral[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch('/api/user/referrals')
      .then(r => r.json())
      .then(data => {
        setStats(data.stats);
        setReferrals(data.referrals || []);
      });
  }, []);

  const referralLink = stats ? `${window.location.origin}/register?ref=${stats.referralCode}` : '';

  const copyLink = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    toast.success('Referral link copied!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-yellow-500/10 rounded-xl">
          <Gift className="w-6 h-6 text-yellow-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Referral Program</h2>
          <p className="text-sm text-gray-500">Earn bonuses by inviting friends</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <GlassCard className="text-center">
          <Users className="w-8 h-8 text-purple-400 mx-auto mb-3" />
          <p className="text-2xl font-bold text-white">{stats?.totalReferrals || 0}</p>
          <p className="text-sm text-gray-500">Total Referrals</p>
        </GlassCard>
        <GlassCard className="text-center">
          <TrendingUp className="w-8 h-8 text-green-400 mx-auto mb-3" />
          <p className="text-2xl font-bold text-white">{stats?.activeReferrals || 0}</p>
          <p className="text-sm text-gray-500">Active Referrals</p>
        </GlassCard>
        <GlassCard className="text-center">
          <Gift className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
          <p className="text-2xl font-bold text-white">{formatCurrency(stats?.referralEarnings || 0)}</p>
          <p className="text-sm text-gray-500">Referral Earnings</p>
        </GlassCard>
      </div>

      {stats && (
        <GlassCard>
          <h3 className="text-lg font-semibold text-white mb-4">Your Referral Link</h3>
          <div className="flex items-center space-x-2">
            <input
              type="text"
              readOnly
              value={referralLink}
              className="flex-1 bg-dark-700/50 border border-gray-700/50 rounded-xl px-4 py-2.5 text-white text-sm"
            />
            <button
              onClick={copyLink}
              className="flex items-center space-x-2 px-4 py-2.5 bg-purple-500/20 rounded-xl text-purple-400 hover:bg-purple-500/30 transition-all"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span className="text-sm">{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-3">Earn $2 for each friend who signs up using your link!</p>
        </GlassCard>
      )}

      <GlassCard>
        <h3 className="text-lg font-semibold text-white mb-4">Your Referrals</h3>
        {referrals.length === 0 ? (
          <p className="text-gray-500 text-center py-8 text-sm">No referrals yet. Share your link to start earning!</p>
        ) : (
          <div className="space-y-2">
            {referrals.map((ref) => (
              <div key={ref.id} className="flex items-center justify-between p-3 rounded-xl bg-dark-700/30">
                <div>
                  <p className="text-sm font-medium text-white">{ref.username}</p>
                  <p className="text-xs text-gray-500">{ref.email}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">{formatDate(ref.createdAt)}</p>
                  {ref.totalDeposited > 0 && (
                    <p className="text-xs text-green-400">{formatCurrency(ref.totalDeposited)} deposited</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </GlassCard>
    </div>
  );
}
