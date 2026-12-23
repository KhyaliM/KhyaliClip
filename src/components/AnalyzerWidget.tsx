import React, { useEffect, useId, useState } from 'react';
import {
  AlertCircle,
  Check,
  ClipboardPaste,
  Copy,
  Download,
  ExternalLink,
  Film,
  Info,
  Link2,
  Loader2,
  Play,
  ShieldCheck,
  X,
} from 'lucide-react';
import { MediaAnalysisResult, MediaPlatform, ToastMessage } from '../types/media';
import {
  analyzeMediaUrl,
  buildSamplePreviewResult,
  triggerDirectDownload,
} from '../services/analyzer';
import { deriveFilenameFromUrl, isSafeHttpUrl, validateMediaUrl } from '../services/platforms';
import { PlatformIcon } from './PlatformIcons';

interface AnalyzerWidgetProps {
  placeholder?: string;
  initialUrl?: string;
  scopedPlatform?: Exclude<MediaPlatform, 'direct' | 'unknown'>;
  onResultSaved: (result: MediaAnalysisResult, actionType?: 'analyzed' | 'downloaded' | 'copied') => void;
  onNotify: (toast: Omit<ToastMessage, 'id'>) => void;
}

export const AnalyzerWidget: React.FC<AnalyzerWidgetProps> = ({
  placeholder = 'Paste a direct video URL (.mp4, .webm) or YouTube, TikTok, Facebook, Instagram link...',
  initialUrl = '',
  scopedPlatform,
  onResultSaved,
  onNotify,
}) => {
  const inputId = useId();
  const errorId = useId();

  const [urlInput, setUrlInput] = useState(initialUrl);
  const [loading, setLoading] = useState(false);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<MediaAnalysisResult | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [thumbFailed, setThumbFailed] = useState(false);

  const liveValidation = urlInput.trim() ? validateMediaUrl(urlInput) : null;

  useEffect(() => {
    if (initialUrl) {
      setUrlInput(initialUrl);
      void runAnalysis(initialUrl);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialUrl]);

  const runAnalysis = async (targetUrl: string) => {
    setErrorMsg(null);
    setThumbFailed(false);

    const validation = validateMediaUrl(targetUrl);
    if (!validation.valid) {
      setErrorMsg(validation.error || 'Please enter a valid supported URL.');
      setResult(null);
      return;
    }

    setLoading(true);
    try {
      const analyzed = await analyzeMediaUrl(targetUrl);
      setResult(analyzed);
      onResultSaved(analyzed, 'analyzed');

      if (analyzed.status === 'direct-authorized') {
        onNotify({
          type: 'success',
          title: 'Direct video analyzed',
          description: analyzed.resolution
            ? `Detected ${analyzed.resolution}${analyzed.durationFormatted ? ` · ${analyzed.durationFormatted}` : ''}.`
            : 'Source link is ready to preview or save if authorized.',
        });
      } else if (analyzed.status === 'metadata-only') {
        onNotify({
          type: 'info',
          title: `${analyzed.platformLabel} metadata loaded`,
          description: 'Public oEmbed information retrieved. Direct extraction is disabled.',
        });
      } else {
        onNotify({
          type: 'info',
          title: `${analyzed.platformLabel} link validated`,
          description: 'Authorized API proxy required for full metadata.',
        });
      }
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to analyze this URL right now.';
      setErrorMsg(message);
      setResult(null);
      onNotify({ type: 'error', title: 'Analysis failed', description: message });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runAnalysis(urlInput);
  };

  const handlePaste = async () => {
    setErrorMsg(null);
    try {
      if (!navigator.clipboard || !navigator.clipboard.readText) {
        throw new Error('Clipboard access unavailable');
      }
      const text = await navigator.clipboard.readText();
      if (!text.trim()) {
        onNotify({
          type: 'info',
          title: 'Clipboard is empty',
          description: 'Copy a video URL first, then tap Paste Link.',
        });
        return;
      }
      setUrlInput(text.trim());
      onNotify({
        type: 'success',
        title: 'Link pasted',
        description: 'Select Analyze to inspect the URL.',
      });
    } catch {
      onNotify({
        type: 'info',
        title: 'Paste manually',
        description: 'Your browser blocked clipboard reading. Press Ctrl+V / Cmd+V inside the field.',
      });
    }
  };

  const handleLoadSample = () => {
    setErrorMsg(null);
    setThumbFailed(false);
    const sample = buildSamplePreviewResult();
    setUrlInput(sample.url);
    setResult(sample);
    onNotify({
      type: 'info',
      title: 'Sample preview loaded',
      description: 'Demo metadata only—no external media file is downloaded.',
    });
  };

  const handleCopy = async (textToCopy: string) => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedLink(true);
      onNotify({ type: 'success', title: 'Link copied to clipboard' });
      window.setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      onNotify({ type: 'error', title: 'Could not copy automatically', description: 'Select and copy the URL manually.' });
    }
  };

  const handleAuthorizedDownload = async (qualityId: string, downloadUrl: string, format: string) => {
    if (!result) return;
    setDownloadingId(qualityId);
    const filename = deriveFilenameFromUrl(downloadUrl, format.toLowerCase());
    const outcome = await triggerDirectDownload(downloadUrl, filename);
    setDownloadingId(null);

    if (outcome.mode === 'blob') {
      onResultSaved(result, 'downloaded');
      onNotify({ type: 'success', title: 'Download started', description: outcome.message });
    } else if (outcome.mode === 'anchor') {
      onNotify({ type: 'info', title: 'Opened source link', description: outcome.message });
    } else {
      onNotify({ type: 'error', title: 'Download blocked', description: outcome.message });
    }
  };

  const clearInput = () => {
    setUrlInput('');
    setErrorMsg(null);
    setResult(null);
  };

  return (
    <div className="w-full space-y-6">
      {/* Main input card */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-2xl border border-slate-200 dark:border-[#1E2F52] bg-white dark:bg-[#0C1426] p-3 sm:p-4 shadow-xl shadow-slate-900/5 dark:shadow-black/35"
      >
        <label htmlFor={inputId} className="sr-only">
          Video URL to analyze
        </label>

        <div className="flex flex-col lg:flex-row gap-2.5">
          <div className="relative flex-1 min-w-0">
            <Link2
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-slate-500"
              aria-hidden="true"
            />
            <input
              id={inputId}
              type="url"
              inputMode="url"
              autoComplete="off"
              spellCheck={false}
              value={urlInput}
              onChange={(e) => {
                setUrlInput(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder={placeholder}
              aria-invalid={Boolean(errorMsg)}
              aria-describedby={errorMsg ? errorId : undefined}
              className="w-full h-13 sm:h-14 rounded-xl border border-slate-200 dark:border-[#1E2F52] bg-slate-50 dark:bg-[#060B16] pl-11 pr-10 text-sm sm:text-base text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/25 transition-colors"
            />
            {urlInput && (
              <button
                type="button"
                onClick={clearInput}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 dark:hover:text-slate-200 dark:hover:bg-[#162442] transition-colors"
                aria-label="Clear URL field"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePaste}
              className="inline-flex h-13 sm:h-14 flex-1 lg:flex-none items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-[#243963] bg-white hover:bg-slate-50 dark:bg-[#101B33] dark:hover:bg-[#162442] px-4 sm:px-5 text-sm font-medium text-slate-700 dark:text-slate-100 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <ClipboardPaste className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Paste Link</span>
            </button>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-13 sm:h-14 flex-1 lg:flex-none items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-65 disabled:cursor-not-allowed dark:bg-blue-600 dark:hover:bg-blue-500 px-6 sm:px-7 text-sm font-semibold text-white whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0C1426]"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                  <span>Analyzing...</span>
                </>
              ) : (
                <span>Analyze</span>
              )}
            </button>
          </div>
        </div>

        {/* Quiet inline detection + sample link trigger */}
        <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2 min-w-0">
            {liveValidation && liveValidation.valid ? (
              <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-sky-300 font-medium">
                <PlatformIcon platform={liveValidation.platform} className="w-3.5 h-3.5" />
                <span>Detected {liveValidation.platformLabel}</span>
                {scopedPlatform && liveValidation.platform !== scopedPlatform && (
                  <span className="text-slate-500 dark:text-slate-400 font-normal">
                    (link belongs to {liveValidation.platformLabel})
                  </span>
                )}
              </span>
            ) : (
              <span>
                Only inspect or download media you own or have explicit permission to use.
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleLoadSample}
            className="self-start sm:self-auto text-blue-600 hover:text-blue-700 dark:text-sky-400 dark:hover:text-sky-300 font-medium underline underline-offset-4 decoration-blue-600/30 dark:decoration-sky-400/30 hover:decoration-current whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
          >
            Preview sample layout
          </button>
        </div>

        {/* Validation Error Alert */}
        {errorMsg && (
          <div
            id={errorId}
            role="alert"
            className="mt-3 flex items-start gap-2.5 rounded-xl border border-rose-200 dark:border-rose-500/30 bg-rose-50 dark:bg-rose-950/30 px-4 py-3 text-sm text-rose-800 dark:text-rose-200 animate-kc-in"
          >
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        )}
      </form>

      {/* Loading Skeleton */}
      {loading && (
        <div
          className="rounded-2xl border border-slate-200 dark:border-[#1E2F52] bg-white dark:bg-[#0C1426] p-5 sm:p-6 animate-kc-in"
          aria-live="polite"
          aria-label="Analyzing media link"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-5 aspect-video rounded-xl kc-skeleton" />
            <div className="md:col-span-7 flex flex-col justify-center space-y-4">
              <div className="h-4 w-32 rounded kc-skeleton" />
              <div className="h-7 w-4/5 rounded kc-skeleton" />
              <div className="h-4 w-1/2 rounded kc-skeleton" />
              <div className="h-10 w-44 rounded-lg kc-skeleton mt-2" />
            </div>
          </div>
        </div>
      )}

      {/* Result Preview Area */}
      {!loading && result && (
        <section
          aria-label="Analysis result"
          className="rounded-2xl border border-slate-200 dark:border-[#1E2F52] bg-white dark:bg-[#0C1426] overflow-hidden shadow-xl shadow-slate-900/5 dark:shadow-black/35 animate-kc-in"
        >
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Media Preview Frame */}
            <div className="md:col-span-5 bg-slate-950 relative aspect-video md:aspect-auto md:min-h-[250px] flex items-center justify-center overflow-hidden">
              {result.previewVideoUrl && isSafeHttpUrl(result.previewVideoUrl) ? (
                <video
                  src={result.previewVideoUrl}
                  controls
                  preload="metadata"
                  playsInline
                  className="h-full w-full object-contain bg-black"
                >
                  Your browser does not support embedded video playback.
                </video>
              ) : result.thumbnailUrl && !thumbFailed ? (
                <>
                  <img
                    src={result.thumbnailUrl}
                    alt={`Preview thumbnail for ${result.title}`}
                    referrerPolicy="no-referrer"
                    onError={() => setThumbFailed(true)}
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  {result.durationFormatted && (
                    <span className="absolute bottom-3 right-3 rounded-md bg-slate-950/85 px-2 py-0.5 font-mono text-xs font-medium text-white tabular-nums">
                      {result.durationFormatted}
                    </span>
                  )}
                  {result.isDemoSample && (
                    <span className="absolute top-3 left-3 rounded-md bg-slate-950/80 px-2.5 py-1 text-xs font-medium text-sky-300 border border-white/10">
                      Sample Preview
                    </span>
                  )}
                </>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center bg-gradient-to-br from-[#0B162C] via-[#091224] to-[#060B16]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/15 text-sky-400">
                    {result.platform === 'direct' ? (
                      <Film className="w-6 h-6" aria-hidden="true" />
                    ) : (
                      <PlatformIcon platform={result.platform} className="w-6 h-6" />
                    )}
                  </div>
                  <p className="text-xs font-medium text-slate-300 max-w-[220px] leading-relaxed">
                    {result.platformLabel} preview requires authorized API media access
                  </p>
                </div>
              )}
            </div>

            {/* Metadata & Actions */}
            <div className="md:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5 text-blue-600 dark:text-sky-400">
                    <PlatformIcon platform={result.platform} className="w-3.5 h-3.5" />
                    {result.platformLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {result.status === 'direct-authorized'
                      ? 'Direct source ready'
                      : result.status === 'metadata-only'
                        ? 'Public metadata only'
                        : result.status === 'sample-preview'
                          ? 'Interactive demo preview'
                          : 'API integration required'}
                  </span>
                  {result.resolution && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{result.resolution}</span>
                    </>
                  )}
                  {result.durationFormatted && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{result.durationFormatted}</span>
                    </>
                  )}
                </div>

                <h3 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-white leading-snug break-words">
                  {result.title}
                </h3>

                {(result.author || result.fileSizeFormatted || result.aspectRatio) && (
                  <p className="text-sm text-slate-600 dark:text-slate-300 flex flex-wrap items-center gap-x-2 gap-y-1">
                    {result.author && (
                      <span>
                        By{' '}
                        {result.authorUrl && isSafeHttpUrl(result.authorUrl) ? (
                          <a
                            href={result.authorUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-sky-400 underline underline-offset-2"
                          >
                            {result.author}
                          </a>
                        ) : (
                          <span className="font-medium text-slate-900 dark:text-white">{result.author}</span>
                        )}
                      </span>
                    )}
                    {result.aspectRatio && (
                      <>
                        {result.author && <span aria-hidden="true">·</span>}
                        <span>{result.aspectRatio}</span>
                      </>
                    )}
                    {result.fileSizeFormatted && (
                      <>
                        {(result.author || result.aspectRatio) && <span aria-hidden="true">·</span>}
                        <span className="tabular-nums">{result.fileSizeFormatted}</span>
                      </>
                    )}
                  </p>
                )}

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex items-start gap-2 rounded-xl bg-slate-50 dark:bg-[#081020] border border-slate-200/80 dark:border-[#162442] p-3.5">
                  <Info className="w-4 h-4 mt-0.5 shrink-0 text-blue-600 dark:text-sky-400" aria-hidden="true" />
                  <span>{result.sourceNotice}</span>
                </p>
              </div>

              {/* Action row */}
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleCopy(result.url)}
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 dark:border-[#243963] bg-white hover:bg-slate-50 dark:bg-[#101B33] dark:hover:bg-[#162442] px-4 text-sm font-medium text-slate-700 dark:text-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>

                {result.officialExportUrl && isSafeHttpUrl(result.officialExportUrl) && (
                  <a
                    href={result.officialExportUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 px-4 text-sm font-medium text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>{result.officialExportLabel || 'Official Export Tool'}</span>
                  </a>
                )}

                {!result.officialExportUrl && result.url && isSafeHttpUrl(result.url) && !result.isDemoSample && (
                  <a
                    href={result.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 dark:border-[#243963] px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-[#101B33] transition-colors"
                  >
                    <Play className="w-4 h-4" aria-hidden="true" />
                    <span>Open Source</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Available Download Options (only when provided) */}
          {result.qualities.length > 0 && (
            <div className="border-t border-slate-200 dark:border-[#162442] px-5 sm:px-6 py-5 bg-slate-50/60 dark:bg-[#081020]">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-sky-400" aria-hidden="true" />
                  <span>{result.isDemoSample ? 'Example Quality Layout (Demo Only)' : 'Available Authorized Options'}</span>
                </h4>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {result.isDemoSample
                    ? 'Shown to illustrate tier selection when supported'
                    : 'Only save files you have rights to download'}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-[#162442] text-xs font-medium text-slate-500 dark:text-slate-400">
                      <th className="py-2.5 pr-4">Quality</th>
                      <th className="py-2.5 pr-4">Resolution</th>
                      <th className="py-2.5 pr-4">Format</th>
                      <th className="py-2.5 pr-4">Size</th>
                      <th className="py-2.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/70 dark:divide-[#162442]">
                    {result.qualities.map((q) => (
                      <tr key={q.id} className="text-slate-800 dark:text-slate-200">
                        <td className="py-3 pr-4 font-medium whitespace-nowrap">{q.label}</td>
                        <td className="py-3 pr-4 font-mono text-xs tabular-nums text-slate-600 dark:text-slate-300 whitespace-nowrap">
                          {q.resolution}
                        </td>
                        <td className="py-3 pr-4 font-mono text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap">
                          {q.format}
                        </td>
                        <td className="py-3 pr-4 text-xs tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
                          {q.fileSize || 'Varies by host'}
                        </td>
                        <td className="py-3 text-right whitespace-nowrap">
                          {q.authorized && q.downloadUrl ? (
                            <button
                              type="button"
                              disabled={downloadingId === q.id}
                              onClick={() => handleAuthorizedDownload(q.id, q.downloadUrl!, q.format)}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-60 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                            >
                              {downloadingId === q.id ? (
                                <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                              ) : (
                                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                              )}
                              <span>Download</span>
                            </button>
                          ) : (
                            <span className="text-xs text-slate-400 dark:text-slate-500">
                              Demo only
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Integration hint footer when third-party proxy isn't connected */}
          {result.integrationHint && (
            <div className="border-t border-slate-200 dark:border-[#162442] px-5 sm:px-6 py-3 bg-slate-50/70 dark:bg-[#081020] text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center justify-between gap-2">
              <span>Developer integration note: {result.integrationHint}</span>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
