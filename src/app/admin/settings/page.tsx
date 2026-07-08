'use client';

import { useState, useEffect } from 'react';
import { Settings as SettingsIcon, Save, Copy, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import GlassCard from '@/components/ui/GlassCard';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

const networkLabels: Record<string, string> = {
  'USDT-TRC20': 'USDT (TRC20)',
  'USDT-BEP20': 'USDT (BEP20)',
  'BNB': 'BNB / BSC (BEP20)',
};

export default function AdminSettings() {
  const [addresses, setAddresses] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState<Record<string, boolean>>({});

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/admin/settings');
      const data = await res.json();
      setAddresses(data.walletAddresses || {});
    } catch {
      toast.error('Failed to load settings');
    } finally {
      setLoading(false);
    }
  };

  const updateAddress = async (network: string) => {
    setSaving(prev => ({ ...prev, [network]: true }));
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ network, address: addresses[network] }),
      });
      if (!res.ok) throw new Error('Failed to update');
      toast.success(`${networkLabels[network] || network} address updated`);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSaving(prev => ({ ...prev, [network]: false }));
    }
  };

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(prev => ({ ...prev, [key]: true }));
    toast.success('Copied to clipboard');
    setTimeout(() => setCopied(prev => ({ ...prev, [key]: false })), 2000);
  };

  if (loading) {
    return (
      <div className="space-y-4 animate-pulse">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="glass-card rounded-2xl p-5 h-28" />
        ))}
      </div>
    );
  }

  const networks = Object.keys(networkLabels);
  const additionalNetworks = Object.keys(addresses).filter(k => !networkLabels[k]);

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-purple-500/10 rounded-xl">
          <SettingsIcon className="w-6 h-6 text-purple-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Wallet Settings</h2>
          <p className="text-sm text-gray-500">Manage deposit wallet addresses</p>
        </div>
      </div>

      <div className="space-y-4">
        {[...networks, ...additionalNetworks].map((network) => (
          <GlassCard key={network}>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">{networkLabels[network] || network}</h3>
                <span className="text-xs px-2 py-1 bg-dark-700/50 rounded-lg font-mono text-gray-400">{network}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Input
                  value={addresses[network] || ''}
                  onChange={(e) => setAddresses(prev => ({ ...prev, [network]: e.target.value }))}
                  placeholder="Enter wallet address"
                  className="font-mono text-xs"
                />
                <button
                  onClick={() => copyToClipboard(addresses[network] || '', network)}
                  className="p-2.5 bg-dark-700/50 rounded-xl text-gray-400 hover:text-white hover:bg-dark-700 transition-colors"
                  title="Copy address"
                >
                  {copied[network] ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <div className="flex justify-end">
                <Button
                  onClick={() => updateAddress(network)}
                  loading={saving[network]}
                  size="sm"
                >
                  <Save className="w-4 h-4 mr-1" /> Save
                </Button>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
