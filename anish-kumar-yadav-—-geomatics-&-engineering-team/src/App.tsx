import React, { useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { GeomaticsBackground } from './components/GeomaticsBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutVision } from './components/AboutVision';
import { Team } from './components/Team';
import { TeamModal } from './components/TeamModal';
import { Resources } from './components/Resources';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AdminLayout } from './components/admin/AdminLayout';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const MainAppContent: React.FC = () => {
  const { selectedTeamMember, setSelectedTeamMember, isAdminOpen, setIsAdminOpen, toast } = useApp();

  // Listen to /admin URL path or popstate
  useEffect(() => {
    if (window.location.pathname === '/admin') {
      setIsAdminOpen(true);
    }

    const handlePopState = () => {
      if (window.location.pathname === '/admin') {
        setIsAdminOpen(true);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [setIsAdminOpen]);

  return (
    <div className="min-h-screen text-slate-100 font-sans relative selection:bg-cyan-500 selection:text-slate-950">
      
      {/* Background Geomatics Graphics */}
      <GeomaticsBackground />

      {/* Navigation */}
      <Navbar />

      {/* Main Sections */}
      <main className="space-y-12">
        <Hero />
        <AboutVision />
        <Team />
        <Resources />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modal Profile View */}
      {selectedTeamMember && (
        <TeamModal
          member={selectedTeamMember}
          onClose={() => setSelectedTeamMember(null)}
        />
      )}

      {/* Admin Panel Overlay / Route */}
      {isAdminOpen && <AdminLayout />}

      {/* Global Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#0F172A] border border-cyan-500/40 text-xs font-semibold text-white shadow-2xl animate-in slide-in-from-bottom-5 duration-200">
          {toast.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
          {toast.type === 'error' && <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />}
          {toast.type === 'info' && <Info className="w-4 h-4 text-cyan-400 shrink-0" />}
          <span>{toast.message}</span>
        </div>
      )}

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
