import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Lock, ShieldCheck } from 'lucide-react';
import { MediaAnalysisResult, RoutePath, ToastMessage } from '../types/media';
import { HOME_FAQS, HOME_FEATURES, HOW_TO_STEPS } from '../data/siteContent';
import { getIntegrationStatuses } from '../services/analyzer';
import { AnalyzerWidget } from './AnalyzerWidget';
import { FaqAccordion } from './FaqAccordion';
import { PlatformIcon } from './PlatformIcons';

interface HomePageProps {
  initialAnalyzerUrl: string;
  onNavigate: (route: RoutePath) => void;
  onResultSaved: (result: MediaAnalysisResult, actionType?: 'analyzed' | 'downloaded' | 'copied') => void;
  onNotify: (toast: Omit<ToastMessage, 'id'>) => void;
}

const SUPPORTED_PLATFORMS: {
  key: 'youtube' | 'tiktok' | 'facebook' | 'instagram' | 'direct';
  name: string;
  subtitle: string;
  route?: RoutePath;
}[] = [
  { key: 'youtube', name: 'YouTube', subtitle: 'oEmbed & Studio guide', route: '/youtube-tools' },
  { key: 'tiktok', name: 'TikTok', subtitle: 'oEmbed & creator export', route: '/tiktok-tools' },
  { key: 'facebook', name: 'Facebook', subtitle: 'Meta API placeholder', route: '/facebook-tools' },
  { key: 'instagram', name: 'Instagram', subtitle: 'Reels & creator backup', route: '/instagram-tools' },
  { key: 'direct', name: 'Direct URLs', subtitle: 'MP4, WebM, MOV, M4V' },
];

