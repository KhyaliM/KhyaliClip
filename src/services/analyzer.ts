import { MediaAnalysisResult, MediaPlatform, QualityOption } from '../types/media';
import {
  deriveFilenameFromUrl,
  formatBytes,
  formatDuration,
  getQualityTierLabel,
  isSafeHttpUrl,
  PLATFORM_LABELS,
  validateMediaUrl,
} from './platforms';

const INTEGRATION_CONFIG = {
  youtubeEndpoint: import.meta.env.VITE_YOUTUBE_API_ENDPOINT?.trim() || '',
  tiktokEndpoint: import.meta.env.VITE_TIKTOK_API_ENDPOINT?.trim() || '',
  metaEndpoint: import.meta.env.VITE_META_API_ENDPOINT?.trim() || '',
};

export interface IntegrationStatus {
  platform: Exclude<MediaPlatform, 'unknown'>;
  label: string;
  mode: string;
  configured: boolean;
  envPlaceholder: string;
  summary: string;
}

export function getIntegrationStatuses(): IntegrationStatus[] {
  return [
    {
      platform: 'direct',
      label: 'Direct Video URLs',
      mode: 'Browser Inspection',
      configured: true,
      envPlaceholder: 'No API key required',
      summary:
        'Reads real duration, dimensions, and preview directly from HTTP/HTTPS .mp4, .webm, .mov, .m4v, and .ogv links you own or have permission to save.',
    },
    {
      platform: 'youtube',
      label: 'YouTube',
      mode: INTEGRATION_CONFIG.youtubeEndpoint ? 'Connected Proxy' : 'Public oEmbed',
      configured: Boolean(INTEGRATION_CONFIG.youtubeEndpoint),
      envPlaceholder: 'VITE_YOUTUBE_API_ENDPOINT',
      summary:
        'Retrieves public title, creator, and thumbnail via official oEmbed. Full creator exports belong in YouTube Studio unless an approved API proxy is configured.',
    },
    {
      platform: 'tiktok',
      label: 'TikTok',
      mode: INTEGRATION_CONFIG.tiktokEndpoint ? 'Connected Proxy' : 'Public oEmbed',
      configured: Boolean(INTEGRATION_CONFIG.tiktokEndpoint),
      envPlaceholder: 'VITE_TIKTOK_API_ENDPOINT',
      summary:
        'Attempts official TikTok oEmbed metadata lookup. Connect an approved Display API endpoint for your own authorized content management.',
    },
    {
      platform: 'facebook',
      label: 'Facebook',
      mode: INTEGRATION_CONFIG.metaEndpoint ? 'Connected Proxy' : 'API Placeholder',
      configured: Boolean(INTEGRATION_CONFIG.metaEndpoint),
      envPlaceholder: 'VITE_META_API_ENDPOINT',
      summary:
        'Requires Meta Graph API App Review and an authenticated server proxy. Displays transparent integration status without unauthorized scraping.',
    },
    {
      platform: 'instagram',
      label: 'Instagram',
      mode: INTEGRATION_CONFIG.metaEndpoint ? 'Connected Proxy' : 'API Placeholder',
      configured: Boolean(INTEGRATION_CONFIG.metaEndpoint),
      envPlaceholder: 'VITE_META_API_ENDPOINT',
      summary:
        'Requires Meta Instagram Graph API permissions for creator-owned media. Provides compliance guidance and placeholder wiring until credentials are attached.',
    },
  ];
}

interface DirectProbeResult {
  durationSeconds?: number;
  width?: number;
  height?: number;
  contentLength?: number;
  contentType?: string;
  playable: boolean;
}

function probeVideoElement(url: string, timeoutMs = 8000): Promise<DirectProbeResult> {
  return new Promise((resolve) => {
    const video = document.createElement('video');
    video.preload = 'metadata';
    video.muted = true;
    video.playsInline = true;

    let settled = false;
    const finish = (result: DirectProbeResult) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      video.removeAttribute('src');
      video.load();
      resolve(result);
    };

    const timer = window.setTimeout(() => {
      finish({ playable: false });
    }, timeoutMs);

    video.onloadedmetadata = () => {
      finish({
        durationSeconds: Number.isFinite(video.duration) ? video.duration : undefined,
        width: video.videoWidth || undefined,
        height: video.videoHeight || undefined,
        playable: true,
      });
    };

    video.onerror = () => {
      finish({ playable: false });
    };

    video.src = url;
  });
}

