import React, { useState } from 'react';
import { CheckCircle2, Copy, Mail, Send } from 'lucide-react';
import { ToastMessage } from '../types/media';

interface ContactPageProps {
  onNotify: (toast: Omit<ToastMessage, 'id'>) => void;
}

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_FORM_ENDPOINT?.trim() || '';

export const ContactPage: React.FC<ContactPageProps> = ({ onNotify }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Support');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    if (message.trim().length < 15) {
      setError('Please write at least 15 characters so we can understand your request.');
      return;
    }

    setSubmitting(true);
    if (CONTACT_ENDPOINT) {
      try {
        const res = await fetch(CONTACT_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name: name.trim(), email: email.trim(), topic, message: message.trim() }),
        });
        if (!res.ok) throw new Error('Submission error');
      } catch {
        setSubmitting(false);
        setError('Unable to reach the configured form endpoint right now. Please try again later.');
        return;
      }
    }

    setSubmitting(false);
    setSubmitted(true);
    onNotify({
      type: 'success',
      title: 'Message prepared',
      description: CONTACT_ENDPOINT
        ? 'Your inquiry was sent successfully.'
        : 'Demo confirmation displayed—configure VITE_CONTACT_FORM_ENDPOINT for live email delivery.',
    });
  };

  const handleCopySummary = async () => {
    const formatted = `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      onNotify({ type: 'success', title: 'Message summary copied' });
    } catch {
      onNotify({ type: 'error', title: 'Could not copy automatically' });
    }
  };

  return (
    <div className="w-full">
      <section className="border-b border-slate-200/80 dark:border-[#162442] light-hero-mesh dark:hero-navy-mesh">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16">
          <p className="text-sm font-medium text-blue-600 dark:text-sky-400 mb-3">Contact Us</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Support & Integration Inquiries
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
            Questions about direct media compatibility, official platform API setup, or compliance? Send us a note using the form below.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
              What we can help with
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <li>Reporting broken link validation or format edge cases</li>
              <li>Setting up authorized YouTube, TikTok, or Meta proxies</li>
              <li>Copyright, attribution, or compliance inquiries</li>
              <li>Accessibility improvements and mobile usability feedback</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-[#1E2F52] bg-white dark:bg-[#0C1426] p-5 space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <Mail className="w-4 h-4 text-blue-600 dark:text-sky-400" aria-hidden="true" />
              <span>Deployment note</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {CONTACT_ENDPOINT
                ? 'Live contact delivery is connected to your configured form endpoint.'
                : 'This frontend runs without a paid mail server. Set VITE_CONTACT_FORM_ENDPOINT (Formspree, Web3Forms, or a Cloudflare Worker) to enable live email delivery.'}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div className="rounded-2xl border border-slate-200 dark:border-[#1E2F52] bg-white dark:bg-[#0C1426] p-8 space-y-5 animate-kc-in">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <div className="space-y-2">
                <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
                  {CONTACT_ENDPOINT ? 'Message sent' : 'Form validated (preview mode)'}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {CONTACT_ENDPOINT
                    ? 'Thank you for contacting KhyaliClip. We will review your note and reply to the email address provided.'
                    : 'Your message passed validation. Because no email backend endpoint is connected in this static build, you can copy your formatted summary below or configure VITE_CONTACT_FORM_ENDPOINT when deploying.'}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 dark:border-[#243963] px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:text-slate-100 dark:hover:bg-[#101B33]"
                >
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copy Summary</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 px-4 text-sm font-medium text-white"
                >
                  Send Another Note
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-200 dark:border-[#1E2F52] bg-white dark:bg-[#0C1426] p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full h-11 rounded-lg border border-slate-200 dark:border-[#1E2F52] bg-slate-50 dark:bg-[#060B16] px-3.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-11 rounded-lg border border-slate-200 dark:border-[#1E2F52] bg-slate-50 dark:bg-[#060B16] px-3.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-topic" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full h-11 rounded-lg border border-slate-200 dark:border-[#1E2F52] bg-slate-50 dark:bg-[#060B16] px-3.5 text-sm text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                >
                  <option>General Support</option>
                  <option>Platform Integration Setup</option>
                  <option>Compliance or Copyright</option>
                  <option>Bug Report / Feature Suggestion</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the link format, device, or integration question..."
                  className="w-full rounded-lg border border-slate-200 dark:border-[#1E2F52] bg-slate-50 dark:bg-[#060B16] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-y"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm text-rose-600 dark:text-rose-400 font-medium">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-60 px-6 text-sm font-semibold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
