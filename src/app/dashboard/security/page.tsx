'use client';

import { Shield, Key, Smartphone, History } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import GlassCard from '@/components/ui/GlassCard';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

export default function SecurityPage() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    if (newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success('Password changed successfully');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-purple-500/10 rounded-xl">
          <Shield className="w-6 h-6 text-purple-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Security</h2>
          <p className="text-sm text-gray-500">Protect your account</p>
        </div>
      </div>

      <GlassCard>
        <h3 className="text-lg font-semibold text-white mb-6">Change Password</h3>
        <form onSubmit={handleChangePassword} className="space-y-5">
          <Input
            label="Current Password"
            type="password"
            placeholder="Enter current password"
            icon={<Key className="w-4 h-4" />}
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
          />
          <Input
            label="New Password"
            type="password"
            placeholder="Enter new password (min 6 characters)"
            icon={<Key className="w-4 h-4" />}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
          <Input
            label="Confirm New Password"
            type="password"
            placeholder="Confirm new password"
            icon={<Key className="w-4 h-4" />}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <Button type="submit" loading={loading}>
            Update Password
          </Button>
        </form>
      </GlassCard>

      <GlassCard>
        <h3 className="text-lg font-semibold text-white mb-4">Security Tips</h3>
        <div className="space-y-3">
          <div className="flex items-start space-x-3">
            <Shield className="w-5 h-5 text-green-400 mt-0.5" />
            <p className="text-sm text-gray-400">Use a strong, unique password for your account</p>
          </div>
          <div className="flex items-start space-x-3">
            <Smartphone className="w-5 h-5 text-green-400 mt-0.5" />
            <p className="text-sm text-gray-400">Never share your login credentials with anyone</p>
          </div>
          <div className="flex items-start space-x-3">
            <History className="w-5 h-5 text-green-400 mt-0.5" />
            <p className="text-sm text-gray-400">Regularly review your account activity</p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
