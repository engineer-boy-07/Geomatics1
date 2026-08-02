import React, { useState } from 'react';
import { User, Lock, Eye, Save, Upload, Trash2, CheckCircle2, Image as ImageIcon } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { uploadFileToStorage } from '../../lib/supabase';

export const AdminProfileEditor: React.FC = () => {
  const { settings, updateSettings, showToast } = useApp();

  const [formData, setFormData] = useState({
    owner_name: settings.owner_name,
    owner_title: settings.owner_title,
    owner_future_title: settings.owner_future_title,
    owner_dob: settings.owner_dob || '2006-04-23',
    owner_dob_public: settings.owner_dob_public,
    owner_phone: settings.owner_phone,
    owner_email: settings.owner_email,
    owner_address: settings.owner_address,
    owner_facebook: settings.owner_facebook,
    owner_whatsapp: settings.owner_whatsapp,
    owner_avatar_url: settings.owner_avatar_url || '',
    hero_intro: settings.hero_intro,
    about_vision_text: settings.about_vision_text,
  });

  const [uploading, setUploading] = useState(false);

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const url = await uploadFileToStorage(file, 'profile');
      setFormData((prev) => ({ ...prev, owner_avatar_url: url }));
      showToast('Profile image uploaded');
    } catch (err: any) {
      showToast(err.message || 'Image upload failed', 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateSettings(formData);
  };

  return (
    <form onSubmit={handleSave} className="space-y-8">
      
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white font-heading">Profile & Home Content Editor</h2>
          <p className="text-xs text-slate-400">Update main public text, titles, contact information, and privacy settings.</p>
        </div>

        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all"
        >
          <Save className="w-4 h-4" />
          <span>Save All Changes</span>
        </button>
      </div>

      {/* DOB Privacy Banner */}
      <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-sm font-bold text-white font-heading flex items-center gap-2">
              {formData.owner_dob_public ? <Eye className="w-4 h-4 text-emerald-400" /> : <Lock className="w-4 h-4 text-amber-400" />}
              <span>Date of Birth Visibility Privacy Control</span>
            </span>
            <p className="text-xs text-slate-400">
              {formData.owner_dob_public
                ? 'Date of birth is currently PUBLIC and displayed on the website.'
                : 'Date of birth is currently PRIVATE (hidden from the public website by default).'}
            </p>
          </div>

          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={formData.owner_dob_public}
              onChange={(e) => setFormData({ ...formData, owner_dob_public: e.target.checked })}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
          </label>
        </div>

        <div className="pt-2">
          <label className="text-xs font-semibold text-slate-300 block mb-1">Date of Birth</label>
          <input
            type="date"
            value={formData.owner_dob}
            onChange={(e) => setFormData({ ...formData, owner_dob: e.target.value })}
            className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-amber-500 max-w-xs"
          />
        </div>
      </div>

      {/* Main Profile Details Grid */}
      <div className="grid md:grid-cols-2 gap-6 bg-slate-900 border border-slate-800 p-6 rounded-3xl">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Owner Full Name</label>
          <input
            type="text"
            required
            value={formData.owner_name}
            onChange={(e) => setFormData({ ...formData, owner_name: e.target.value })}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Current Professional Title</label>
          <input
            type="text"
            required
            value={formData.owner_title}
            onChange={(e) => setFormData({ ...formData, owner_title: e.target.value })}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Future Career Title</label>
          <input
            type="text"
            required
            value={formData.owner_future_title}
            onChange={(e) => setFormData({ ...formData, owner_future_title: e.target.value })}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Contact Number</label>
          <input
            type="text"
            required
            value={formData.owner_phone}
            onChange={(e) => setFormData({ ...formData, owner_phone: e.target.value })}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Email Address</label>
          <input
            type="email"
            required
            value={formData.owner_email}
            onChange={(e) => setFormData({ ...formData, owner_email: e.target.value })}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Address / Location String</label>
          <input
            type="text"
            required
            value={formData.owner_address}
            onChange={(e) => setFormData({ ...formData, owner_address: e.target.value })}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Facebook Profile URL</label>
          <input
            type="url"
            value={formData.owner_facebook}
            onChange={(e) => setFormData({ ...formData, owner_facebook: e.target.value })}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">WhatsApp Link URL</label>
          <input
            type="url"
            value={formData.owner_whatsapp}
            onChange={(e) => setFormData({ ...formData, owner_whatsapp: e.target.value })}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      {/* Avatar Image Uploader */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
        <h3 className="text-sm font-bold text-white font-heading">Profile Photo & Geomatics Avatar</h3>
        
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="w-24 h-24 rounded-2xl bg-slate-950 border-2 border-slate-800 overflow-hidden flex items-center justify-center shrink-0">
            {formData.owner_avatar_url ? (
              <img src={formData.owner_avatar_url} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <ImageIcon className="w-8 h-8 text-slate-600" />
            )}
          </div>

          <div className="space-y-2 w-full">
            <input
              type="text"
              placeholder="Or paste image URL here..."
              value={formData.owner_avatar_url}
              onChange={(e) => setFormData({ ...formData, owner_avatar_url: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
            />

            <div className="flex items-center gap-3">
              <label className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer transition-colors flex items-center gap-2">
                <Upload className="w-3.5 h-3.5 text-amber-400" />
                <span>{uploading ? 'Uploading...' : 'Upload Photo File'}</span>
                <input type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
              </label>

              {formData.owner_avatar_url && (
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, owner_avatar_url: '' })}
                  className="px-3 py-2 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs hover:bg-rose-500/20"
                >
                  Remove Photo
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Narrative Text Area */}
      <div className="space-y-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Hero Section Introduction</label>
          <textarea
            rows={3}
            value={formData.hero_intro}
            onChange={(e) => setFormData({ ...formData, hero_intro: e.target.value })}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">About & Career Vision Statement</label>
          <textarea
            rows={4}
            value={formData.about_vision_text}
            onChange={(e) => setFormData({ ...formData, about_vision_text: e.target.value })}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full py-3.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm hover:bg-amber-400 shadow-xl shadow-amber-500/20 flex items-center justify-center gap-2 transition-all"
      >
        <Save className="w-4 h-4" />
        <span>Save All Profile Changes</span>
      </button>

    </form>
  );
};
