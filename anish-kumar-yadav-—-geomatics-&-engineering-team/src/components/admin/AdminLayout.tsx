import React from 'react';
import {
  LayoutDashboard,
  UserCheck,
  Users,
  BookOpen,
  Image as ImageIcon,
  Palette,
  Mail,
  Settings,
  LogOut,
  ArrowLeft,
  Shield,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AdminDashboard } from './AdminDashboard';
import { AdminProfileEditor } from './AdminProfileEditor';
import { AdminTeamManager } from './AdminTeamManager';
import { AdminResourceManager } from './AdminResourceManager';
import { AdminMessages } from './AdminMessages';
import { AdminThemeManager } from './AdminThemeManager';
import { AdminFilesManager } from './AdminFilesManager';
import { AdminSettings } from './AdminSettings';
import { AdminLogin } from './AdminLogin';

export const AdminLayout: React.FC = () => {
  const { isAdmin, adminEmail, logoutAdmin, setIsAdminOpen, adminTab, setAdminTab, contactMessages } = useApp();

  if (!isAdmin) {
    return <AdminLogin />;
  }

  const unreadMessagesCount = contactMessages.filter((m) => !m.is_read).length;

  const adminNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'profile', label: 'Profile & Home Content', icon: <UserCheck className="w-4 h-4" /> },
    { id: 'team', label: 'Team Members', icon: <Users className="w-4 h-4" /> },
    { id: 'resources', label: 'Resources Library', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'files', label: 'Images & Files', icon: <ImageIcon className="w-4 h-4" /> },
    { id: 'theme', label: 'Theme & Fonts', icon: <Palette className="w-4 h-4" /> },
    {
      id: 'messages',
      label: 'Contact Messages',
      icon: <Mail className="w-4 h-4" />,
      badge: unreadMessagesCount > 0 ? unreadMessagesCount : undefined,
    },
    { id: 'settings', label: 'Site Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  const renderTabContent = () => {
    switch (adminTab) {
      case 'dashboard':
        return <AdminDashboard />;
      case 'profile':
        return <AdminProfileEditor />;
      case 'team':
        return <AdminTeamManager />;
      case 'resources':
        return <AdminResourceManager />;
      case 'files':
        return <AdminFilesManager />;
      case 'theme':
        return <AdminThemeManager />;
      case 'messages':
        return <AdminMessages />;
      case 'settings':
        return <AdminSettings />;
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#070D1E] text-slate-100 flex flex-col md:flex-row overflow-hidden animate-in fade-in duration-200">
      
      {/* Sidebar */}
      <aside className="w-full md:w-72 bg-[#0F172A] border-b md:border-b-0 md:border-r border-slate-800/80 flex flex-col justify-between shrink-0">
        <div className="p-5 space-y-6 overflow-y-auto max-h-[40vh] md:max-h-none">
          
          {/* Header Brand */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-600 p-[1px] shadow-md shadow-amber-500/20">
                <div className="w-full h-full bg-[#0F172A] rounded-[11px] flex items-center justify-center">
                  <Shield className="w-5 h-5 text-amber-400" />
                </div>
              </div>
              <div>
                <span className="text-sm font-bold text-white font-heading block">Admin Dashboard</span>
                <span className="text-[10px] font-mono text-amber-400 truncate max-w-[140px] block">
                  {adminEmail || 'anish02210156z@gmail.com'}
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsAdminOpen(false)}
              className="md:hidden p-2 rounded-xl bg-slate-800 text-slate-400"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="space-y-1">
            {adminNavItems.map((item) => {
              const active = adminTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setAdminTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    active
                      ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20 font-bold'
                      : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>

                  {item.badge && (
                    <span className="px-2 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-bold">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer Actions */}
        <div className="p-4 border-t border-slate-800/80 space-y-2 bg-[#0B132B]/50">
          <button
            onClick={() => setIsAdminOpen(false)}
            className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Public Site</span>
          </button>

          <button
            onClick={logoutAdmin}
            className="w-full py-2 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 hover:bg-rose-500/25 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-6 sm:p-10 bg-[#070D1E]">
        <div className="max-w-5xl mx-auto">
          {renderTabContent()}
        </div>
      </main>

    </div>
  );
};
