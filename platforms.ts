import { MediaPlatform, PlatformValidation } from '../types/media';

const DIRECT_VIDEO_EXTENSIONS = /\.(mp4|webm|mov|m4v|ogv|ogg)(\?.*)?$/i;

export const PLATFORM_LABELS: Record<MediaPlatform, string> = {
  youtube: 'YouTube',
  tiktok: 'TikTok',
  facebook: 'Facebook',
  instagram: 'Instagram',
  direct: 'Direct Video',
  unknown: 'Unsupported Source',
};

export const PLATFORM_ROUTES: Record<Exclude<MediaPlatform, 'direct' | 'unknown'>, string> = {
  youtube: '/youtube-tools',
  tiktok: '/tiktok-tools',
  facebook: '/facebook-tools',
  instagram: '/instagram-tools',
};

export function extractYouTubeId(url: URL): string | undefined {
  const host = url.hostname.toLowerCase().replace(/^www\./, '').replace(/^m\./, '');
  if (host === 'youtu.be') {
    const id = url.pathname.split('/').filter(Boolean)[0];
    return id && /^[a-zA-Z0-9_-]{6,15}$/.test(id) ? id : undefined;
  }
  if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    const vParam = url.searchParams.get('v');
    if (vParam && /^[a-zA-Z0-9_-]{6,15}$/.test(vParam)) return vParam;
    const segments = url.pathname.split('/').filter(Boolean);
    if (
      segments.length >= 2 &&
      ['shorts', 'embed', 'live', 'v'].includes(segments[0]) &&
      /^[a-zA-Z0-9_-]{6,15}$/.test(segments[1])
    ) {
      return segments[1];
    }
  }
  return undefined;
}

export function extractTikTokId(url: URL): string | undefined {
  const match = url.pathname.match(/\/video\/(\d+)/);
  return match?.[1];
}

export function extractInstagramId(url: URL): string | undefined {
  const match = url.pathname.match(/\/(reel|reels|p|tv)\/([a-zA-Z0-9_-]+)/);
  return match?.[2];
}

export function extractFacebookId(url: URL): string | undefined {
  const vParam = url.searchParams.get('v');
  if (vParam && /^\d+$/.test(vParam)) return vParam;
  const reelMatch = url.pathname.match(/\/(?:reel|videos)\/(\d+)/);
  if (reelMatch) return reelMatch[1];
  const watchMatch = url.pathname.match(/\/share\/v\/([a-zA-Z0-9_-]+)/);
  return watchMatch?.[1];
}

export function detectPlatform(url: URL): { platform: MediaPlatform; mediaId?: string } {
  const host = url.hostname.toLowerCase().replace(/^www\./, '').replace(/^m\./, '');

  // YouTube
  if (
    host === 'youtube.com' ||
    host === 'youtu.be' ||
    host === 'youtube-nocookie.com' ||
    host === 'music.youtube.com'
  ) {
    return { platform: 'youtube', mediaId: extractYouTubeId(url) };
  }

  // TikTok
  if (host === 'tiktok.com' || host.endsWith('.tiktok.com')) {
    return { platform: 'tiktok', mediaId: extractTikTokId(url) };
  }

  // Facebook
  if (host === 'facebook.com' || host === 'fb.watch' || host.endsWith('.facebook.com')) {
    return { platform: 'facebook', mediaId: extractFacebookId(url) };
  }

  // Instagram
  if (host === 'instagram.com' || host.endsWith('.instagram.com') || host === 'instagr.am') {
    return { platform: 'instagram', mediaId: extractInstagramId(url) };
  }

  // Direct media file link
  if (DIRECT_VIDEO_EXTENSIONS.test(url.pathname)) {
    return { platform: 'direct' };
  }

  return { platform: 'unknown' };
}

export function validateMediaUrl(rawInput: string): PlatformValidation {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return {
      valid: false,
      platform: 'unknown',
      platformLabel: PLATFORM_LABELS.unknown,
      error: 'Enter or paste a video link before analyzing.',
    };
  }

  if (/\s/.test(trimmed)) {
    return {
      valid: false,
      platform: 'unknown',
      platformLabel: PLATFORM_LABELS.unknown,
      error: 'The link contains spaces. Paste a single valid video URL.',
    };
  }

  let candidate = trimmed;
  if (!/^https?:\/\//i.test(candidate)) {
    if (/^[a-zA-Z]+:/.test(candidate)) {
      return {
        valid: false,
        platform: 'unknown',
        platformLabel: PLATFORM_LABELS.unknown,
        error: 'Only standard HTTP and HTTPS links are accepted for security.',
      };
    }
    candidate = `https://${candidate}`;
  }

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return {
      valid: false,
      platform: 'unknown',
      platformLabel: PLATFORM_LABELS.unknown,
      error: 'That does not appear to be a valid URL. Check the link and try again.',
    };
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return {
      valid: false,
      platform: 'unknown',
      platformLabel: PLATFORM_LABELS.unknown,
      error: 'Only HTTP and HTTPS URLs are permitted.',
    };
  }

  if (!parsed.hostname.includes('.')) {
    return {
      valid: false,
      platform: 'unknown',
      platformLabel: PLATFORM_LABELS.unknown,
      error: 'Please enter a complete web address including the domain name.',
    };
  }

  const { platform, mediaId } = detectPlatform(parsed);

  if (platform === 'unknown') {
    return {
      valid: false,
      normalizedUrl: parsed.toString(),
      platform: 'unknown',
      platformLabel: PLATFORM_LABELS.unknown,
      error:
        'This domain is not yet recognized. KhyaliClip supports YouTube, TikTok, Facebook, Instagram, and direct video links (.mp4, .webm, .mov, .m4v, .ogv).',
    };
  }

  return {
    valid: true,
    normalizedUrl: parsed.toString(),
    platform,
    platformLabel: PLATFORM_LABELS[platform],
    mediaId,
  };
}

export function isSafeHttpUrl(url?: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function formatDuration(seconds?: number): string | undefined {
  if (!seconds || !Number.isFinite(seconds) || seconds <= 0) return undefined;
  const total = Math.floor(seconds);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function formatBytes(bytes?: number): string | undefined {
  if (!bytes || !Number.isFinite(bytes) || bytes <= 0) return undefined;
  const units = ['B', 'KB', 'MB', 'GB'];
  let value = bytes;
  let index = 0;
  while (value >= 1024 && index < units.length - 1) {
    value /= 1024;
    index += 1;
  }
  return `${value.toFixed(value >= 100 || index === 0 ? 0 : 1)} ${units[index]}`;
}

export function getQualityTierLabel(height: number): string {
  if (height >= 2160) return '2160p (4K)';
  if (height >= 1440) return '1440p (2K)';
  if (height >= 1080) return '1080p (Full HD)';
  if (height >= 720) return '720p (HD)';
  if (height >= 480) return '480p (SD)';
  if (height >= 360) return '360p';
  return '144p';
}

export function deriveFilenameFromUrl(url: string, fallbackExt = 'mp4'): string {
  try {
    const parsed = new URL(url);
    const segment = parsed.pathname.split('/').filter(Boolean).pop() || `khyaliclip-media.${fallbackExt}`;
    const cleaned = segment.replace(/[^a-zA-Z0-9._-]/g, '-');
    return cleaned.includes('.') ? cleaned : `${cleaned}.${fallbackExt}`;
  } catch {
    return `khyaliclip-media.${fallbackExt}`;
  }
}
