import React from 'react';
import { Compass, Map, Layers, Cpu, Award, Target, Lock, Eye, Calendar, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AboutVision: React.FC = () => {
  const { settings } = useApp();

  const skillCards = [
    {
      icon: <Compass className="w-5 h-5 text-blue-400" />,
      title: 'Land Surveying & Levelling',
      description: 'Expertise in differential levelling, traverse measurements, total station setups, and topographic data gathering.',
    },
    {
      icon: <Map className="w-5 h-5 text-teal-400" />,
      title: 'GIS & Digital Mapping',
      description: 'Processing coordinate systems, spatial queries, vector layer digitized maps, and satellite imagery analysis.',
    },
    {
      icon: <Layers className="w-5 h-5 text-sky-400" />,
      title: 'CAD & Technical Drafting',
      description: 'Drafting structural blueprints, contour line maps, road alignments, and cadastral survey boundaries in AutoCAD.',
    },
    {
      icon: <Cpu className="w-5 h-5 text-emerald-400" />,
      title: 'Sub-Engineering Core',
      description: 'Applying solid civil engineering fundamentals in structural estimation, concrete technology, and site management.',
    },
    {
      icon: <Target className="w-5 h-5 text-indigo-400" />,
      title: 'Geomatics Innovation',
      description: 'Leveraging UAV photogrammetry, modern GNSS/GPS positioning, and 3D terrain modeling for smart infrastructure.',
    },
  ];

  return (
    <div className="space-y-24 py-12">
      {/* About Section */}
      {settings.section_visibility.about !== false && (
        <section id="about" className="scroll-mt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider">
                <Compass className="w-3.5 h-3.5" />
                <span>About My Journey</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Engineering Skill & Practical Fieldwork
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                Building a strong technical foundation as a Sub-Engineer and preparing to excel as a Geomatics Engineer.
              </p>
            </div>

            {/* Main Content Grid */}
            <div className="grid md:grid-cols-12 gap-8 items-stretch">
              {/* Text Narrative */}
              <div className="md:col-span-7 bg-slate-900/50 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xl">
                <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-blue-400" />
                    <span>Sub-Engineer Learning & Spatial Passion</span>
                  </h3>
                  <p>
                    My engineering journey began with a deep fascination for how land parameters, topographic contours, and geographic spatial coordinates form the bedrock of all civil infrastructure. As a Sub-Engineer student, I combine theoretical engineering principles with hands-on field measurements.
                  </p>
                  <p>
                    From conducting precise levelling loops across challenging terrain in Nepal to processing digital survey data in AutoCAD and GIS, I focus on accuracy, consistency, and spatial clarity.
                  </p>
                </div>

                {/* Privacy Requirement: Date of Birth Display */}
                <div className="mt-6 pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs font-medium">
                  <div className="flex items-center gap-2 text-slate-400">
                    <Calendar className="w-4 h-4 text-blue-400" />
                    <span>Personal Profile Settings:</span>
                  </div>

                  {settings.owner_dob_public ? (
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono">
                      <Eye className="w-3.5 h-3.5" />
                      <span>DOB: 23 April 2006 (Public)</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 font-mono">
                      <Lock className="w-3.5 h-3.5 text-amber-400" />
                      <span>Date of Birth: Private (Admin Controlled)</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Quick Profile Cards */}
              <div className="md:col-span-5 grid gap-4">
                <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-blue-500/50 transition-colors border-l-2 border-l-blue-500">
                  <span className="text-xs font-mono text-blue-400 uppercase tracking-widest block mb-1">Status</span>
                  <p className="text-lg font-bold text-white">{settings.owner_title}</p>
                  <p className="text-xs text-slate-400 mt-1">Pursuing technical sub-engineering excellence in Nepal.</p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-teal-500/50 transition-colors border-l-2 border-l-teal-500">
                  <span className="text-xs font-mono text-teal-400 uppercase tracking-widest block mb-1">Career Target</span>
                  <p className="text-lg font-bold text-white">{settings.owner_future_title}</p>
                  <p className="text-xs text-slate-400 mt-1">Leading precision surveying & spatial data mapping projects.</p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-sky-500/50 transition-colors border-l-2 border-l-sky-500">
                  <span className="text-xs font-mono text-sky-400 uppercase tracking-widest block mb-1">Primary Base</span>
                  <p className="text-sm font-bold text-white">{settings.owner_address}</p>
                  <p className="text-xs text-slate-400 mt-1">Collaborating with engineering team members nationwide.</p>
                </div>
              </div>
            </div>

            {/* Skill Cards Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
              {skillCards.map((card, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-blue-500/50 transition-all duration-300 group shadow-lg"
                >
                  <div className="w-10 h-10 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                    {card.icon}
                  </div>
                  <h3 className="text-base font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Vision Section */}
      {settings.section_visibility.vision !== false && (
        <section id="vision" className="scroll-mt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-2xl bg-slate-900/50 border border-slate-800 border-l-4 border-l-blue-500 p-8 sm:p-12 overflow-hidden shadow-2xl">
              <div className="max-w-3xl relative z-10 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider">
                  <Target className="w-3.5 h-3.5" />
                  <span>My Engineering Vision</span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                  “Mapping Today, Engineering Tomorrow’s Digital Infrastructure”
                </h2>

                <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                  {settings.about_vision_text}
                </p>

                <div className="grid sm:grid-cols-3 gap-4 pt-4 border-t border-slate-800">
                  <div>
                    <span className="text-2xl font-bold text-blue-400 block">100%</span>
                    <span className="text-xs text-slate-400">Precision Field Accuracy</span>
                  </div>
                  <div>
                    <span className="text-2xl font-bold text-teal-400 block">6 Members</span>
                    <span className="text-xs text-slate-400">Collaborative Team</span>
                  </div>
                  <div>
                    <span className="text-2xl font-bold text-sky-400 block">Nepal Wide</span>
                    <span className="text-xs text-slate-400">Surveying Capability</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
