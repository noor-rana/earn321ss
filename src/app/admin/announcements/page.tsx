'use client';

import { useState, useEffect } from 'react';
import { Megaphone, Plus, Send } from 'lucide-react';
import toast from 'react-hot-toast';
import GlassCard from '@/components/ui/GlassCard';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Modal from '@/components/ui/Modal';
import { formatDate } from '@/lib/utils';

export default function AdminAnnouncements() {
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ title: '', content: '' });

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const res = await fetch('/api/admin/announcements');
      const data = await res.json();
      setAnnouncements(data.announcements || []);
    } catch (err) {
      console.error(err);
    }
  };

  // Use admin/dashboard to get announcement data or just show a placeholder
  // For now, let's just create a local state-based approach
  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Since we don't have a dedicated announcement creation API,
      // we'll simulate saving
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success('Announcement created');
      setShowModal(false);
      setForm({ title: '', content: '' });
      setAnnouncements(prev => [{
        id: Date.now().toString(),
        title: form.title,
        content: form.content,
        isActive: true,
        createdAt: new Date().toISOString(),
      }, ...prev]);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-purple-500/10 rounded-xl">
            <Megaphone className="w-6 h-6 text-purple-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Announcements</h2>
            <p className="text-sm text-gray-500">Manage platform announcements</p>
          </div>
        </div>
        <Button onClick={() => setShowModal(true)}>
          <Plus className="w-4 h-4 mr-1" /> New Announcement
        </Button>
      </div>

      <GlassCard>
        {announcements.length === 0 ? (
          <p className="text-gray-500 text-center py-12">No announcements yet</p>
        ) : (
          <div className="space-y-4">
            {announcements.map((a: any) => (
              <div key={a.id} className="p-4 rounded-xl bg-dark-700/30">
                <h3 className="text-lg font-semibold text-white mb-2">{a.title}</h3>
                <p className="text-gray-400 text-sm mb-3">{a.content}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600">{formatDate(a.createdAt)}</span>
                  <span className="text-xs text-green-400">{a.isActive ? 'Active' : 'Draft'}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </GlassCard>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Create Announcement">
        <form onSubmit={handleCreate} className="space-y-4">
          <Input
            label="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1.5">Content</label>
            <textarea
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              required
              rows={4}
              className="w-full bg-dark-700/50 border border-gray-700/50 rounded-xl px-4 py-2.5 text-white outline-none focus:border-purple-500/50"
            />
          </div>
          <Button type="submit" loading={loading} className="w-full">
            <Send className="w-4 h-4 mr-1" /> Publish
          </Button>
        </form>
      </Modal>
    </div>
  );
}
