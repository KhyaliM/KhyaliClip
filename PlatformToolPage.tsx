import React from 'react';
import { ArrowRight, ExternalLink, ShieldCheck } from 'lucide-react';
import { MediaAnalysisResult, RoutePath, ToastMessage } from '../types/media';
import { PlatformGuideData } from '../data/siteContent';
import { AnalyzerWidget } from './AnalyzerWidget';
import { FaqAccordion } from './FaqAccordion';
import { PlatformIcon } from './PlatformIcons';

interface PlatformToolPageProps {
  guide: PlatformGuideData;
  initialAnalyzerUrl: string;
  onNavigate: (route: RoutePath) => void;
  onResultSaved: (result: MediaAnalysisResult, actionType?: 'analyzed' | 'downloaded' | 'copied') => void;
  onNotify: (toast: Omit<ToastMessage, 'id'>) => void;
}

export const PlatformToolPage: React.FC<PlatformToolPageProps> = ({
  guide,
  initialAnalyzerUrl,
  onNavigate,
  onResultSaved,
  onNotify,
}) => {
  return (
    <div className="w-full">
      {/* Page Hero */}
      <section className="border-b border-slate-200/80 dark:border-[#162442] light-hero-mesh dark:hero-navy-mesh">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-sky-400 mb-3">
              <PlatformIcon platform={guide.platform} className="w-4 h-4" />
              <span>{guide.name}</span>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span className="text-slate-600 dark:text-slate-300 font-normal">{guide.integrationMode}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
              {guide.headline}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {guide.subtitle}
            </p>
          </div>

          <div className="max-w-4xl">
            <AnalyzerWidget
              placeholder={guide.placeholderUrl}
              initialUrl={initialAnalyzerUrl}
              scopedPlatform={guide.platform}
              onResultSaved={onResultSaved}
              onNotify={onNotify}
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Overview & Official Export Card */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              How KhyaliClip Works with {guide.name.replace(' Tools', '')}
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {guide.overview}
            </p>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-[#1E2F52] bg-white dark:bg-[#0C1426] p-6 space-y-4">
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              Official Creator Export
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Need to back up your own uploads? Use the platform’s built-in export tool directly for safe, compliant downloads.
            </p>
            <a
              href={guide.officialExportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 px-4 text-sm font-medium text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              <span>{guide.officialExportLabel}</span>
            </a>
            <p className="pt-2 border-t border-slate-100 dark:border-[#162442] text-xs text-slate-500 dark:text-slate-400">
              API proxy variable: <code className="font-mono text-slate-700 dark:text-sky-300">{guide.envKeyName}</code>
            </p>
          </div>
        </section>

        {/* Recognized URL Formats */}
        <section className="space-y-6">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Recognized Link Formats
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-[#1E2F52] bg-white dark:bg-[#0C1426]">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-[#162442] text-xs font-medium text-slate-500 dark:text-slate-400">
                  <th className="py-3.5 px-5">Format Type</th>
                  <th className="py-3.5 px-5">Typical Aspect</th>
                  <th className="py-3.5 px-5">Validation Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-[#162442]">
                {guide.supportedFormats.map((fmt) => (
                  <tr key={fmt.label}>
                    <td className="py-3.5 px-5 font-medium text-slate-900 dark:text-white whitespace-nowrap">
                      {fmt.label}
                    </td>
                    <td className="py-3.5 px-5 font-mono text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap">
                      {fmt.aspect}
                    </td>
                    <td className="py-3.5 px-5 text-slate-600 dark:text-slate-300">
                      {fmt.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Creator Download Steps */}
        <section className="space-y-6">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Official Steps to Save Your Own Videos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {guide.creatorSteps.map((step, i) => (
              <article
                key={step.title}
                className="rounded-2xl border border-slate-200 dark:border-[#1E2F52] bg-white dark:bg-[#0C1426] p-6 space-y-2.5"
              >
                <span className="font-mono text-xs font-medium text-blue-600 dark:text-sky-400 tabular-nums">
                  0{i + 1}
                </span>
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {step.detail}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Compliance Notes */}
        <section className="rounded-2xl border border-slate-200 dark:border-[#1E2F52] bg-slate-50 dark:bg-[#081020] p-6 sm:p-8 space-y-4">
          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-blue-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
            <span>Platform Compliance & API Notes</span>
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed list-disc pl-5">
            {guide.complianceNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>

        {/* Platform FAQs */}
        <section className="max-w-4xl">
          <FaqAccordion items={guide.faqs} heading={`${guide.name} FAQ`} />
        </section>

        {/* Link back to all tools */}
        <div className="pt-4 border-t border-slate-200 dark:border-[#162442] flex flex-wrap items-center justify-between gap-4 text-sm">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="text-blue-600 hover:text-blue-700 dark:text-sky-400 dark:hover:text-sky-300 font-medium inline-flex items-center gap-1.5"
          >
            <span>Back to Home Analyzer</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href="/how-to-use"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/how-to-use');
            }}
            className="text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium"
          >
            View Complete Usage Guide
          </a>
        </div>
      </div>
    </div>
  );
};
