import React, { useState, useEffect } from 'react';
import { MapPin, Compass, ArrowRight, Users, Mail, Phone, MessageSquare, ExternalLink, Layers, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Hero: React.FC = () => {
  const { settings } = useApp();
  const [subtitleIndex, setSubtitleIndex] = useState(0);

  const subtitles = [
    settings.owner_title,
    settings.owner_future_title,
    'Spatial Data & Surveying Team Lead',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setSubtitleIndex((prev) => (prev + 1) % subtitles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [subtitles.length]);

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Greeting Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold tracking-wider uppercase">
              <Compass className="w-3.5 h-3.5 text-blue-400 animate-spin" style={{ animationDuration: '15s' }} />
              <span>Hello, I'm</span>
            </div>

            {/* Owner Name */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-none">
              <span className="block">{settings.owner_name}</span>
            </h1>

            {/* Rotating Subtitle */}
            <div className="h-10 flex items-center">
              <span className="text-xl sm:text-2xl font-semibold bg-gradient-to-r from-blue-400 via-sky-300 to-teal-300 bg-clip-text text-transparent transition-all duration-500 transform">
                {subtitles[subtitleIndex]}
              </span>
            </div>

            {/* Intro text */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              {settings.hero_intro}
            </p>

            {/* Contact quick links badges */}
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-300 pt-1">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.owner_address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-blue-500/50 hover:text-blue-300 transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-blue-400" />
                <span>Bharatpur, Nepal</span>
              </a>

              <a
                href={`tel:${settings.owner_phone}`}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 hover:text-emerald-300 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <span>{settings.owner_phone}</span>
              </a>

              <a
                href={`mailto:${settings.owner_email}`}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-sky-500/50 hover:text-sky-300 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-sky-400" />
                <span>{settings.owner_email}</span>
              </a>
            </div>

            {/* Hero Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-3">
              <a
                href="#about"
                className="px-5 py-2.5 rounded-lg bg-blue-600 text-white font-semibold text-sm hover:bg-blue-500 shadow-lg shadow-blue-900/20 flex items-center gap-2 group transition-all duration-200"
              >
                <span>Explore My Journey</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#team"
                className="px-5 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 hover:bg-slate-700 hover:text-white text-sm font-semibold flex items-center gap-2 transition-all duration-200"
              >
                <Users className="w-4 h-4 text-blue-400" />
                <span>Meet the Team</span>
              </a>

              <a
                href="#contact"
                className="px-5 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 hover:bg-slate-700 hover:text-white text-sm font-semibold flex items-center gap-2 transition-all duration-200"
              >
                <Mail className="w-4 h-4 text-sky-400" />
                <span>Contact Me</span>
              </a>

              <a
                href={settings.owner_whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 text-sm font-semibold flex items-center gap-2 transition-all duration-200"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Me</span>
              </a>
            </div>
          </div>

          {/* Right Column: Geomatics Profile Badge */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm">
              {/* Main Profile Card Container */}
              <div className="relative bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-2xl backdrop-blur-md space-y-5">
                
                {/* Photo or Geomatics Placeholder */}
                <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-slate-950 border border-slate-800 flex items-center justify-center group">
                  {settings.owner_avatar_url ? (
                    <img
                      src={settings.owner_avatar_url}
                      alt={settings.owner_name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-slate-900/80 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
                      {/* Grid background in graphic */}
                      <div className="absolute inset-0 bg-grid-pattern opacity-10" />
                      
                      <div className="w-16 h-16 rounded-xl bg-blue-600/10 border border-blue-500/30 flex items-center justify-center mb-3 text-blue-400 shadow-inner">
                        <Compass className="w-8 h-8 animate-pulse" />
                      </div>

                      <span className="text-lg font-bold text-white tracking-wider uppercase">
                        ANISH KUMAR YADAV
                      </span>
                      <span className="text-[11px] font-mono text-blue-400 mt-1">
                        GEOMATICS & SUB-ENGINEER
                      </span>
                      
                      <div className="mt-3 px-3 py-1 rounded bg-slate-950 border border-slate-800 text-[10px] font-mono text-blue-300">
                        N 27° 41' | E 84° 26'
                      </div>
                    </div>
                  )}

                  {/* Corner Target Markers */}
                  <div className="absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t-2 border-l-2 border-blue-400" />
                  <div className="absolute top-2.5 right-2.5 w-2.5 h-2.5 border-t-2 border-r-2 border-blue-400" />
                  <div className="absolute bottom-2.5 left-2.5 w-2.5 h-2.5 border-b-2 border-l-2 border-blue-400" />
                  <div className="absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-b-2 border-r-2 border-blue-400" />
                </div>

                {/* Profile Stats / Attributes */}
                <div className="grid grid-cols-2 gap-3 text-left">
                  <div className="p-3 rounded-lg bg-slate-950/80 border border-slate-800 border-l-2 border-l-teal-500">
                    <span className="text-[10px] font-mono text-slate-400 uppercase block">Specialization</span>
                    <span className="text-xs font-semibold text-teal-300 mt-0.5 block">Surveying & GIS</span>
                  </div>

                  <div className="p-3 rounded-lg bg-slate-950/80 border border-slate-800 border-l-2 border-l-blue-500">
                    <span className="text-[10px] font-mono text-slate-400 uppercase block">Location</span>
                    <span className="text-xs font-semibold text-slate-200 mt-0.5 block">Bharatpur, Nepal</span>
                  </div>
                </div>

                {/* DOB Privacy Badge (Public or Admin view toggle) */}
                {settings.owner_dob_public && (
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between text-xs text-amber-300 font-medium">
                    <span>Date of Birth:</span>
                    <span className="font-mono font-bold">23 April 2006</span>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
