'use client';

import { useState, useEffect } from 'react';
import { Copy, Check, ArrowDownLeft, ExternalLink, Upload } from 'lucide-react';
import toast from 'react-hot-toast';
import GlassCard from '@/components/ui/GlassCard';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import { formatCurrency, formatDate } from '@/lib/utils';

const networks = [
  { id: 'USDT-TRC20', label: 'USDT (TRC20)', icon: 'T' },
  { id: 'USDT-BEP20', label: 'USDT (BEP20)', icon: 'B' },
  { id: 'BNB', label: 'BNB', icon: 'B' },
];

const fixedAmounts = [10, 20, 30, 40, 50, 100, 200, 500];

export default function DepositPage() {
  const [deposits, setDeposits] = useState<any[]>([]);
  const [walletAddresses, setWalletAddresses] = useState<Record<string, string>>({});
  const [selectedNetwork, setSelectedNetwork] = useState('USDT-TRC20');
  const [amount, setAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [createdDeposit, setCreatedDeposit] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch('/api/deposit')
      .then(r => r.json())
      .then(data => {
        setDeposits(data.deposits || []);
        setWalletAddresses(data.walletAddresses || {});
      });
  }, []);

  const handleCreateDeposit = async () => {
    const depositAmount = parseFloat(amount || customAmount);
    if (!depositAmount || depositAmount < 1) {
      toast.error('Please enter a valid amount');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/deposit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: depositAmount, network: selectedNetwork }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setCreatedDeposit(data.deposit);
      setShowConfirm(true);
      setAmount('');
      setCustomAmount('');
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success('Copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">Deposit Funds</h2>
          <p className="text-sm text-gray-500">Add funds to your investment account</p>
        </div>
        <div className="p-3 bg-green-500/10 rounded-xl">
          <ArrowDownLeft className="w-6 h-6 text-green-400" />
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <GlassCard>
          <h3 className="text-lg font-semibold text-white mb-4">1. Select Amount</h3>
          <div className="grid grid-cols-4 gap-2 mb-4">
            {fixedAmounts.map((amt) => (
              <button
                key={amt}
                onClick={() => { setAmount(amt.toString()); setCustomAmount(''); }}
                className={`p-3 rounded-xl text-sm font-medium transition-all ${
                  amount === amt.toString()
                    ? 'bg-purple-500/20 border border-purple-500/30 text-purple-400'
                    : 'bg-dark-700/50 border border-gray-700/30 text-gray-400 hover:border-purple-500/30'
                }`}
              >
                ${amt}
              </button>
            ))}
          </div>
          <Input
            label="Custom Amount"
            type="number"
            placeholder="Enter amount (min $1)"
            value={customAmount}
            onChange={(e) => { setCustomAmount(e.target.value); setAmount(''); }}
          />

          <h3 className="text-lg font-semibold text-white mb-4 mt-6">2. Select Network</h3>
          <div className="space-y-2">
            {networks.map((net) => (
              <button
                key={net.id}
                onClick={() => setSelectedNetwork(net.id)}
                className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${
                  selectedNetwork === net.id
                    ? 'bg-purple-500/20 border border-purple-500/30'
                    : 'bg-dark-700/50 border border-gray-700/30 hover:border-purple-500/30'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-xl flex items-center justify-center font-bold text-purple-400">
                    {net.icon}
                  </div>
                  <span className="text-sm text-white">{net.label}</span>
                </div>
                {selectedNetwork === net.id && <Check className="w-5 h-5 text-purple-400" />}
              </button>
            ))}
          </div>

          <Button onClick={handleCreateDeposit} loading={loading} className="w-full mt-6">
            Generate Deposit Address
          </Button>
        </GlassCard>

        <div className="space-y-4">
          <GlassCard>
            <h3 className="text-lg font-semibold text-white mb-4">Your Deposits</h3>
            {deposits.length === 0 ? (
              <p className="text-gray-500 text-center py-8 text-sm">No deposits yet</p>
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {deposits.map((dep: any) => (
                  <div key={dep.id} className="flex items-center justify-between p-3 rounded-xl bg-dark-700/30">
                    <div>
                      <p className="text-sm font-medium text-white">{formatCurrency(dep.amount)}</p>
                      <p className="text-xs text-gray-500">{dep.network}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant={dep.status === 'approved' ? 'success' : dep.status === 'rejected' ? 'danger' : 'warning'}>
                        {dep.status}
                      </Badge>
                      <p className="text-xs text-gray-500 mt-1">{formatDate(dep.createdAt)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </GlassCard>
        </div>
      </div>

      <Modal isOpen={showConfirm} onClose={() => setShowConfirm(false)} title="Complete Your Deposit">
        {createdDeposit && (
          <div className="space-y-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <ArrowDownLeft className="w-8 h-8 text-green-400" />
              </div>
              <p className="text-lg font-semibold text-white mb-1">Deposit Order Created</p>
              <p className="text-sm text-gray-500">Send the exact amount to the address below</p>
            </div>

            <div className="glass rounded-xl p-4 space-y-3">
              <div>
                <p className="text-xs text-gray-500 mb-1">Order ID</p>
                <p className="text-sm font-mono text-white">{createdDeposit.orderId}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Amount</p>
                <p className="text-lg font-bold text-white">{formatCurrency(createdDeposit.amount)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Network</p>
                <p className="text-sm text-white">{createdDeposit.network}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Wallet Address</p>
                <div className="flex items-center space-x-2">
                  <code className="flex-1 text-xs bg-dark-800 p-2 rounded-lg text-gray-300 break-all font-mono">
                    {createdDeposit.walletAddress}
                  </code>
                  <button
                    onClick={() => copyToClipboard(createdDeposit.walletAddress)}
                    className="p-2 bg-purple-500/10 rounded-lg text-purple-400 hover:bg-purple-500/20 transition-colors"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            <div className="text-sm text-gray-500 space-y-2">
              <p>After sending the payment, please wait for admin approval. Your balance will be updated automatically once confirmed.</p>
            </div>

            <Button onClick={() => setShowConfirm(false)} className="w-full">
              I&apos;ve Made the Payment
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
}
