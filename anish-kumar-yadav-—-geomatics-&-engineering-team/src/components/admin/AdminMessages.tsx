import React, { useState } from 'react';
import { Mail, Check, Trash2, MailOpen, AlertCircle, Reply } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AdminMessages: React.FC = () => {
  const { contactMessages, markMessageRead, deleteContactMessage } = useApp();
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const filteredMessages = contactMessages.filter((msg) => {
    if (filter === 'unread') return !msg.is_read;
    if (filter === 'read') return msg.is_read;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white font-heading">Private Contact Inquiries</h2>
          <p className="text-xs text-slate-400">View and manage messages submitted from the public contact form.</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
              filter === 'all' ? 'bg-amber-500 text-slate-950' : 'bg-slate-900 border border-slate-800 text-slate-300'
            }`}
          >
            All ({contactMessages.length})
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
              filter === 'unread' ? 'bg-amber-500 text-slate-950' : 'bg-slate-900 border border-slate-800 text-slate-300'
            }`}
          >
            Unread ({contactMessages.filter((m) => !m.is_read).length})
          </button>
          <button
            onClick={() => setFilter('read')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
              filter === 'read' ? 'bg-amber-500 text-slate-950' : 'bg-slate-900 border border-slate-800 text-slate-300'
            }`}
          >
            Read ({contactMessages.filter((m) => m.is_read).length})
          </button>
        </div>
      </div>

      {filteredMessages.length === 0 ? (
        <div className="text-center py-12 bg-slate-900/60 border border-slate-800 rounded-3xl">
          <Mail className="w-10 h-10 text-slate-600 mx-auto mb-2" />
          <p className="text-slate-300 font-semibold text-sm">No messages found</p>
          <p className="text-xs text-slate-500">Submissions from visitors will appear here confidentially.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredMessages.map((msg) => (
            <div
              key={msg.id}
              className={`p-5 rounded-2xl border transition-all space-y-3 ${
                !msg.is_read
                  ? 'bg-amber-500/10 border-amber-500/40 shadow-lg shadow-amber-950/20'
                  : 'bg-slate-900 border-slate-800'
              }`}
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-white font-heading">{msg.name}</span>
                    {!msg.is_read && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-bold">
                        New Message
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-mono text-cyan-300">{msg.email}</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-slate-400">
                    {new Date(msg.created_at).toLocaleString()}
                  </span>

                  <button
                    onClick={() => markMessageRead(msg.id, !msg.is_read)}
                    className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
                    title={msg.is_read ? 'Mark Unread' : 'Mark Read'}
                  >
                    {msg.is_read ? <Mail className="w-3.5 h-3.5" /> : <MailOpen className="w-3.5 h-3.5 text-amber-400" />}
                  </button>

                  <a
                    href={`mailto:${msg.email}?subject=RE: ${encodeURIComponent(msg.subject || 'Inquiry')}`}
                    className="p-1.5 rounded-lg bg-slate-800 text-sky-400 hover:bg-slate-700"
                    title="Reply via Email"
                  >
                    <Reply className="w-3.5 h-3.5" />
                  </a>

                  {deleteConfirmId === msg.id ? (
                    <div className="flex items-center gap-1 bg-rose-500/20 border border-rose-500/40 p-1 rounded-lg">
                      <button
                        onClick={() => {
                          deleteContactMessage(msg.id);
                          setDeleteConfirmId(null);
                        }}
                        className="px-2 py-0.5 rounded bg-rose-600 text-white text-[10px] font-bold"
                      >
                        Delete
                      </button>
                      <button
                        onClick={() => setDeleteConfirmId(null)}
                        className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px]"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setDeleteConfirmId(msg.id)}
                      className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 border border-rose-500/30"
                      title="Delete message"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {msg.subject && (
                <div className="text-xs font-semibold text-slate-200">
                  Subject: <span className="text-amber-300">{msg.subject}</span>
                </div>
              )}

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
                {msg.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
