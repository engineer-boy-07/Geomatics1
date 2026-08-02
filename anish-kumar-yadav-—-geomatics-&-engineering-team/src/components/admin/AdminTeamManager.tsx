import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Eye, EyeOff, Upload, Save, X, ArrowUp, ArrowDown, Users, AlertTriangle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { TeamMember } from '../../types';
import { uploadFileToStorage } from '../../lib/supabase';

export const AdminTeamManager: React.FC = () => {
  const { teamMembers, addTeamMember, updateTeamMember, deleteTeamMember, showToast } = useApp();

  const [editingMember, setEditingMember] = useState<Partial<TeamMember> | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleOpenAdd = () => {
    setEditingMember({
      name: '',
      role: 'Sub. Engineer',
      future_work: '',
      phone: '+977 ',
      facebook: 'https://www.facebook.com/share/',
      whatsapp: 'https://wa.me/977',
      avatar_url: '',
      bio: '',
      order_index: teamMembers.length + 1,
      is_visible: true,
    });
  };

  const handleSaveMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMember?.name || !editingMember?.role || !editingMember?.phone) {
      showToast('Please fill in Name, Role, and Phone', 'error');
      return;
    }

    if (editingMember.id) {
      await updateTeamMember(editingMember.id, editingMember);
    } else {
      await addTeamMember(editingMember as Omit<TeamMember, 'id'>);
    }

    setEditingMember(null);
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingMember) return;

    setUploading(true);
    try {
      const url = await uploadFileToStorage(file, 'team');
      setEditingMember({ ...editingMember, avatar_url: url });
      showToast('Photo uploaded');
    } catch (err: any) {
      showToast(err.message || 'Photo upload failed', 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteConfirm = async (id: string) => {
    await deleteTeamMember(id);
    setDeleteConfirmId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white font-heading">Team Members Manager</h2>
          <p className="text-xs text-slate-400">Add, edit, reorder, or control visibility of team members.</p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Team Member</span>
        </button>
      </div>

      {/* Editing / Adding Modal Form */}
      {editingMember && (
        <div className="p-6 rounded-3xl bg-slate-900 border border-amber-500/40 space-y-4 shadow-2xl animate-in fade-in">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-amber-300 font-heading">
              {editingMember.id ? 'Edit Team Member' : 'Add Team Member'}
            </h3>
            <button
              onClick={() => setEditingMember(null)}
              className="p-1 rounded-lg text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSaveMember} className="grid md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Full Name *</label>
              <input
                type="text"
                required
                value={editingMember.name || ''}
                onChange={(e) => setEditingMember({ ...editingMember, name: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Role / Designation *</label>
              <input
                type="text"
                required
                value={editingMember.role || ''}
                onChange={(e) => setEditingMember({ ...editingMember, role: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Future Work / Business Role</label>
              <input
                type="text"
                placeholder="e.g. Businessman / Mobile Shop Owner"
                value={editingMember.future_work || ''}
                onChange={(e) => setEditingMember({ ...editingMember, future_work: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Phone Contact Number *</label>
              <input
                type="text"
                required
                value={editingMember.phone || ''}
                onChange={(e) => setEditingMember({ ...editingMember, phone: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Facebook URL</label>
              <input
                type="url"
                value={editingMember.facebook || ''}
                onChange={(e) => setEditingMember({ ...editingMember, facebook: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">WhatsApp Link</label>
              <input
                type="url"
                value={editingMember.whatsapp || ''}
                onChange={(e) => setEditingMember({ ...editingMember, whatsapp: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="md:col-span-2 space-y-1">
              <label className="text-xs font-semibold text-slate-300">Photo File / Image URL</label>
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Paste URL..."
                  value={editingMember.avatar_url || ''}
                  onChange={(e) => setEditingMember({ ...editingMember, avatar_url: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
                <label className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 cursor-pointer shrink-0 flex items-center gap-1.5">
                  <Upload className="w-3.5 h-3.5 text-amber-400" />
                  <span>{uploading ? '...' : 'Upload'}</span>
                  <input type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
                </label>
              </div>
            </div>

            <div className="md:col-span-2 space-y-1">
              <label className="text-xs font-semibold text-slate-300">Short Bio</label>
              <textarea
                rows={2}
                value={editingMember.bio || ''}
                onChange={(e) => setEditingMember({ ...editingMember, bio: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="md:col-span-2 flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditingMember(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400"
              >
                Save Member
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Team Members List Table */}
      <div className="space-y-3">
        {teamMembers.map((member, idx) => (
          <div
            key={member.id}
            className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <span className="text-xs font-mono text-slate-500 font-bold w-6">#{idx + 1}</span>
              <div className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 overflow-hidden shrink-0 flex items-center justify-center font-bold text-white">
                {member.avatar_url ? (
                  <img src={member.avatar_url} alt={member.name} className="w-full h-full object-cover" />
                ) : (
                  member.name.substring(0, 2).toUpperCase()
                )}
              </div>
              <div>
                <h4 className="text-sm font-bold text-white font-heading">{member.name}</h4>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mt-0.5">
                  <span className="text-cyan-300 font-semibold">{member.role}</span>
                  <span>•</span>
                  <span>{member.phone}</span>
                  {member.future_work && (
                    <span className="text-amber-300 text-[10px]">({member.future_work})</span>
                  )}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 self-end sm:self-auto">
              <button
                onClick={() => updateTeamMember(member.id, { is_visible: !member.is_visible })}
                className={`p-2 rounded-xl border text-xs flex items-center gap-1 ${
                  member.is_visible !== false
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                    : 'bg-slate-800 border-slate-700 text-slate-500'
                }`}
                title={member.is_visible !== false ? 'Visible on public site' : 'Hidden from site'}
              >
                {member.is_visible !== false ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              </button>

              <button
                onClick={() => setEditingMember(member)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200"
                title="Edit member"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>

              {deleteConfirmId === member.id ? (
                <div className="flex items-center gap-1 bg-rose-500/20 border border-rose-500/40 p-1 rounded-xl">
                  <span className="text-[10px] text-rose-300 px-1 font-bold">Confirm?</span>
                  <button
                    onClick={() => handleDeleteConfirm(member.id)}
                    className="p-1 rounded bg-rose-600 text-white text-[10px] font-bold"
                  >
                    Yes
                  </button>
                  <button
                    onClick={() => setDeleteConfirmId(null)}
                    className="p-1 rounded bg-slate-800 text-slate-300 text-[10px]"
                  >
                    No
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setDeleteConfirmId(member.id)}
                  className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30"
                  title="Delete member"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
