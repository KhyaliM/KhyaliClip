export type RoutePath =
  | '/'
  | '/youtube-tools'
  | '/tiktok-tools'
  | '/facebook-tools'
  | '/instagram-tools'
  | '/how-to-use'
  | '/about'
  | '/contact'
  | '/privacy-policy'
  | '/terms-of-service';

export type MediaPlatform =
  | 'youtube'
  | 'tiktok'
  | 'facebook'
  | 'instagram'
  | 'direct'
  | 'unknown';

export type ThemeMode = 'dark' | 'light';

export type AvailabilityStatus =
  | 'direct-authorized'
  | 'metadata-only'
  | 'integration-required'
  | 'sample-preview'
  | 'unsupported';

export interface QualityOption {
  id: string;
  label: string;
  resolution: string;
  format: string;
  fileSize?: string;
  downloadUrl?: string;
  authorized: boolean;
  note?: string;
}

export interface MediaAnalysisResult {
  id: string;
  url: string;
  platform: MediaPlatform;
  platformLabel: string;
  title: string;
  author?: string;
  authorUrl?: string;
  thumbnailUrl?: string;
  previewVideoUrl?: string;
  durationSeconds?: number;
  durationFormatted?: string;
  resolution?: string;
  aspectRatio?: string;
  mimeType?: string;
  fileSizeFormatted?: string;
  mediaId?: string;
  status: AvailabilityStatus;
  sourceNotice: string;
  integrationHint?: string;
  officialExportUrl?: string;
  officialExportLabel?: string;
  qualities: QualityOption[];
  analyzedAt: string;
  isDemoSample?: boolean;
}

export interface HistoryItem {
  id: string;
  url: string;
  platform: MediaPlatform;
  platformLabel: string;
  title: string;
  thumbnailUrl?: string;
  durationFormatted?: string;
  status: AvailabilityStatus;
  analyzedAt: string;
  actionType: 'analyzed' | 'downloaded' | 'copied';
}

export interface UserPreferences {
  theme: ThemeMode;
  autoSaveHistory: boolean;
  preferredQuality: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  description?: string;
}

export interface PlatformValidation {
  valid: boolean;
  normalizedUrl?: string;
  platform: MediaPlatform;
  platformLabel: string;
  mediaId?: string;
  error?: string;
}
