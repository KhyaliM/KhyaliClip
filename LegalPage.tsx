import React from 'react';
import { RoutePath } from '../types/media';

interface LegalPageProps {
  variant: 'privacy' | 'terms';
  onNavigate: (route: RoutePath) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ variant, onNavigate }) => {
  const isPrivacy = variant === 'privacy';

  return (
    <div className="w-full">
      <section className="border-b border-slate-200/80 dark:border-[#162442] light-hero-mesh dark:hero-navy-mesh">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16">
          <p className="text-sm font-medium text-blue-600 dark:text-sky-400 mb-3">
            Legal & Compliance
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
          </h1>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
            Last updated: December 2026
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14 space-y-10 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
        {isPrivacy ? (
          <>
            <section className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                1. Overview
              </h2>
              <p>
                KhyaliClip is designed as a privacy-first client-side web application. We do not require accounts, login credentials, or payment information to validate links or manage your personal workspace.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                2. Browser Local Storage
              </h2>
              <p>
                Your analyzed link history and visual preferences (such as dark or light mode) are stored solely in your device’s browser <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#101B33]">localStorage</code> under the keys <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#101B33]">khyaliclip_history_v1</code> and <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#101B33]">khyaliclip_preferences_v1</code>. You can delete individual items or clear all stored history at any time through the History drawer or your browser settings.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                3. External URL & oEmbed Requests
              </h2>
              <p>
                When you analyze a direct video link or a supported public link (such as YouTube or TikTok), your browser contacts that destination host directly to inspect metadata or retrieve official public oEmbed details. Those external platforms process network requests under their own respective privacy policies.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                4. Clipboard Access
              </h2>
              <p>
                KhyaliClip reads your clipboard only after you explicitly click the <strong>Paste Link</strong> button. Clipboard contents are never transmitted automatically or retained outside the URL field.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                5. Changes & Contact
              </h2>
              <p>
                We may update this Privacy Policy as platform integrations evolve. For privacy inquiries, reach out via the{' '}
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="text-blue-600 dark:text-sky-400 underline underline-offset-4"
                >
                  Contact Us
                </a>{' '}
                page.
              </p>
            </section>
          </>
        ) : (
          <>
            <section className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing or using KhyaliClip, you agree to use the service lawfully and in accordance with these Terms of Service and all applicable copyright and platform policies.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                2. Authorized Media Only
              </h2>
              <p>
                KhyaliClip supports inspecting and saving only media that you own, hold a license for, or have explicit authorization to download. You agree not to use KhyaliClip to infringe intellectual property rights, redistribute protected works without permission, or violate any third-party website’s terms of service.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                3. No Circumvention
              </h2>
              <p>
                KhyaliClip does not bypass Digital Rights Management (DRM), authentication screens, private profile controls, paywalls, or platform download restrictions. Download controls appear strictly for authorized direct video URLs or approved official integrations.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                4. Third-Party Links & Services
              </h2>
              <p>
                KhyaliClip is an independent utility and is not affiliated with, endorsed by, or sponsored by YouTube, Google, TikTok, ByteDance, Facebook, Instagram, or Meta. All trademarks belong to their respective owners.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                5. Warranty Disclaimer
              </h2>
              <p>
                The service is provided “as is” without warranties of uninterrupted availability, metadata completeness, or third-party host accessibility. For questions, visit our{' '}
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="text-blue-600 dark:text-sky-400 underline underline-offset-4"
                >
                  Contact Us
                </a>{' '}
                page.
              </p>
            </section>
          </>
        )}
      </article>
    </div>
  );
};
