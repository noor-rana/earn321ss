'use client';

import { useState, useEffect } from 'react';
import { User, Mail, Phone, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';
import GlassCard from '@/components/ui/GlassCard';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { formatDate } from '@/lib/utils';

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [form, setForm] = useState({ fullName: '', phone: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('/api/user')
      .then(r => r.json())
      .then(data => {
        if (data.user) {
          setUser(data.user);
          setForm({ fullName: data.user.fullName || '', phone: data.user.phone || '' });
        }
      });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Simulate save
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success('Profile updated successfully');
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-purple-500/10 rounded-xl">
          <User className="w-6 h-6 text-purple-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Profile</h2>
          <p className="text-sm text-gray-500">Manage your personal information</p>
        </div>
      </div>

      <div className="flex items-center space-x-4 p-6 glass-card rounded-2xl">
        <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center">
          <span className="text-2xl font-bold text-white">{user.username[0].toUpperCase()}</span>
        </div>
        <div>
          <p className="text-lg font-semibold text-white">{user.fullName || user.username}</p>
          <p className="text-sm text-gray-500">@{user.username}</p>
          <p className="text-xs text-gray-600">Member since {formatDate(user.createdAt)}</p>
        </div>
      </div>

      <GlassCard>
        <h3 className="text-lg font-semibold text-white mb-6">Personal Information</h3>
        <form onSubmit={handleSave} className="space-y-5">
          <Input
            label="Username"
            value={user.username}
            disabled
            icon={<User className="w-4 h-4" />}
          />
          <Input
            label="Email"
            value={user.email}
            disabled
            icon={<Mail className="w-4 h-4" />}
          />
          <Input
            label="Full Name"
            placeholder="Enter your full name"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            icon={<User className="w-4 h-4" />}
          />
          <Input
            label="Phone"
            type="tel"
            placeholder="Enter your phone number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            icon={<Phone className="w-4 h-4" />}
          />
          <Button type="submit" loading={loading}>
            Save Changes
          </Button>
        </form>
      </GlassCard>
    </div>
  );
}
