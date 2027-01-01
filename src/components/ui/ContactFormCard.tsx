'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, Sparkles, Loader2 } from 'lucide-react';

const MESSAGE_TEMPLATES = [
  {
    label: 'Job Opportunity',
    subject: 'Job / Internship Opportunity',
    body: 'Hi Darell, I came across your portfolio and would love to discuss a Software Engineering / Frontend Developer opportunity with our team.',
  },
  {
    label: 'Project Collaboration',
    subject: 'Web / Mobile Project Collaboration',
    body: 'Hi Darell, we are looking for a developer to collaborate on a web/mobile application project. Are you available for a quick discussion this week?',
  },
  {
    label: 'Tech Discussion',
    subject: 'Technical Discussion',
    body: 'Hi Darell, impressive work on your full-stack and hardware projects! Would love to connect and discuss engineering ideas.',
  },
];

export default function ContactFormCard() {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState(MESSAGE_TEMPLATES[0].subject);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const applyTemplate = (tpl: (typeof MESSAGE_TEMPLATES)[number]) => {
    setSubject(tpl.subject);
    setMessage(tpl.body);
    if (status !== 'idle') setStatus('idle');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender_name: senderName,
          sender_email: senderEmail,
          subject,
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus('error');
        setErrorMsg(data.error || 'Gagal mengirim pesan.');
        return;
      }

      setStatus('success');
      setSenderName('');
      setSenderEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setErrorMsg('Koneksi bermasalah. Silakan coba beberapa saat lagi.');
    }
  };

  return (
    <div className="mt-7 rounded-2xl border border-white/15 bg-white/5 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
          <Sparkles className="h-3.5 w-3.5" /> Quick Message &amp; Templates
        </span>

        <div className="flex flex-wrap gap-1.5">
          {MESSAGE_TEMPLATES.map((tpl) => (
            <button
              key={tpl.label}
              type="button"
              onClick={() => applyTemplate(tpl)}
              className="rounded-lg border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-slate-200 transition hover:border-amber-300/60 hover:bg-amber-400/20 hover:text-amber-200"
            >
              + {tpl.label}
            </button>
          ))}
        </div>
      </div>

      {status === 'success' ? (
        <div className="mt-4 flex flex-col items-start justify-between gap-3 rounded-xl border border-emerald-400/30 bg-emerald-500/15 p-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5 text-sm text-emerald-200">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
            <span>
              Pesan berhasil terkirim! Darell akan segera membalas ke email kamu.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="rounded-lg bg-white/15 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/25"
          >
            Kirim Pesan Lagi
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          <div className="grid gap-3.5 sm:grid-cols-3">
            <input
              type="text"
              required
              placeholder="Your Name *"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              className="rounded-xl border border-white/15 bg-slate-950/50 px-3.5 py-2.5 text-xs font-medium text-white placeholder:text-slate-400 focus:border-sky-400 focus:outline-none"
            />
            <input
              type="email"
              required
              placeholder="Your Email *"
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              className="rounded-xl border border-white/15 bg-slate-950/50 px-3.5 py-2.5 text-xs font-medium text-white placeholder:text-slate-400 focus:border-sky-400 focus:outline-none"
            />
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              aria-label="Message Subject"
              className="rounded-xl border border-white/15 bg-slate-950/80 px-3.5 py-2.5 text-xs font-medium text-white focus:border-sky-400 focus:outline-none"
            >
              <option value="Job / Internship Opportunity">
                Job / Internship Opportunity
              </option>
              <option value="Web / Mobile Project Collaboration">
                Web / Mobile Project Collaboration
              </option>
              <option value="Technical Discussion">Technical Discussion</option>
              <option value="General Inquiry">General Inquiry</option>
            </select>
          </div>

          <textarea
            rows={3}
            required
            placeholder="Write your message here or click a template pill above..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-slate-950/50 px-3.5 py-2.5 text-xs leading-relaxed text-white placeholder:text-slate-400 focus:border-sky-400 focus:outline-none"
          />

          {status === 'error' && (
            <p className="text-xs font-semibold text-rose-300">{errorMsg}</p>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={status === 'loading'}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-sky-500/20 transition hover:bg-sky-400 disabled:opacity-60"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" /> Sending...
                </>
              ) : (
                <>
                  <Send className="h-3.5 w-3.5" /> Send Message
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}