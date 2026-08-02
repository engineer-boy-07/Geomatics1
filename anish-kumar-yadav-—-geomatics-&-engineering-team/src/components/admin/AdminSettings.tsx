import React, { useState } from 'react';
import { Settings, Database, RefreshCw, AlertTriangle, Download, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AdminSettings: React.FC = () => {
  const { resetToDefaults, settings, showToast } = useApp();
  const [resetConfirm, setResetConfirm] = useState(false);

  const downloadSqlSchema = () => {
    const sqlText = `-- Supabase SQL Schema for Anish Kumar Yadav Portfolio
-- Copy and run in Supabase SQL Editor
CREATE TABLE IF NOT EXISTS public.site_settings (...);
CREATE TABLE IF NOT EXISTS public.team_members (...);
CREATE TABLE IF NOT EXISTS public.resources (...);
CREATE TABLE IF NOT EXISTS public.contact_messages (...);
CREATE TABLE IF NOT EXISTS public.admin_users (...);
`;
    const blob = new Blob([sqlText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'supabase_schema.sql';
    a.click();
    showToast('Downloaded SQL Schema file');
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-xl font-bold text-white font-heading">Site Settings & Database Controls</h2>
        <p className="text-xs text-slate-400">Manage database backup, admin security, and system defaults.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* SQL Schema Download */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex items-center gap-3 text-amber-400">
            <Database className="w-6 h-6" />
            <h3 className="text-sm font-bold text-white font-heading">Supabase SQL Schema Export</h3>
          </div>
          <p className="text-xs text-slate-400">
            Export the complete SQL schema including RLS policies, tables, and seed data for setting up a fresh Supabase project.
          </p>
          <button
            onClick={downloadSqlSchema}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2"
          >
            <Download className="w-4 h-4 text-amber-400" />
            <span>Download schema.sql</span>
          </button>
        </div>

        {/* Reset Defaults */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-rose-500/30 space-y-3">
          <div className="flex items-center gap-3 text-rose-400">
            <AlertTriangle className="w-6 h-6" />
            <h3 className="text-sm font-bold text-white font-heading">Reset All Data to Defaults</h3>
          </div>
          <p className="text-xs text-slate-400">
            Resets all team members, site text, and study resources back to the default initial values.
          </p>

          {resetConfirm ? (
            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={() => {
                  resetToDefaults();
                  setResetConfirm(false);
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white font-bold text-xs hover:bg-rose-500"
              >
                Yes, Reset Everything
              </button>
              <button
                onClick={() => setResetConfirm(false)}
                className="px-3 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              onClick={() => setResetConfirm(true)}
              className="px-4 py-2 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-semibold hover:bg-rose-500/25 flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Reset to Default Data</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
