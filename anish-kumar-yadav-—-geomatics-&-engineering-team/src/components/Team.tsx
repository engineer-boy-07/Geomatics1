import React from 'react';
import { Users, Phone, Facebook, MessageSquare, ExternalLink, ArrowRight, Briefcase } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TeamMember } from '../types';

export const Team: React.FC = () => {
  const { teamMembers, setSelectedTeamMember, settings } = useApp();

  const visibleMembers = teamMembers.filter((m) => m.is_visible !== false);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  };

  if (settings.section_visibility.team === false) return null;

  return (
    <section id="team" className="py-20 scroll-mt-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider">
            <Users className="w-3.5 h-3.5" />
            <span>Engineering Team</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Sub-Engineers & Engineering Specialists
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Collaborating across land measurement, civil engineering, business tech, and environmental science.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleMembers.map((member) => (
            <div
              key={member.id}
              className="bg-slate-900/40 border border-slate-800 hover:border-blue-500/50 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-slate-950/40 group"
            >
              <div className="space-y-4">
                {/* Header Profile Photo / Initials */}
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 shadow-md group-hover:border-blue-500/50 transition-colors">
                    {member.avatar_url ? (
                      <img
                        src={member.avatar_url}
                        alt={member.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full bg-slate-800 flex items-center justify-center text-sm font-bold text-blue-400">
                        {getInitials(member.name)}
                      </div>
                    )}
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-white group-hover:text-blue-300 transition-colors">
                      {member.name}
                    </h3>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-[11px] font-medium">
                      <Briefcase className="w-3 h-3" />
                      <span>{member.role}</span>
                    </div>
                  </div>
                </div>

                {/* Future Work Note if present */}
                {member.future_work && (
                  <p className="text-xs text-amber-300/90 font-medium bg-amber-500/10 border border-amber-500/20 p-2.5 rounded-lg">
                    Future: {member.future_work}
                  </p>
                )}

                {/* Contact Icons Row */}
                <div className="pt-2 flex items-center gap-2">
                  <a
                    href={`tel:${member.phone}`}
                    className="p-2 rounded-lg bg-slate-950 border border-slate-800 hover:border-emerald-500/50 hover:bg-emerald-500/10 text-emerald-400 transition-all"
                    title={`Call ${member.phone}`}
                  >
                    <Phone className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={member.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-slate-950 border border-slate-800 hover:border-emerald-500/50 hover:bg-emerald-500/10 text-emerald-400 transition-all"
                    title="WhatsApp"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={member.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-slate-950 border border-slate-800 hover:border-sky-500/50 hover:bg-sky-500/10 text-sky-400 transition-all"
                    title="Facebook"
                  >
                    <Facebook className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* View Profile Action */}
              <div className="pt-5 mt-5 border-t border-slate-800">
                <button
                  onClick={() => setSelectedTeamMember(member)}
                  className="w-full py-2 rounded-lg bg-slate-800 hover:bg-blue-600 hover:text-white text-slate-200 text-xs font-semibold flex items-center justify-center gap-2 transition-all duration-200"
                >
                  <span>View Full Profile</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
