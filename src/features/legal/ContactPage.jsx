import { useState } from 'react';
import Seo from '../../components/seo/Seo.jsx';
import { apiRequest } from '../../services/api/client.js';

export default function ContactPage() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');
  const [isError, setIsError] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setStatus('');
    setIsError(false);
    try {
      await apiRequest('/feedback', {
        method: 'POST',
        body: JSON.stringify({ message, email: email || undefined }),
      });
      setStatus('Thanks. Your message has been sent.');
      setMessage('');
      setEmail('');
    } catch (error) {
      setIsError(true);
      setStatus(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Seo
        title="Contact DailyTools Hub — Support, Feedback & Requests"
        description="Send tool suggestions, bug reports, or business questions directly to the DailyTools Hub support team through our contact form."
        keywords="contact dailytools hub, tool feedback, report issue, suggest a tool, website support"
        path="/contact"
      />
      <div className="mx-auto w-full max-w-[1160px] px-3 py-7 sm:px-4 sm:py-10">
        <div className="mx-auto max-w-[620px] rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-[11px] font-extrabold uppercase tracking-[1px] text-brand-600 dark:text-blue-400">
            WE’RE LISTENING
          </div>
          <h1 className="mt-2 text-[28px] font-extrabold tracking-tight text-slate-900 sm:text-[36px] dark:text-white">
            Get in touch
          </h1>
          <p className="mb-5 mt-2 text-[14px] leading-relaxed text-slate-600 dark:text-slate-300">
            Send a question, correction or suggestion. Include an email only if you would like a
            reply.
          </p>

          <form onSubmit={submit} className="grid gap-4">
            <label className="grid gap-1.5 text-[12.5px] font-semibold text-slate-700 dark:text-slate-200">
              <span>Your message</span>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                minLength={5}
                maxLength={2000}
                rows={6}
                required
                placeholder="How can we help?"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-[13.5px] font-normal text-slate-900 outline-none transition focus:border-brand-600 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400"
              />
            </label>

            <label className="grid gap-1.5 text-[12.5px] font-semibold text-slate-700 dark:text-slate-200">
              <span>
                Email address{' '}
                <span className="font-normal text-slate-400 dark:text-slate-500">(optional)</span>
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                maxLength={254}
                placeholder="you@example.com"
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-[13.5px] font-normal text-slate-900 outline-none transition focus:border-brand-600 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400"
              />
            </label>

            <button
              type="submit"
              disabled={busy}
              className="inline-flex h-11 w-full touch-manipulation items-center justify-center rounded-xl bg-gradient-to-b from-[#1b64f2] to-[#0f50d8] px-5 text-[14px] font-bold text-white shadow-[0_6px_16px_rgba(17,85,230,0.24)] transition hover:-translate-y-0.5 disabled:opacity-65 sm:w-auto sm:justify-self-start"
            >
              {busy ? 'Sending…' : 'Send message'}
            </button>
          </form>

          {status && (
            <p
              role={isError ? 'alert' : 'status'}
              className={`mt-4 rounded-xl px-3.5 py-2.5 text-[13px] font-semibold ${
                isError
                  ? 'bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-300'
                  : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
              }`}
            >
              {status}
            </p>
          )}
        </div>
      </div>
    </>
  );
}