export const HomePage: React.FC<HomePageProps> = ({
  initialAnalyzerUrl,
  onNavigate,
  onResultSaved,
  onNotify,
}) => {
  const [heroImgError, setHeroImgError] = useState(false);
  const integrations = getIntegrationStatuses();

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200/70 dark:border-[#162442] light-hero-mesh dark:hero-navy-mesh">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-14 pb-16 sm:pt-20 sm:pb-20">
          <div className="mx-auto max-w-3xl text-center mb-10">
            <p className="text-sm font-medium text-blue-700 dark:text-sky-400 mb-3">
              Your Media. Your Choice.
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold tracking-[-0.03em] leading-[1.08] text-slate-900 dark:text-white">
              Download and Manage Your Media
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
              Inspect direct video files, preview authorized metadata from official platform integrations, and organize your media links privately in one clean workspace.
            </p>
          </div>

          {/* Primary Analyzer */}
          <div className="mx-auto max-w-4xl">
            <AnalyzerWidget
              initialUrl={initialAnalyzerUrl}
              onResultSaved={onResultSaved}
              onNotify={onNotify}
            />
          </div>

          {/* Supported Platforms Strip */}
          <div className="mx-auto max-w-4xl mt-12">
            <p className="text-center text-xs font-medium text-slate-500 dark:text-slate-400 mb-5">
              Supported sources & official integration tools
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {SUPPORTED_PLATFORMS.map((p) => {
                const inner = (
                  <div className="flex flex-col items-center text-center gap-2 rounded-xl border border-slate-200/80 dark:border-[#162442] bg-white/80 dark:bg-[#0C1426]/80 px-3 py-4 transition-colors hover:border-blue-300 dark:hover:border-sky-500/40">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 dark:bg-[#101B33] text-slate-700 dark:text-sky-400">
                      <PlatformIcon platform={p.key} className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white leading-tight">
                        {p.name}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
                        {p.subtitle}
                      </p>
                    </div>
                  </div>
                );

                return p.route ? (
                  <a
                    key={p.key}
                    href={p.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(p.route!);
                    }}
                    className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-xl"
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={p.key}>{inner}</div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* How to Use Section */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              How to Use KhyaliClip
            </h2>
            <p className="mt-2.5 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Three straightforward steps to validate links, review real metadata, and save authorized videos without clutter or popups.
            </p>
          </div>
          <a
            href="/how-to-use"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/how-to-use');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-sky-400 dark:hover:text-sky-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
          >
            <span>Read full guide</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-slate-200 dark:border-[#162442] pt-10">
          {HOW_TO_STEPS.map((step) => (
            <article key={step.number} className="space-y-3">
              <span className="font-mono text-sm font-medium text-blue-600 dark:text-sky-400 tabular-nums">
                {step.number}.
              </span>
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                {step.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Editorial Visual Split + Features Bento */}
      <section className="border-y border-slate-200/80 dark:border-[#162442] bg-slate-100/60 dark:bg-[#081020]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                Built for Clarity, Speed, and Authorized Media Control
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Most link tools overwhelm visitors with misleading buttons and broken claims. KhyaliClip keeps the workflow transparent: validate the URL, inspect real metadata when authorized, and keep every saved link private in your own browser.
              </p>
              <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 mt-0.5 text-blue-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
                  <span>No DRM bypassing, login scraping, or unauthorized stream extraction.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Lock className="w-4 h-4 mt-0.5 text-blue-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
                  <span>Local browser storage only—your analyzed URLs stay on your device.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 text-blue-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
                  <span>Responsive design tuned for Android phones, tablets, and desktops.</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-slate-200 dark:border-[#1E2F52] bg-[#060B16] min-h-[240px]">
              {!heroImgError ? (
                <img
                  src="/src/assets/images/hero_media_workspace_1798039018249.jpg"
                  alt="Optical glass prism refracting deep blue light across a dark slate studio surface"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="h-full w-full object-cover aspect-video lg:aspect-auto"
                />
              ) : (
                <div className="flex h-full min-h-[260px] items-center justify-center bg-gradient-to-br from-[#0D1E3D] via-[#091224] to-[#060B16] p-8 text-center">
                  <p className="font-display text-lg font-semibold text-sky-200">
                    KhyaliClip — Optical clarity for modern media workflows
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Asymmetric Bento Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {HOME_FEATURES.map((feat) => (
              <article
                key={feat.number}
                className={`rounded-2xl border border-slate-200 dark:border-[#1E2F52] bg-white dark:bg-[#0C1426] p-6 sm:p-7 flex flex-col justify-between gap-4 ${
                  feat.span === 'wide' ? 'md:col-span-2' : 'md:col-span-1'
                }`}
              >
                <div className="space-y-2.5">
                  <span className="font-mono text-xs font-medium text-blue-600 dark:text-sky-400 tabular-nums">
                    {feat.number}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                    {feat.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                    {feat.description}
                  </p>
                </div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-[#162442]">
                  {feat.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Architecture Reference */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl mb-10">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Integration Architecture
          </h2>
          <p className="mt-2.5 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Every source connects strictly through browser-safe direct URL inspection or official platform APIs. No paid services or secret frontend keys are required.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-[#1E2F52] bg-white dark:bg-[#0C1426]">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-[#162442] text-xs font-medium text-slate-500 dark:text-slate-400">
                <th className="py-3.5 px-5">Source</th>
                <th className="py-3.5 px-5">Current Mode</th>
                <th className="py-3.5 px-5">Environment Variable</th>
                <th className="py-3.5 px-5">Scope</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#162442]">
              {integrations.map((item) => (
                <tr key={item.platform} className="align-top">
                  <td className="py-4 px-5 font-medium text-slate-900 dark:text-white whitespace-nowrap">
                    <span className="inline-flex items-center gap-2.5">
                      <PlatformIcon platform={item.platform} className="w-4 h-4 text-blue-600 dark:text-sky-400" />
                      {item.label}
                    </span>
                  </td>
                  <td className="py-4 px-5 whitespace-nowrap text-slate-700 dark:text-slate-200">
                    {item.mode}
                  </td>
                  <td className="py-4 px-5 font-mono text-xs text-slate-600 dark:text-sky-300 whitespace-nowrap">
                    {item.envPlaceholder}
                  </td>
                  <td className="py-4 px-5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed min-w-[260px]">
                    {item.summary}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-t border-slate-200/80 dark:border-[#162442] bg-slate-100/50 dark:bg-[#081020]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20">
          <FaqAccordion items={HOME_FAQS} heading="Frequently Asked Questions" />
        </div>
      </section>
    </div>
  );
};
