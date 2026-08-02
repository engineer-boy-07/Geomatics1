import React from 'react';
import { Users, BookOpen, Mail, Eye, Shield, FileText, Settings, Palette, Lock, Sparkles, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AdminDashboard: React.FC = () => {
  const { settings, teamMembers, resources, contactMessages, setAdminTab } = useApp();

  const unreadMessagesCount = contactMessages.filter((m) => !m.is_read).length;
  const publicResourcesCount = resources.filter((r) => r.visibility === 'public').length;
  const adminResourcesCount = resources.filter((r) => r.visibility === 'admin').length;

  const quickStats = [
    {
      title: 'Team Members',
      count: teamMembers.length,
      detail: `${teamMembers.filter((m) => m.is_visible).length} Visible on site`,
      icon: <Users className="w-5 h-5 text-cyan-400" />,
      tab: 'team',
    },
    {
      title: 'Resource Library',
      count: resources.length,
      detail: `${publicResourcesCount} Public / ${adminResourcesCount} Private`,
      icon: <BookOpen className="w-5 h-5 text-sky-400" />,
      tab: 'resources',
    },
    {
      title: 'Contact Messages',
      count: contactMessages.length,
      detail: `${unreadMessagesCount} Unread message(s)`,
      icon: <Mail className="w-5 h-5 text-amber-400" />,
      tab: 'messages',
    },
    {
      title: 'Date of Birth Status',
      count: settings.owner_dob_public ? 'Public' : 'Private',
      detail: settings.owner_dob_public ? 'Visible on public site' : 'Hidden from public site',
      icon: settings.owner_dob_public ? <Eye className="w-5 h-5 text-emerald-400" /> : <Lock className="w-5 h-5 text-amber-400" />,
      tab: 'profile',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-500/10 via-violet-500/10 to-cyan-500/10 border border-amber-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-white font-heading flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-amber-400" />
            <span>Welcome, Administrator</span>
          </h2>
          <p className="text-xs text-slate-300">
            Control center for <strong>{settings.owner_name}</strong> and team portfolio.
          </p>
        </div>

        <button
          onClick={() => setAdminTab('profile')}
          className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 transition-colors shrink-0"
        >
          Edit Profile Content
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickStats.map((stat, idx) => (
          <div
            key={idx}
            onClick={() => setAdminTab(stat.tab)}
            className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-amber-500/40 cursor-pointer transition-all duration-200 group"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono text-slate-400 uppercase">{stat.title}</span>
              <div className="p-2 rounded-xl bg-slate-800 border border-slate-700 group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
            </div>
            <div className="text-2xl font-bold text-white font-heading">{stat.count}</div>
            <div className="text-[11px] text-slate-400 mt-1">{stat.detail}</div>
          </div>
        ))}
      </div>

      {/* Action Shortcut Modules */}
      <div className="space-y-3">
        <h3 className="text-base font-bold text-white font-heading">Management Modules</h3>

        <div className="grid md:grid-cols-3 gap-4">
          <div
            onClick={() => setAdminTab('team')}
            className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 cursor-pointer transition-all flex items-center justify-between group"
          >
            <div className="space-y-1">
              <span className="text-sm font-bold text-white font-heading group-hover:text-cyan-300 transition-colors">
                Team Members
              </span>
              <p className="text-xs text-slate-400">Add, edit, reorder, or upload photos for team sub-engineers.</p>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all shrink-0 ml-2" />
          </div>

          <div
            onClick={() => setAdminTab('resources')}
            className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-sky-500/40 cursor-pointer transition-all flex items-center justify-between group"
          >
            <div className="space-y-1">
              <span className="text-sm font-bold text-white font-heading group-hover:text-sky-300 transition-colors">
                Resource Library
              </span>
              <p className="text-xs text-slate-400">Manage study notes, PDFs, books, and public/admin visibility.</p>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-sky-400 group-hover:translate-x-1 transition-all shrink-0 ml-2" />
          </div>

          <div
            onClick={() => setAdminTab('messages')}
            className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 cursor-pointer transition-all flex items-center justify-between group"
          >
            <div className="space-y-1 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-white font-heading group-hover:text-amber-300 transition-colors">
                  Contact Inquiries
                </span>
                {unreadMessagesCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-mono">
                    {unreadMessagesCount} New
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400">Read and respond to private website contact submissions.</p>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-amber-400 group-hover:translate-x-1 transition-all shrink-0 ml-2" />
          </div>
        </div>
      </div>

      {/* Recent Contact Messages Table Preview */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white font-heading">Recent Contact Submissions</h3>
          <button
            onClick={() => setAdminTab('messages')}
            className="text-xs text-amber-400 hover:underline font-semibold"
          >
            View All Messages ({contactMessages.length})
          </button>
        </div>

        {contactMessages.length === 0 ? (
          <p className="text-xs text-slate-500 py-4 text-center">No contact messages received yet.</p>
        ) : (
          <div className="space-y-2">
            {contactMessages.slice(0, 3).map((msg) => (
              <div
                key={msg.id}
                onClick={() => setAdminTab('messages')}
                className={`p-3.5 rounded-xl border text-xs cursor-pointer transition-colors flex items-center justify-between ${
                  !msg.is_read
                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                    : 'bg-slate-950/60 border-slate-800 text-slate-300'
                }`}
              >
                <div>
                  <span className="font-bold text-white block">{msg.name} ({msg.email})</span>
                  <span className="text-slate-400 line-clamp-1">{msg.subject}: {msg.message}</span>
                </div>
                <span className="text-[10px] font-mono text-slate-500 shrink-0 ml-3">
                  {new Date(msg.created_at).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