async function tryHeadRequest(url: string): Promise<{ contentLength?: number; contentType?: string }> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 5000);
  try {
    const response = await fetch(url, { method: 'HEAD', signal: controller.signal });
    if (!response.ok) return {};
    const lenHeader = response.headers.get('content-length');
    const typeHeader = response.headers.get('content-type') || undefined;
    const parsedLen = lenHeader ? Number.parseInt(lenHeader, 10) : undefined;
    return {
      contentLength: parsedLen && Number.isFinite(parsedLen) ? parsedLen : undefined,
      contentType: typeHeader,
    };
  } catch {
    return {};
  } finally {
    window.clearTimeout(timeout);
  }
}

async function fetchJsonWithTimeout(url: string, timeoutMs = 6500): Promise<Record<string, unknown> | null> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return null;
    return (await res.json()) as Record<string, unknown>;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

async function fetchPlatformMetadata(
  platform: Exclude<MediaPlatform, 'direct' | 'unknown'>,
  mediaUrl: string,
  publicFallback?: string
): Promise<Record<string, unknown> | null> {
  const localEndpoint = `/api/metadata?platform=${encodeURIComponent(platform)}&url=${encodeURIComponent(mediaUrl)}`;
  const localData = await fetchJsonWithTimeout(localEndpoint, 9000);
  if (localData?.status === 'metadata') return localData;
  if (localData?.status === 'integration_required') return localData;

  // Local Vite preview has no Pages Functions; use official public oEmbed where available.
  if (publicFallback && (platform === 'youtube' || platform === 'tiktok')) {
    return fetchJsonWithTimeout(publicFallback);
  }
  return localData;
}

function getFileExtensionLabel(url: string, mime?: string): string {
  if (mime) {
    if (mime.includes('webm')) return 'WEBM';
    if (mime.includes('quicktime')) return 'MOV';
    if (mime.includes('ogg')) return 'OGV';
    if (mime.includes('mp4')) return 'MP4';
  }
  const match = url.split('?')[0].match(/\.([a-zA-Z0-9]+)$/);
  return match ? match[1].toUpperCase() : 'VIDEO';
}

