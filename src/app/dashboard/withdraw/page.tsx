'use client';

import { useState, useEffect } from 'react';
import { ArrowUpRight, Wallet } from 'lucide-react';
import toast from 'react-hot-toast';
import GlassCard from '@/components/ui/GlassCard';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Badge from '@/components/ui/Badge';
import { formatCurrency, formatDate } from '@/lib/utils';

const networks = ['USDT-TRC20', 'USDT-BEP20', 'BNB'];

export default function WithdrawPage() {
  const [withdrawals, setWithdrawals] = useState<any[]>([]);
  const [walletAddress, setWalletAddress] = useState('');
  const [network, setNetwork] = useState('USDT-TRC20');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    fetch('/api/user')
      .then(r => r.json())
      .then(data => {
        if (data.user) setBalance(data.user.balance);
      });
    fetch('/api/withdraw')
      .then(r => r.json())
      .then(data => setWithdrawals(data.withdrawals || []));
  }, []);

  const handleWithdraw = async () => {
    const withdrawAmount = parseFloat(amount);
    if (!withdrawAmount || withdrawAmount < 1) {
      toast.error('Minimum withdrawal is $1');
      return;
    }
    if (withdrawAmount > balance) {
      toast.error('Insufficient balance');
      return;
    }
    if (!walletAddress) {
      toast.error('Please enter wallet address');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/withdraw', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ walletAddress, network, amount: withdrawAmount }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      toast.success('Withdrawal request submitted');
      setAmount('');
      setWalletAddress('');
      setBalance(prev => prev - withdrawAmount);
      fetch('/api/withdraw').then(r => r.json()).then(d => setWithdrawals(d.withdrawals || []));
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const quickAmounts = [5, 10, 25, 50, 100, balance > 500 ? 500 : balance];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">Withdraw Funds</h2>
          <p className="text-sm text-gray-500">Withdraw your earnings to your wallet</p>
        </div>
        <div className="p-3 bg-blue-500/10 rounded-xl">
          <ArrowUpRight className="w-6 h-6 text-blue-400" />
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <GlassCard>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Withdrawal Details</h3>
            <div className="flex items-center space-x-2 text-sm">
              <Wallet className="w-4 h-4 text-green-400" />
              <span className="text-gray-400">Balance: <span className="text-white font-semibold">{formatCurrency(balance)}</span></span>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1.5">Quick Amount</label>
              <div className="grid grid-cols-3 gap-2">
                {quickAmounts.filter(a => a <= balance).map((amt) => (
                  <button
                    key={amt}
                    onClick={() => setAmount(amt.toString())}
                    className="p-2 rounded-xl text-sm bg-dark-700/50 border border-gray-700/30 text-gray-400 hover:border-purple-500/30 transition-all"
                  >
                    ${amt}
                  </button>
                ))}
              </div>
            </div>

            <Input
              label="Amount (USD)"
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            <Input
              label="Wallet Address"
              type="text"
              placeholder="Enter your wallet address"
              value={walletAddress}
              onChange={(e) => setWalletAddress(e.target.value)}
            />

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1.5">Network</label>
              <div className="grid grid-cols-3 gap-2">
                {networks.map((net) => (
                  <button
                    key={net}
                    onClick={() => setNetwork(net)}
                    className={`p-3 rounded-xl text-sm transition-all ${
                      network === net
                        ? 'bg-purple-500/20 border border-purple-500/30 text-purple-400'
                        : 'bg-dark-700/50 border border-gray-700/30 text-gray-400 hover:border-purple-500/30'
                    }`}
                  >
                    {net}
                  </button>
                ))}
              </div>
            </div>

            <Button onClick={handleWithdraw} loading={loading} className="w-full">
              Request Withdrawal
            </Button>
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="text-lg font-semibold text-white mb-4">Withdrawal History</h3>
          {withdrawals.length === 0 ? (
            <p className="text-gray-500 text-center py-8 text-sm">No withdrawals yet</p>
          ) : (
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {withdrawals.map((w: any) => (
                <div key={w.id} className="flex items-center justify-between p-3 rounded-xl bg-dark-700/30">
                  <div>
                    <p className="text-sm font-medium text-white">{formatCurrency(w.amount)}</p>
                    <p className="text-xs text-gray-500">{w.network}</p>
                  </div>
                  <div className="text-right">
                    <Badge variant={w.status === 'approved' ? 'success' : w.status === 'rejected' ? 'danger' : 'warning'}>
                      {w.status}
                    </Badge>
                    <p className="text-xs text-gray-500 mt-1">{formatDate(w.createdAt)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </GlassCard>
      </div>
    </div>
  );
}
