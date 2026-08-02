import React from 'react';
import { X, Phone, Facebook, MessageSquare, Briefcase, UserCheck, ExternalLink } from 'lucide-react';
import { TeamMember } from '../types';

interface TeamModalProps {
  member: TeamMember | null;
  onClose: () => void;
}

export const TeamModal: React.FC<TeamModalProps> = ({ member, onClose }) => {
  if (!member) return null;

  // Generate initials for avatar placeholder
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6 overflow-hidden">
        
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2 text-blue-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <UserCheck className="w-4 h-4" />
            <span>Team Member Profile</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Member Header */}
        <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
          <div className="w-20 h-20 rounded-full overflow-hidden bg-slate-800 border-2 border-slate-700 flex items-center justify-center shadow-lg shrink-0">
            {member.avatar_url ? (
              <img src={member.avatar_url} alt={member.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-slate-800 flex items-center justify-center text-xl font-bold text-blue-400">
                {getInitials(member.name)}
              </div>
            )}
          </div>

          <div className="space-y-1">
            <h3 className="text-xl font-bold text-white">{member.name}</h3>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold">
              <Briefcase className="w-3.5 h-3.5" />
              <span>{member.role}</span>
            </div>
            {member.future_work && (
              <p className="text-xs text-amber-300/90 font-medium pt-1">
                Future Endeavor: {member.future_work}
              </p>
            )}
          </div>
        </div>

        {/* Bio */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 leading-relaxed">
          <p>{member.bio || 'Active team member contributing to technical engineering calculations, surveying fieldwork, and spatial data collection.'}</p>
        </div>

        {/* Direct Actions & Contact Info */}
        <div className="space-y-3 pt-2">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">Direct Communications</span>

          <div className="grid gap-2.5">
            <a
              href={`tel:${member.phone}`}
              className="flex items-center justify-between px-4 py-2.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-emerald-500/50 hover:bg-emerald-500/10 text-emerald-300 font-medium text-xs transition-all group"
            >
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>Call Phone: {member.phone}</span>
              </div>
              <ExternalLink className="w-4 h-4 opacity-50 group-hover:opacity-100" />
            </a>

            <a
              href={member.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-4 py-2.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-emerald-500/50 hover:bg-emerald-500/10 text-emerald-300 font-medium text-xs transition-all group"
            >
              <div className="flex items-center gap-3">
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Chat</span>
              </div>
              <ExternalLink className="w-4 h-4 opacity-50 group-hover:opacity-100" />
            </a>

            <a
              href={member.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-4 py-2.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-sky-500/50 hover:bg-sky-500/10 text-sky-300 font-medium text-xs transition-all group"
            >
              <div className="flex items-center gap-3">
                <Facebook className="w-4 h-4 text-sky-400" />
                <span>Facebook Profile</span>
              </div>
              <ExternalLink className="w-4 h-4 opacity-50 group-hover:opacity-100" />
            </a>
          </div>
        </div>

        {/* Close */}
        <button
          onClick={onClose}
          className="w-full py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs transition-colors"
        >
          Close Profile
        </button>
      </div>
    </div>
  );
};
