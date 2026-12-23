import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { RoutePath } from '../types/media';

interface HowToUsePageProps {
  onNavigate: (route: RoutePath) => void;
}

export const HowToUsePage: React.FC<HowToUsePageProps> = ({ onNavigate }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="w-full">
      <section className="border-b border-slate-200/80 dark:border-[#162442] light-hero-mesh dark:hero-navy-mesh">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16">
          <p className="text-sm font-medium text-blue-600 dark:text-sky-400 mb-3">Guide</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            How to Use KhyaliClip
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
            A clear walkthrough for inspecting direct media URLs, checking social post metadata, managing your private local history, and exporting your own creator files safely.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 space-y-14">
        <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-[#1E2F52] bg-slate-950">
          {!imgError ? (
            <img
              src="/src/assets/images/studio_creator_desk_1798039020324.jpg"
              alt="Video creator desk with dark calibrated monitor and studio headphones"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full aspect-video max-h-[420px] object-cover"
            />
          ) : (
            <div className="flex h-56 items-center justify-center bg-gradient-to-br from-[#0D1E3D] to-[#060B16] text-sky-300 font-display text-lg font-semibold">
              Creator Media Workflow Guide
            </div>
          )}
        </div>

        <section className="space-y-10 divide-y divide-slate-200 dark:divide-[#162442]">
          <article className="space-y-3">
            <span className="font-mono text-xs font-medium text-blue-600 dark:text-sky-400">Step 01</span>
            <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
              Choose an authorized media URL
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
              KhyaliClip works best with direct HTTPS video links ending in <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#101B33]">.mp4</code>, <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#101B33]">.webm</code>, <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#101B33]">.mov</code>, <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#101B33]">.m4v</code>, or <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#101B33]">.ogv</code> that you own or have permission to save. You can also paste public links from YouTube, TikTok, Facebook, or Instagram to validate their format and view available official metadata.
            </p>
          </article>

          <article className="pt-10 space-y-3">
            <span className="font-mono text-xs font-medium text-blue-600 dark:text-sky-400">Step 02</span>
            <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
              Paste and analyze inside the toolbar
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
              Tap <strong>Paste Link</strong> to read from your clipboard (or press Ctrl+V / Cmd+V if your browser blocks clipboard prompts), then click <strong>Analyze</strong>. KhyaliClip verifies that the URL uses a safe HTTP/HTTPS protocol, identifies the platform automatically, and displays a friendly message if a domain is unsupported.
            </p>
          </article>

          <article className="pt-10 space-y-3">
            <span className="font-mono text-xs font-medium text-blue-600 dark:text-sky-400">Step 03</span>
            <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
              Review metadata, preview, or download
            </h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 mt-1 text-blue-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
                <span><strong>Direct videos:</strong> Watch directly in the HTML5 preview player, inspect actual pixel resolution and duration, and click <strong>Download</strong>. If the remote host blocks cross-origin saving, KhyaliClip opens the file safely in a new tab.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 mt-1 text-blue-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
                <span><strong>Social links:</strong> Public oEmbed title, creator, and thumbnail are shown when accessible. Use the provided official export button (such as YouTube Studio or TikTok Studio) to download your own uploads.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 mt-1 text-blue-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
                <span><strong>Local history:</strong> Every analyzed link is saved privately in your browser’s local storage. Open the <strong>History</strong> button in the header to search, copy, re-analyze, or clear saved entries.</span>
              </li>
            </ul>
          </article>

          <article className="pt-10 space-y-3">
            <span className="font-mono text-xs font-medium text-blue-600 dark:text-sky-400">Troubleshooting</span>
            <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
              Common Browser Messages
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
              <div className="rounded-xl border border-slate-200 dark:border-[#1E2F52] bg-white dark:bg-[#0C1426] p-5 space-y-1.5">
                <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                  Metadata blocked by CORS
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Some video servers restrict other websites from reading file size headers. You can still play or open the authorized source directly in a new tab.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-[#1E2F52] bg-white dark:bg-[#0C1426] p-5 space-y-1.5">
                <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                  API integration required
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Facebook, Instagram, and some TikTok endpoints require approved developer API tokens on a server proxy rather than direct browser calls.
                </p>
              </div>
            </div>
          </article>
        </section>

        <div className="pt-6 border-t border-slate-200 dark:border-[#162442]">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 px-5 text-sm font-semibold text-white transition-colors"
          >
            <span>Open Video Link Analyzer</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
};
