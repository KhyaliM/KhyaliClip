import React from 'react';
import { ArrowRight, HardDrive, Scale, ShieldCheck } from 'lucide-react';
import { RoutePath } from '../types/media';

interface AboutPageProps {
  onNavigate: (route: RoutePath) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full">
      <section className="border-b border-slate-200/80 dark:border-[#162442] light-hero-mesh dark:hero-navy-mesh">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16">
          <p className="text-sm font-medium text-blue-600 dark:text-sky-400 mb-3">About KhyaliClip</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Your Media. Your Choice.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
            KhyaliClip was created to give creators, editors, and everyday web users a calm, trustworthy place to inspect and organize video links without popups, misleading claims, or invasive tracking.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="rounded-2xl border border-slate-200 dark:border-[#1E2F52] bg-white dark:bg-[#0C1426] p-6 space-y-3">
            <ShieldCheck className="w-6 h-6 text-blue-600 dark:text-sky-400" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              Compliant by Design
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              We build solely around authorized direct URLs, public oEmbed metadata, and official creator export tools—never DRM circumvention or scraping.
            </p>
          </article>

          <article className="rounded-2xl border border-slate-200 dark:border-[#1E2F52] bg-white dark:bg-[#0C1426] p-6 space-y-3">
            <HardDrive className="w-6 h-6 text-blue-600 dark:text-sky-400" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              Local-First Privacy
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Link history and theme preferences remain strictly in your browser’s localStorage. There are no mandatory accounts, analytics trackers, or stored passwords.
            </p>
          </article>

          <article className="rounded-2xl border border-slate-200 dark:border-[#1E2F52] bg-white dark:bg-[#0C1426] p-6 space-y-3">
            <Scale className="w-6 h-6 text-blue-600 dark:text-sky-400" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              Honest Expectations
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              We never display fake download buttons or invent resolution tiers. If a platform restricts access, KhyaliClip tells you clearly and points to the official alternative.
            </p>
          </article>
        </section>

        <section className="space-y-4 max-w-3xl">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Why We Built a Different Kind of Media Utility
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Anyone who manages video assets—from social editors double-checking Reel links to independent educators sharing open-license MP4 lectures—has run into cluttered utility sites packed with deceptive ads and broken promises.
          </p>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            KhyaliClip takes a clean architectural approach. Built on modern React, TypeScript, and static edge hosting ready for Cloudflare Pages, the application runs fast on Android phones, tablets, and desktop browsers with zero server bloat or paid API dependencies.
          </p>
        </section>

        <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-slate-200 dark:border-[#162442]">
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 px-5 text-sm font-semibold text-white transition-colors"
          >
            <span>Get in Touch</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href="/privacy-policy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/privacy-policy');
            }}
            className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
          >
            Read Privacy Policy
          </a>
        </div>
      </div>
    </div>
  );
};
