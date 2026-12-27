'use client';

import { useEffect, useState } from 'react';
import { Check, Mail, MailOpen, Trash2 } from 'lucide-react';
import apiClient from '@/lib/apiClient';

export default function MessagesInbox({ onNotify, onUnreadChange }) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const res = await apiClient.get('/messages');
      setMessages(res.data);
      onUnreadChange?.(res.data.filter((m) => !m.read).length);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const toggleRead = async (msg) => {
    try {
      await apiClient.patch(`/messages/${msg._id}`, { read: !msg.read });
      load();
    } catch {
      onNotify?.('Failed to update message status', 'error');
    }
  };

  const handleDelete = async (id) => {
    try {
      await apiClient.delete(`/messages/${id}`);
      onNotify?.('Message deleted');
      load();
    } catch {
      onNotify?.('Failed to delete message', 'error');
    }
  };

  if (loading) {
    return <p className="text-sm text-slate-500">Loading inbox...</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">Messages Inbox</h2>
        <p className="text-xs text-slate-500">
          Review contact form inquiries, mark read/unread, or delete them.
        </p>
      </div>

      {messages.length === 0 ? (
        <div className="glass-card rounded-2xl p-10 text-center text-sm text-slate-500">
          No messages received yet.
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((msg) => (
            <div
              key={msg._id}
              className={`glass-card rounded-2xl p-5 space-y-2 border-l-4 ${
                msg.read ? 'border-l-slate-400/40 opacity-80' : 'border-l-cyan-500'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm">{msg.subject}</h3>
                    {!msg.read && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-cyan-500/15 text-cyan-500">
                        NEW
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500">
                    From <span className="font-semibold">{msg.name}</span> ({msg.email}) •{' '}
                    {new Date(msg.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => toggleRead(msg)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:text-cyan-500"
                  >
                    {msg.read ? (
                      <>
                        <Mail className="w-3.5 h-3.5" />
                        Mark Unread
                      </>
                    ) : (
                      <>
                        <MailOpen className="w-3.5 h-3.5" />
                        Mark Read
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => handleDelete(msg._id)}
                    className="p-2 rounded-lg hover:bg-rose-500/10 text-rose-500"
                    title="Delete message"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-200 whitespace-pre-line pt-1">
                {msg.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

