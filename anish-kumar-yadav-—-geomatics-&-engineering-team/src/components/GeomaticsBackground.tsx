import React from 'react';
import { useApp } from '../context/AppContext';

export const GeomaticsBackground: React.FC = () => {
  const { settings } = useApp();
  const intensity = settings.animation_intensity;

  if (intensity === 'off') {
    return (
      <div className="fixed inset-0 pointer-events-none -z-10 bg-[#020617]">
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden select-none bg-[#020617] text-blue-500/10">
      {/* Radial Dot Grid Pattern from Professional Polish Theme */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10" />

      {/* Topographic Contour Lines SVG Pattern */}
      <svg className="absolute w-full h-full opacity-15" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="topoGrid" width="200" height="200" patternUnits="userSpaceOnUse">
            <path d="M 0 100 Q 50 20 100 100 T 200 100" fill="none" stroke="currentColor" strokeWidth="0.8" />
            <path d="M 0 40 Q 70 120 140 40 T 280 40" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3,3" />
            <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2,4" />
            <circle cx="100" cy="100" r="40" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <line x1="0" y1="100" x2="200" y2="100" stroke="currentColor" strokeWidth="0.4" strokeDasharray="4,4" />
            <line x1="100" y1="0" x2="100" y2="200" stroke="currentColor" strokeWidth="0.4" strokeDasharray="4,4" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#topoGrid)" />
      </svg>

      {/* Light Gradient Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-teal-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '10s' }} />
      <div className="absolute bottom-10 left-1/3 w-[600px] h-[600px] bg-sky-500/5 rounded-full blur-3xl" />

      {/* Coordinate HUD Tick Marks */}
      <div className="hidden lg:flex justify-between items-center fixed top-20 inset-x-8 text-[10px] font-mono tracking-widest text-blue-400/30">
        <span>GRID: N27°41'22.4" E84°26'10.8"</span>
        <span>ELEV: 208m MSL</span>
        <span>ZONE: UTM 45N</span>
      </div>

      <div className="hidden lg:flex justify-between items-center fixed bottom-4 inset-x-8 text-[10px] font-mono tracking-widest text-blue-400/30">
        <span>GEOMATICS & CADASTRA LAB</span>
        <span>SCALE: 1:500</span>
        <span>ANISH KUMAR YADAV & TEAM</span>
      </div>
    </div>
  );
};

