import React, { useMemo, useState } from 'react';
import { Copy, History, RotateCcw, Search, Trash2, X } from 'lucide-react';
import { HistoryItem, MediaPlatform } from '../types/media';
import { PlatformIcon } from './PlatformIcons';

interface HistoryDrawerProps {
  open: boolean;
  onClose: () => void;
  items: HistoryItem[];
  onReanalyze: (url: string) => void;
  onCopyUrl: (url: string) => void;
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
}

const FILTER_OPTIONS: { value: 'all' | MediaPlatform; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'direct', label: 'Direct' },
  { value: 'youtube', label: 'YouTube' },
  { value: 'tiktok', label: 'TikTok' },
  { value: 'facebook', label: 'Facebook' },
  { value: 'instagram', label: 'Instagram' },
];

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  open,
  onClose,
  items,
  onReanalyze,
  onCopyUrl,
  onRemoveItem,
  onClearAll,
}) => {
  const [filter, setFilter] = useState<'all' | MediaPlatform>('all');
  const [query, setQuery] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);

  const filteredItems = useMemo(() => {
    const lower = query.trim().toLowerCase();
    return items.filter((item) => {
      if (filter !== 'all' && item.platform !== filter) return false;
      if (!lower) return true;
      return (
        item.title.toLowerCase().includes(lower) ||
        item.url.toLowerCase().includes(lower) ||
        item.platformLabel.toLowerCase().includes(lower)
      );
    });
  }, [items, filter, query]);

  if (!open) return null;

  const formatTimestamp = (iso: string) => {
    try {
      const d = new Date(iso);
      return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) +
        ' · ' +
        d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
    } catch {
      return '';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-labelledby="history-drawer-title">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white dark:bg-[#0A1120] border-l border-slate-200 dark:border-[#1E2F52] shadow-2xl animate-kc-in">
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-[#162442] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <History className="w-5 h-5 text-blue-600 dark:text-sky-400" aria-hidden="true" />
            <h2 id="history-drawer-title" className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              Link History
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-[#101B33] dark:hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            aria-label="Close history panel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & filters */}
        <div className="border-b border-slate-200 dark:border-[#162442] px-5 py-4 space-y-3">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search saved links..."
              aria-label="Search history"
              className="w-full rounded-lg border border-slate-200 dark:border-[#1E2F52] bg-slate-50 dark:bg-[#060B16] pl-9 pr-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter history by platform">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setFilter(opt.value)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  filter === opt.value
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-[#101B33] dark:text-slate-300 dark:hover:bg-[#162442]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* History list */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12 px-4">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 dark:bg-[#101B33] text-slate-400">
                <History className="w-6 h-6" aria-hidden="true" />
              </div>
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                No analyzed links yet
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 max-w-xs leading-relaxed">
                Links you inspect appear here automatically in your browser’s local storage so you can revisit them quickly.
              </p>
            </div>
          ) : filteredItems.length === 0 ? (
            <p className="text-center text-sm text-slate-500 dark:text-slate-400 py-10">
              No saved entries match your current filter.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-[#162442]">
              {filteredItems.map((item) => (
                <li key={item.id} className="py-3.5 first:pt-0">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-[#101B33] text-slate-600 dark:text-sky-400">
                      <PlatformIcon platform={item.platform} className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-slate-900 dark:text-white">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-x-1.5">
                        <span>{item.platformLabel}</span>
                        {item.durationFormatted && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums font-mono">{item.durationFormatted}</span>
                          </>
                        )}
                        <span aria-hidden="true">·</span>
                        <span>{formatTimestamp(item.analyzedAt)}</span>
                      </p>
                      <p className="mt-1 truncate font-mono text-[11px] text-slate-400 dark:text-slate-500">
                        {item.url}
                      </p>
                      <div className="mt-2.5 flex items-center gap-3 text-xs font-medium">
                        <button
                          type="button"
                          onClick={() => {
                            onReanalyze(item.url);
                            onClose();
                          }}
                          className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 dark:text-sky-400 dark:hover:text-sky-300 focus-visible:outline-none focus-visible:underline"
                        >
                          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                          Analyze again
                        </button>
                        <button
                          type="button"
                          onClick={() => onCopyUrl(item.url)}
                          className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white focus-visible:outline-none focus-visible:underline"
                        >
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          Copy
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          className="ml-auto inline-flex items-center gap-1 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 focus-visible:outline-none focus-visible:underline"
                          aria-label={`Remove ${item.title} from history`}
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer actions */}
        <div className="border-t border-slate-200 dark:border-[#162442] px-5 py-4">
          {items.length > 0 ? (
            confirmClear ? (
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                  Clear all {items.length} saved items?
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-[#101B33]"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClearAll();
                      setConfirmClear(false);
                    }}
                    className="rounded-lg bg-rose-600 hover:bg-rose-700 px-3 py-1.5 text-xs font-medium text-white"
                  >
                    Confirm Clear
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {items.length} stored locally in browser
                </span>
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-[#1E2F52] px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-[#101B33] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Clear History
                </button>
              </div>
            )
          ) : (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              History never leaves your device.
            </p>
          )}
        </div>
      </aside>
    </div>
  );
};
