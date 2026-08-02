import React, { useState } from 'react';
import { Image as ImageIcon, Upload, Copy, Check, FileText, FolderOpen } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { uploadFileToStorage } from '../../lib/supabase';

export const AdminFilesManager: React.FC = () => {
  const { showToast } = useApp();
  const [uploading, setUploading] = useState(false);
  const [recentUploads, setRecentUploads] = useState<Array<{ name: string; url: string; date: string }>>([
    {
      name: 'Surveying_Notes_Ch1-5.pdf',
      url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      date: '2026-07-28',
    },
  ]);

  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const url = await uploadFileToStorage(file, 'media');
        setRecentUploads((prev) => [
          { name: file.name, url, date: new Date().toISOString().split('T')[0] },
          ...prev,
        ]);
      }
      showToast('File(s) uploaded successfully');
    } catch (err: any) {
      showToast(err.message || 'Upload failed', 'error');
    } finally {
      setUploading(false);
    }
  };

  const copyToClipboard = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    showToast('File URL copied to clipboard');
    setTimeout(() => setCopiedUrl(null), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white font-heading">Supabase Media & Files Manager</h2>
          <p className="text-xs text-slate-400">Upload profile images, team photos, and study documents to the Supabase storage bucket (`portfolio-media`).</p>
        </div>

        <label className="px-4 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20 transition-all">
          <Upload className="w-4 h-4" />
          <span>{uploading ? 'Uploading...' : 'Upload New File'}</span>
          <input type="file" multiple onChange={handleFileUpload} className="hidden" />
        </label>
      </div>

      <div className="p-8 rounded-3xl bg-slate-900 border-2 border-dashed border-slate-800 text-center space-y-3">
        <FolderOpen className="w-10 h-10 text-amber-400 mx-auto" />
        <h3 className="text-sm font-bold text-white font-heading">Drag & Drop or Select Files</h3>
        <p className="text-xs text-slate-400 max-w-md mx-auto">
          Uploaded media will be stored in the public Supabase bucket <strong>portfolio-media</strong> and accessible across the team website.
        </p>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-bold text-white font-heading">Recently Uploaded Files</h3>

        <div className="space-y-2">
          {recentUploads.map((file, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3 overflow-hidden">
                <FileText className="w-5 h-5 text-amber-400 shrink-0" />
                <div className="truncate">
                  <span className="text-xs font-bold text-white font-heading block truncate">{file.name}</span>
                  <span className="text-[10px] font-mono text-slate-500">{file.date}</span>
                </div>
              </div>

              <button
                onClick={() => copyToClipboard(file.url)}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 shrink-0"
              >
                {copiedUrl === file.url ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-amber-400" />}
                <span>{copiedUrl === file.url ? 'Copied' : 'Copy URL'}</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
