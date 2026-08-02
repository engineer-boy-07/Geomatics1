import React from 'react';
import { Compass, Phone, Mail, MapPin, Facebook, MessageSquare, Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { settings, setIsAdminOpen, isAdmin } = useApp();

  return (
    <footer className="bg-[#020617] border-t border-slate-800 pt-12 pb-8 text-slate-400 text-xs relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center justify-between">
          
          {/* Brand & Tagline */}
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold shadow-md shadow-blue-600/30">
                <Compass className="w-4 h-4" />
              </div>
              <span className="text-base font-bold text-white">
                {settings.owner_name}
              </span>
            </div>

            <p className="text-blue-400 text-xs max-w-md italic font-semibold">
              “Learning today, mapping tomorrow.”
            </p>

            <p className="text-[11px] text-slate-500 max-w-md">
              Geomatics & Sub-Engineering team providing land surveying, CAD drafting, and spatial data solutions in Nepal.
            </p>
          </div>

          {/* Social / Contact Quick Action Icons */}
          <div className="md:col-span-6 flex flex-wrap items-center md:justify-end gap-3">
            <a
              href={`tel:${settings.owner_phone}`}
              className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-emerald-500/40 hover:text-emerald-400 transition-colors"
              title="Call"
            >
              <Phone className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${settings.owner_email}`}
              className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-sky-500/40 hover:text-sky-400 transition-colors"
              title="Email"
            >
              <Mail className="w-4 h-4" />
            </a>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.owner_address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-blue-500/40 hover:text-blue-400 transition-colors"
              title="Google Maps Location"
            >
              <MapPin className="w-4 h-4" />
            </a>

            <a
              href={settings.owner_facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-sky-500/40 hover:text-sky-400 transition-colors"
              title="Facebook"
            >
              <Facebook className="w-4 h-4" />
            </a>

            <a
              href={settings.owner_whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-emerald-500/40 hover:text-emerald-400 transition-colors"
              title="WhatsApp"
            >
              <MessageSquare className="w-4 h-4" />
            </a>

            <button
              onClick={() => setIsAdminOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-amber-500/40 text-slate-300 hover:text-amber-300 transition-colors"
            >
              <Shield className="w-3.5 h-3.5 text-amber-400" />
              <span>{isAdmin ? 'Admin Panel' : 'Admin Login'}</span>
            </button>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
          <span>© 2026 Anish Kumar Yadav. All Rights Reserved.</span>
          <span className="font-mono text-[10px]">Netlify & Supabase Ready • Geomatics Engine v1.0</span>
        </div>

      </div>
    </footer>
  );
};