function generateId(): string {
  return `kc-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export async function analyzeMediaUrl(rawUrl: string): Promise<MediaAnalysisResult> {
  const validation = validateMediaUrl(rawUrl);
  if (!validation.valid || !validation.normalizedUrl) {
    throw new Error(validation.error || 'Please provide a valid media URL.');
  }

  const url = validation.normalizedUrl;
  const analyzedAt = new Date().toISOString();

  // 1. Direct authorized video file URL
  if (validation.platform === 'direct') {
    const [probe, head] = await Promise.all([probeVideoElement(url), tryHeadRequest(url)]);
    const fileExt = getFileExtensionLabel(url, head.contentType);
    const filename = deriveFilenameFromUrl(url, fileExt.toLowerCase());
    const resolutionText =
      probe.width && probe.height ? `${probe.width} × ${probe.height}` : undefined;
    const aspectRatio =
      probe.width && probe.height
        ? probe.width > probe.height
          ? 'Landscape'
          : probe.width < probe.height
            ? 'Portrait'
            : 'Square'
        : undefined;

    const qualityOptions: QualityOption[] = probe.playable
      ? [
          {
            id: `direct-source-${filename}`,
            label: probe.height ? getQualityTierLabel(probe.height) : 'Original Source File',
            resolution: resolutionText || 'Original resolution',
            format: fileExt,
            fileSize: formatBytes(head.contentLength),
            downloadUrl: url,
            authorized: true,
            note: 'Exact source file hosted at the provided direct URL.',
          },
        ]
      : [];

    return {
      id: generateId(),
      url,
      platform: 'direct',
      platformLabel: PLATFORM_LABELS.direct,
      title: filename,
      previewVideoUrl: probe.playable ? url : undefined,
      durationSeconds: probe.durationSeconds,
      durationFormatted: formatDuration(probe.durationSeconds),
      resolution: resolutionText,
      aspectRatio,
      mimeType: head.contentType || `video/${fileExt.toLowerCase()}`,
      fileSizeFormatted: formatBytes(head.contentLength),
      status: probe.playable ? 'direct-authorized' : 'unsupported',
      sourceNotice: probe.playable
        ? 'Video metadata was read in your browser. The detected source resolution is shown below; only save files you own or have permission to download.'
        : 'The host did not allow browser playback or metadata inspection. No resolution or download option is shown because the file could not be verified. You can try opening the original source link.',
      qualities: qualityOptions,
      analyzedAt,
    };
  }

  // 2. YouTube (official public oEmbed only — never bypasses restrictions)
  if (validation.platform === 'youtube') {
    const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`;
    const data = await fetchPlatformMetadata('youtube', url, oembedUrl);

    const safeThumb =
      data && typeof data.thumbnail_url === 'string' && isSafeHttpUrl(data.thumbnail_url)
        ? data.thumbnail_url
        : validation.mediaId
          ? `https://i.ytimg.com/vi/${validation.mediaId}/hqdefault.jpg`
          : undefined;

    const hasMetadata = Boolean(data && typeof data.title === 'string');

    return {
      id: generateId(),
      url,
      platform: 'youtube',
      platformLabel: PLATFORM_LABELS.youtube,
      title:
        hasMetadata && typeof data?.title === 'string'
          ? data.title
          : validation.mediaId
            ? `YouTube Video (${validation.mediaId})`
            : 'YouTube Video Link',
      author: hasMetadata && typeof data?.author_name === 'string' ? data.author_name : undefined,
      authorUrl:
        hasMetadata && typeof data?.author_url === 'string' && isSafeHttpUrl(data.author_url)
          ? data.author_url
          : undefined,
      thumbnailUrl: safeThumb,
      mediaId: validation.mediaId,
      status: hasMetadata ? 'metadata-only' : 'integration-required',
      sourceNotice: hasMetadata
        ? 'Metadata retrieved via YouTube’s official oEmbed endpoint. Direct file downloads are not provided here because YouTube Terms of Service restrict third-party stream extraction. Creators can export their own uploads directly in YouTube Studio.'
        : 'YouTube link validated. Live oEmbed metadata could not be reached from this browser session. To inspect channel data programmatically, configure an authorized YouTube Data API v3 proxy.',
      integrationHint: INTEGRATION_CONFIG.youtubeEndpoint
        ? 'Configured proxy endpoint detected.'
        : 'Set VITE_YOUTUBE_API_ENDPOINT in your environment to connect an authorized YouTube Data API v3 backend proxy.',
      officialExportUrl: 'https://studio.youtube.com/',
      officialExportLabel: 'Open YouTube Studio',
      qualities: [],
      analyzedAt,
    };
  }

  // 3. TikTok (official public oEmbed when CORS permits)
  if (validation.platform === 'tiktok') {
    const oembedUrl = `https://www.tiktok.com/oembed?url=${encodeURIComponent(url)}`;
    const data = await fetchPlatformMetadata('tiktok', url, oembedUrl);
    const hasMetadata = Boolean(data && typeof data.title === 'string');
    const safeThumb =
      data && typeof data.thumbnail_url === 'string' && isSafeHttpUrl(data.thumbnail_url)
        ? data.thumbnail_url
        : undefined;

    return {
      id: generateId(),
      url,
      platform: 'tiktok',
      platformLabel: PLATFORM_LABELS.tiktok,
      title:
        hasMetadata && typeof data?.title === 'string'
          ? data.title
          : validation.mediaId
            ? `TikTok Video (${validation.mediaId})`
            : 'TikTok Video Link',
      author: hasMetadata && typeof data?.author_name === 'string' ? data.author_name : undefined,
      authorUrl:
        hasMetadata && typeof data?.author_url === 'string' && isSafeHttpUrl(data.author_url)
          ? data.author_url
          : undefined,
      thumbnailUrl: safeThumb,
      mediaId: validation.mediaId,
      status: hasMetadata ? 'metadata-only' : 'integration-required',
      sourceNotice: hasMetadata
        ? 'Public clip metadata loaded via TikTok’s official oEmbed endpoint. KhyaliClip does not bypass watermarks or platform download controls; save your own clips directly from the TikTok app or Creator Center.'
        : 'TikTok URL validated. Browser access to TikTok oEmbed requires a server-side proxy or approved TikTok Display API credentials. No unauthorized media files are generated.',
      integrationHint: INTEGRATION_CONFIG.tiktokEndpoint
        ? 'Configured TikTok proxy endpoint detected.'
        : 'Set VITE_TIKTOK_API_ENDPOINT to connect an approved TikTok Display API proxy for authorized creator media.',
      officialExportUrl: 'https://www.tiktok.com/tiktokstudio',
      officialExportLabel: 'Open TikTok Studio',
      qualities: [],
      analyzedAt,
    };
  }

  // 4. Facebook (official Meta oEmbed through the server-side Pages Function)
  if (validation.platform === 'facebook') {
    const data = await fetchPlatformMetadata('facebook', url);
    const hasMetadata = data?.status === 'metadata' && typeof data.title === 'string';
    const safeThumb =
      data && typeof data.thumbnail_url === 'string' && isSafeHttpUrl(data.thumbnail_url)
        ? data.thumbnail_url
        : undefined;

    return {
      id: generateId(),
      url,
      platform: 'facebook',
      platformLabel: PLATFORM_LABELS.facebook,
      title: hasMetadata ? String(data.title) : validation.mediaId ? `Facebook Video (${validation.mediaId})` : 'Facebook Video Link',
      author: hasMetadata && typeof data.author_name === 'string' ? data.author_name : undefined,
      authorUrl: hasMetadata && typeof data.author_url === 'string' && isSafeHttpUrl(data.author_url) ? data.author_url : undefined,
      thumbnailUrl: safeThumb,
      mediaId: validation.mediaId,
      status: hasMetadata ? 'metadata-only' : 'integration-required',
      sourceNotice: hasMetadata
        ? 'Public metadata retrieved through Meta’s official oEmbed service. Download options are shown only when Meta provides an authorized media file.'
        : typeof data?.message === 'string'
          ? data.message
          : 'Facebook link recognized. Configure Meta app credentials in Cloudflare Pages to enable official public oEmbed metadata. Private or restricted videos remain unavailable.',
      integrationHint: INTEGRATION_CONFIG.metaEndpoint
        ? 'Configured Meta proxy endpoint detected.'
        : 'Optional Cloudflare Pages secrets: META_APP_ID and META_APP_SECRET.',
      officialExportUrl: 'https://www.facebook.com/settings?tab=your_facebook_information',
      officialExportLabel: 'Facebook Download Tool',
      qualities: [],
      analyzedAt,
    };
  }

  // 5. Instagram (official Meta oEmbed through the server-side Pages Function)
  const data = await fetchPlatformMetadata('instagram', url);
  const hasMetadata = data?.status === 'metadata' && typeof data.title === 'string';
  const safeThumb =
    data && typeof data.thumbnail_url === 'string' && isSafeHttpUrl(data.thumbnail_url)
      ? data.thumbnail_url
      : undefined;

  return {
    id: generateId(),
    url,
    platform: 'instagram',
    platformLabel: PLATFORM_LABELS.instagram,
    title: hasMetadata ? String(data.title) : validation.mediaId ? `Instagram Media (${validation.mediaId})` : 'Instagram Video / Reel Link',
    author: hasMetadata && typeof data.author_name === 'string' ? data.author_name : undefined,
    authorUrl: hasMetadata && typeof data.author_url === 'string' && isSafeHttpUrl(data.author_url) ? data.author_url : undefined,
    thumbnailUrl: safeThumb,
    mediaId: validation.mediaId,
    status: hasMetadata ? 'metadata-only' : 'integration-required',
    sourceNotice: hasMetadata
      ? 'Public metadata retrieved through Meta’s official Instagram oEmbed service. Download options are shown only when an authorized media file is available.'
      : typeof data?.message === 'string'
        ? data.message
        : 'Instagram link recognized. Configure Meta app credentials in Cloudflare Pages to enable official public oEmbed metadata. Private profiles and restricted content remain unavailable.',
    integrationHint: INTEGRATION_CONFIG.metaEndpoint
      ? 'Configured Meta proxy endpoint detected.'
      : 'Optional Cloudflare Pages secrets: META_APP_ID and META_APP_SECRET.',
    officialExportUrl: 'https://accountscenter.instagram.com/info_and_permissions/',
    officialExportLabel: 'Instagram Data Export',
    qualities: [],
    analyzedAt,
  };
}