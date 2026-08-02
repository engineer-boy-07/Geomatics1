import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Lock, Eye, Upload, BookOpen, X, FileText } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Resource, ResourceCategory, ResourceVisibility } from '../../types';
import { uploadFileToStorage } from '../../lib/supabase';

export const AdminResourceManager: React.FC = () => {
  const { resources, addResource, updateResource, deleteResource, showToast } = useApp();

  const [editingRes, setEditingRes] = useState<Partial<Resource> | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleOpenAdd = () => {
    setEditingRes({
      title: '',
      description: '',
      category: 'Notes',
      file_url: '',
      file_name: '',
      file_type: 'pdf',
      file_size: '2.0 MB',
      visibility: 'public',
    });
  };

  const handleSaveResource = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRes?.title || !editingRes?.description) {
      showToast('Title and Description are required', 'error');
      return;
    }

    if (editingRes.id) {
      await updateResource(editingRes.id, editingRes);
    } else {
      await addResource(editingRes as Omit<Resource, 'id' | 'created_at'>);
    }

    setEditingRes(null);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingRes) return;

    setUploading(true);
    try {
      const url = await uploadFileToStorage(file, 'resources');
      const sizeMB = (file.size / (1024 * 1024)).toFixed(1) + ' MB';
      const ext = file.name.split('.').pop() || 'pdf';

      setEditingRes({
        ...editingRes,
        file_url: url,
        file_name: file.name,
        file_type: ext,
        file_size: sizeMB,
      });
      showToast('Document uploaded successfully');
    } catch (err: any) {
      showToast(err.message || 'File upload failed', 'error');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white font-heading">Resource Library Manager</h2>
          <p className="text-xs text-slate-400">Add, edit, upload, or set Public vs Admin-only visibility for notes & PDFs.</p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add Study Resource</span>
        </button>
      </div>

      {/* Editing Modal */}
      {editingRes && (
        <div className="p-6 rounded-3xl bg-slate-900 border border-amber-500/40 space-y-4 shadow-2xl animate-in fade-in">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-amber-300 font-heading">
              {editingRes.id ? 'Edit Study Resource' : 'Add New Resource'}
            </h3>
            <button onClick={() => setEditingRes(null)} className="p-1 rounded-lg text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSaveResource} className="grid md:grid-cols-2 gap-4">
            <div className="md:col-span-2 space-y-1">
              <label className="text-xs font-semibold text-slate-300">Resource Title *</label>
              <input
                type="text"
                required
                value={editingRes.title || ''}
                onChange={(e) => setEditingRes({ ...editingRes, title: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Category *</label>
              <select
                value={editingRes.category || 'Notes'}
                onChange={(e) => setEditingRes({ ...editingRes, category: e.target.value as ResourceCategory })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              >
                <option value="Notes">Notes</option>
                <option value="PDFs">PDFs</option>
                <option value="Books">Books</option>
                <option value="Articles">Articles</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Visibility Control *</label>
              <select
                value={editingRes.visibility || 'public'}
                onChange={(e) => setEditingRes({ ...editingRes, visibility: e.target.value as ResourceVisibility })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              >
                <option value="public">Public (Viewable by everyone)</option>
                <option value="admin">Admin Only (Hidden from public site)</option>
              </select>
            </div>

            <div className="md:col-span-2 space-y-1">
              <label className="text-xs font-semibold text-slate-300">Description *</label>
              <textarea
                rows={2}
                required
                value={editingRes.description || ''}
                onChange={(e) => setEditingRes({ ...editingRes, description: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="md:col-span-2 space-y-1">
              <label className="text-xs font-semibold text-slate-300">File Attachment (PDF / Document)</label>
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Paste URL..."
                  value={editingRes.file_url || ''}
                  onChange={(e) => setEditingRes({ ...editingRes, file_url: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
                <label className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 cursor-pointer shrink-0 flex items-center gap-1.5">
                  <Upload className="w-3.5 h-3.5 text-amber-400" />
                  <span>{uploading ? '...' : 'Upload PDF'}</span>
                  <input type="file" accept=".pdf,.doc,.docx,.zip" onChange={handleFileUpload} className="hidden" />
                </label>
              </div>
            </div>

            <div className="md:col-span-2 flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditingRes(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400"
              >
                Save Resource
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Resource List */}
      <div className="space-y-3">
        {resources.map((res) => (
          <div
            key={res.id}
            className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 text-[10px] font-mono font-bold">
                  {res.category}
                </span>
                {res.visibility === 'admin' ? (
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-mono flex items-center gap-1">
                    <Lock className="w-3 h-3" /> Private Admin Only
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 text-[10px] font-mono flex items-center gap-1">
                    <Eye className="w-3 h-3" /> Public
                  </span>
                )}
              </div>
              <h4 className="text-sm font-bold text-white font-heading">{res.title}</h4>
              <p className="text-xs text-slate-400 line-clamp-1">{res.description}</p>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto">
              <button
                onClick={() => setEditingRes(res)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200"
                title="Edit resource"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>

              {deleteConfirmId === res.id ? (
                <div className="flex items-center gap-1 bg-rose-500/20 border border-rose-500/40 p-1 rounded-xl">
                  <span className="text-[10px] text-rose-300 px-1 font-bold">Delete?</span>
                  <button
                    onClick={() => {
                      deleteResource(res.id);
                      setDeleteConfirmId(null);
                    }}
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
                  onClick={() => setDeleteConfirmId(res.id)}
                  className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30"
                  title="Delete resource"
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
