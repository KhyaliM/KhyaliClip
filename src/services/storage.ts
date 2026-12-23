import { HistoryItem, UserPreferences } from '../types/media';

const HISTORY_KEY = 'khyaliclip_history_v1';
const PREFERENCES_KEY = 'khyaliclip_preferences_v1';
const MAX_HISTORY_ITEMS = 40;

export const DEFAULT_PREFERENCES: UserPreferences = {
  theme: 'dark',
  autoSaveHistory: true,
  preferredQuality: '1080p',
};

export function loadPreferences(): UserPreferences {
  try {
    const raw = localStorage.getItem(PREFERENCES_KEY);
    if (!raw) return DEFAULT_PREFERENCES;
    const parsed = JSON.parse(raw) as Partial<UserPreferences>;
    return {
      theme: parsed.theme === 'light' ? 'light' : 'dark',
      autoSaveHistory:
        typeof parsed.autoSaveHistory === 'boolean' ? parsed.autoSaveHistory : true,
      preferredQuality:
        typeof parsed.preferredQuality === 'string' ? parsed.preferredQuality : '1080p',
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function savePreferences(prefs: UserPreferences): void {
  try {
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota or private mode failures
  }
}

export function loadHistory(): HistoryItem[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.slice(0, MAX_HISTORY_ITEMS);
  } catch {
    return [];
  }
}

export function saveHistory(items: HistoryItem[]): void {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(items.slice(0, MAX_HISTORY_ITEMS)));
  } catch {
    // Ignore storage quota or private mode failures
  }
}

export function prependHistoryItem(current: HistoryItem[], item: HistoryItem): HistoryItem[] {
  const deduped = current.filter((existing) => existing.url !== item.url);
  const next = [item, ...deduped].slice(0, MAX_HISTORY_ITEMS);
  saveHistory(next);
  return next;
}

export function removeHistoryItem(current: HistoryItem[], id: string): HistoryItem[] {
  const next = current.filter((item) => item.id !== id);
  saveHistory(next);
  return next;
}

export function clearHistoryStorage(): void {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch {
    // Ignore storage failures
  }
}
