import { MediaPlatform, RoutePath } from '../types/media';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FeatureItem {
  number: string;
  title: string;
  description: string;
  detail: string;
  span?: 'wide' | 'normal';
}

export interface PlatformGuideData {
  platform: Exclude<MediaPlatform, 'direct' | 'unknown'>;
  route: RoutePath;
  name: string;
  headline: string;
  subtitle: string;
  placeholderUrl: string;
  integrationMode: string;
  envKeyName: string;
  officialExportUrl: string;
  officialExportLabel: string;
  overview: string;
  supportedFormats: { label: string; aspect: string; notes: string }[];
  creatorSteps: { title: string; detail: string }[];
  complianceNotes: string[];
  faqs: FaqItem[];
}

export const HOME_FEATURES: FeatureItem[] = [
  {
    number: '01',
    title: 'Authorized Link Inspection',
    description:
      'Validate HTTP/HTTPS links instantly, detect the source platform automatically, and inspect real dimensions and duration from direct media files right in your browser.',
    detail: 'Supports .mp4, .webm, .mov, .m4v, .ogv plus oEmbed metadata lookup.',
    span: 'wide',
  },
  {
    number: '02',
    title: 'Official API Architecture',
    description:
      'Built cleanly around public oEmbed and documented server-proxy placeholders so you never risk scraping blocks or credential leaks.',
    detail: 'Zero secret keys exposed in frontend bundles.',
    span: 'normal',
  },
  {
    number: '03',
    title: 'Privacy-First Local History',
    description:
      'Every analyzed URL, quick note, and theme choice stays strictly inside your browser’s local storage. Export links again or clear your history in one click.',
    detail: 'No accounts, no tracking cookies, no cloud lock-in.',
    span: 'normal',
  },
  {
    number: '04',
    title: 'Quality Transparency',
    description:
      'Resolution tiers such as 144p, 360p, 480p, 720p, and 1080p appear only when genuinely supplied by an authorized media source—never fabricated.',
    detail: 'Honest availability indicators on every link.',
    span: 'wide',
  },
];

export const HOW_TO_STEPS = [
  {
    number: '01',
    title: 'Copy an authorized video link',
    description:
      'Start with a direct video URL you own or have permission to save, or copy a public post link from YouTube, TikTok, Facebook, or Instagram to inspect metadata.',
  },
  {
    number: '02',
    title: 'Paste and analyze in KhyaliClip',
    description:
      'Use the Paste Link button or enter the URL directly, then select Analyze. KhyaliClip checks link safety, detects the platform, and loads available metadata.',
  },
  {
    number: '03',
    title: 'Preview, copy, or save legally',
    description:
      'Review real duration, resolution, and thumbnails. Authorized direct files include a save option; social links point you to official creator export tools.',
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'Does KhyaliClip download every video from YouTube, TikTok, Facebook, or Instagram?',
    answer:
      'No. KhyaliClip respects platform terms of service, copyright law, and access controls. Direct downloads are provided only for authorized direct media URLs (.mp4, .webm, .mov, .m4v, .ogv) or officially connected creator APIs where you have permission to save the file.',
  },
  {
    question: 'How do I download my own videos from social platforms?',
    answer:
      'Each platform provides an official export option: YouTube Studio for YouTube uploads, TikTok Studio or app settings for TikTok clips, Facebook’s Download Your Information tool, and Instagram Accounts Center. KhyaliClip links directly to these official creator tools.',
  },
  {
    question: 'Why do quality options like 720p or 1080p only appear sometimes?',
    answer:
      'Quality choices are displayed only when the authorized media source actually supplies those files. Direct video files usually expose their single original resolution, while sample previews illustrate multi-tier layouts clearly labeled as demos.',
  },
  {
    question: 'Is KhyaliClip free to use? Do I need an account or API key?',
    answer:
      'Yes, the core website runs completely free in your browser with no account, subscription, or payment details required. Optional API environment placeholders are included only for developers connecting approved server proxies.',
  },
  {
    question: 'Where is my link history stored?',
    answer:
      'Your analyzed link history, platform filters, and light/dark theme preferences are saved exclusively in your own browser’s localStorage. You can remove individual entries or clear the entire history at any time.',
  },
  {
    question: 'Does KhyaliClip bypass DRM, logins, or private videos?',
    answer:
      'Never. KhyaliClip refuses to circumvent DRM, paywalls, authentication barriers, watermarks, or privacy settings. Always ensure you hold rights or permission before downloading any media.',
  },
];

export const PLATFORM_GUIDES: Record<Exclude<MediaPlatform, 'direct' | 'unknown'>, PlatformGuideData> = {
  youtube: {
    platform: 'youtube',
    route: '/youtube-tools',
    name: 'YouTube Tools',
    headline: 'YouTube Link Inspector & Creator Export Guide',
    subtitle:
      'Validate YouTube watch URLs, Shorts, and youtu.be links, retrieve public metadata through official oEmbed, and manage your own channel exports cleanly.',
    placeholderUrl: 'https://www.youtube.com/watch?v=...',
    integrationMode: 'Official YouTube oEmbed (public metadata)',
    envKeyName: 'VITE_YOUTUBE_API_ENDPOINT',
    officialExportUrl: 'https://studio.youtube.com/',
    officialExportLabel: 'Open YouTube Studio',
    overview:
      'YouTube supports retrieving public video titles, channel names, and preview thumbnails using its official oEmbed specification. Because YouTube Terms of Service prohibit unauthorized stream ripping, KhyaliClip focuses on clean link validation, metadata organization, and guiding creators directly to YouTube Studio to download their own uploads.',
    supportedFormats: [
      { label: 'Standard Watch URL', aspect: '16:9 / adaptive', notes: 'youtube.com/watch?v=ID — extracts ID and thumbnail.' },
      { label: 'YouTube Shorts', aspect: '9:16 vertical', notes: 'youtube.com/shorts/ID — recognized and categorized.' },
      { label: 'Shortened Share Link', aspect: 'Matches source', notes: 'youtu.be/ID — normalized cleanly for history.' },
      { label: 'Embedded Player Link', aspect: '16:9 standard', notes: 'youtube.com/embed/ID — safely validated.' },
    ],
    creatorSteps: [
      {
        title: 'Sign in to YouTube Studio',
        detail: 'Open studio.youtube.com using the Google account that owns the channel.',
      },
      {
        title: 'Locate your uploaded video',
        detail: 'Choose Content from the left sidebar and locate the video or Short you want to archive.',
      },
      {
        title: 'Use the official Download menu',
        detail: 'Click the three-dot options menu beside your video and select Download to save an official MP4 copy (up to 720p direct export or full quality via Google Takeout).',
      },
    ],
    complianceNotes: [
      'Direct stream extraction from third-party YouTube URLs is intentionally disabled.',
      'For developers building custom dashboards, route YouTube Data API v3 calls through a secure backend proxy using VITE_YOUTUBE_API_ENDPOINT.',
      'Creators archiving original uncompressed masters should use Google Takeout or local project backups.',
    ],
    faqs: [
      {
        question: 'Why does YouTube only show title, author, and thumbnail here?',
        answer:
          'Those are the fields provided by YouTube’s official public oEmbed endpoint. Duration, tags, and statistics require an authorized YouTube Data API v3 key configured through a server proxy.',
      },
      {
        question: 'Can I download a Creative Commons YouTube video directly here?',
        answer:
          'Even for Creative Commons content, YouTube’s Terms of Service restrict third-party downloaders unless an explicit download link is provided by the creator or YouTube itself. Use direct authorized host links (like Archive.org MP4 URLs) in KhyaliClip.',
      },
    ],
  },
  tiktok: {
    platform: 'tiktok',
    route: '/tiktok-tools',
    name: 'TikTok Tools',
    headline: 'TikTok Link Validator & Creator Workflow',
    subtitle:
      'Inspect public TikTok clip URLs, verify link integrity for publishing checklists, and manage authorized Display API integrations without violating platform controls.',
    placeholderUrl: 'https://www.tiktok.com/@creator/video/...',
    integrationMode: 'Official TikTok oEmbed / Display API placeholder',
    envKeyName: 'VITE_TIKTOK_API_ENDPOINT',
    officialExportUrl: 'https://www.tiktok.com/tiktokstudio',
    officialExportLabel: 'Open TikTok Studio',
    overview:
      'KhyaliClip validates both full TikTok video URLs and short share links while respecting creator attribution and watermark protections. Where browser CORS rules allow, official TikTok oEmbed metadata is fetched; for full creator library access, attach an approved TikTok Display API backend proxy.',
    supportedFormats: [
      { label: 'Full Video URL', aspect: '9:16 vertical', notes: 'tiktok.com/@user/video/ID — extracts numeric clip ID.' },
      { label: 'Mobile Share Link', aspect: '9:16 vertical', notes: 'vm.tiktok.com / vt.tiktok.com — validated for format.' },
      { label: 'Photo / Carousel Post', aspect: 'Variable', notes: 'Recognized as TikTok domain; metadata requires API proxy.' },
    ],
    creatorSteps: [
      {
        title: 'Save before publishing or from your profile',
        detail: 'Enable “Save to device” in TikTok’s posting options so you always retain an original high-resolution master.',
      },
      {
        title: 'Download published clips inside TikTok',
        detail: 'Open your own clip, tap the Share arrow, and select Save video when downloading is enabled on your account.',
      },
      {
        title: 'Export account archives officially',
        detail: 'Use Settings and privacy → Account → Download your data to request a complete archive of your TikTok videos.',
      },
    ],
    complianceNotes: [
      'KhyaliClip never strips watermarks or bypasses a creator’s “Allow downloads” setting.',
      'Browser CORS restrictions often block direct frontend calls to TikTok oEmbed; production deployments should proxy requests via Cloudflare Pages Functions.',
      'Private accounts and friends-only clips are never accessed.',
    ],
    faqs: [
      {
        question: 'Can KhyaliClip remove TikTok watermarks?',
        answer:
          'No. Watermarks preserve creator attribution under TikTok’s platform rules. Creators should keep local project exports before uploading if they need clean archival copies.',
      },
      {
        question: 'Why did my TikTok link show integration required?',
        answer:
          'TikTok often restricts direct browser-origin oEmbed requests. Adding a small server-side proxy in VITE_TIKTOK_API_ENDPOINT resolves public metadata cleanly.',
      },
    ],
  },
  facebook: {
    platform: 'facebook',
    route: '/facebook-tools',
    name: 'Facebook Tools',
    headline: 'Facebook Video & Reel Link Analyzer',
    subtitle:
      'Validate Facebook Watch, Reel, and share URLs, understand Meta Graph API requirements, and use official Facebook export steps for your own content.',
    placeholderUrl: 'https://www.facebook.com/reel/...',
    integrationMode: 'Meta Graph API (server proxy placeholder)',
    envKeyName: 'VITE_META_API_ENDPOINT',
    officialExportUrl: 'https://www.facebook.com/settings?tab=your_facebook_information',
    officialExportLabel: 'Open Facebook Data Tool',
    overview:
      'Facebook videos and Reels are governed by Meta’s authentication and oEmbed Read review policies. Because login-gated pages and private groups cannot be inspected anonymously, KhyaliClip validates Facebook links locally and prepares a clean server-proxy slot for authorized Meta Graph API tokens.',
    supportedFormats: [
      { label: 'Facebook Reels', aspect: '9:16 vertical', notes: 'facebook.com/reel/ID — extracts Reel identifier.' },
      { label: 'Page Video Post', aspect: '16:9 / 4:5 / 1:1', notes: 'facebook.com/page/videos/ID — validated cleanly.' },
      { label: 'Facebook Watch / fb.watch', aspect: 'Adaptive', notes: 'watch?v=ID and fb.watch shortlinks recognized.' },
    ],
    creatorSteps: [
      {
        title: 'Open your video on Facebook',
        detail: 'Navigate to your own profile, Page, or Meta Business Suite Content Library.',
      },
      {
        title: 'Use native Download options',
        detail: 'Click the three-dot menu on your uploaded video and select Download video when available for your Page role.',
      },
      {
        title: 'Request a full media archive',
        detail: 'For bulk backups, open Settings → Accounts Center → Your information and permissions → Download your information.',
      },
    ],
    complianceNotes: [
      'Meta requires an approved App ID and access token for programmatic oEmbed metadata.',
      'Private groups, friend-only timelines, and DRM-protected livestreams are strictly excluded.',
      'Never embed Meta App Secrets inside client-side Vite environment variables.',
    ],
    faqs: [
      {
        question: 'Why does Facebook not load a thumbnail automatically?',
        answer:
          'Meta deprecated unauthenticated oEmbed access. Connecting a reviewed Meta App through VITE_META_API_ENDPOINT enables authorized metadata responses.',
      },
      {
        question: 'Can I save a Reel I uploaded to my own Facebook Page?',
        answer:
          'Yes—directly inside Meta Business Suite or your Facebook Page Video Library without needing third-party extraction.',
      },
    ],
  },
  instagram: {
    platform: 'instagram',
    route: '/instagram-tools',
    name: 'Instagram Tools',
    headline: 'Instagram Reel & Video Link Manager',
    subtitle:
      'Validate Instagram Reel, TV, and video post links, organize authorized campaign URLs in local history, and follow official Meta export workflows.',
    placeholderUrl: 'https://www.instagram.com/reel/...',
    integrationMode: 'Meta Instagram Graph API (server proxy placeholder)',
    envKeyName: 'VITE_META_API_ENDPOINT',
    officialExportUrl: 'https://accountscenter.instagram.com/info_and_permissions/',
    officialExportLabel: 'Open Instagram Export',
    overview:
      'Instagram requires authenticated Meta Graph API permissions for retrieving media metadata or managing creator-owned Reels. KhyaliClip keeps your Instagram workflow honest and organized—validating URLs, storing reference history privately in your browser, and documenting the exact integration path for Business or Creator accounts.',
    supportedFormats: [
      { label: 'Instagram Reels', aspect: '9:16 vertical', notes: 'instagram.com/reel/CODE — extracts shortcode.' },
      { label: 'Feed Video Post', aspect: '4:5 / 1:1 / 16:9', notes: 'instagram.com/p/CODE — validated and categorized.' },
      { label: 'Long-Form Video (TV)', aspect: '16:9 / 9:16', notes: 'instagram.com/tv/CODE — recognized cleanly.' },
    ],
    creatorSteps: [
      {
        title: 'Save Reels before posting',
        detail: 'In the Instagram app, toggle Settings → Archiving and downloading → Save original photos / Reels to camera roll.',
      },
      {
        title: 'Download your own Reel',
        detail: 'Open your published Reel, tap the three-dot menu, and select Download when permitted by audio licensing.',
      },
      {
        title: 'Use Meta Accounts Center',
        detail: 'Visit Accounts Center → Your information and permissions to request a complete downloadable archive of your Instagram media.',
      },
    ],
    complianceNotes: [
      'Private accounts, Close Friends Stories, and expiring messages are never accessed.',
      'Licensed background audio tracks may limit official export availability inside Instagram.',
      'Use official Meta Graph API tokens strictly on the server side via VITE_META_API_ENDPOINT.',
    ],
    faqs: [
      {
        question: 'Can I paste Instagram Stories links into KhyaliClip?',
        answer:
          'You can validate the URL format, but Stories require authenticated session access and are never scraped or bypassed by KhyaliClip.',
      },
      {
        question: 'What if I want to connect my Instagram Business account?',
        answer:
          'Create a Meta Developer app with Instagram Graph API access, deploy a secure token proxy on Cloudflare Pages Functions, and point VITE_META_API_ENDPOINT to that endpoint.',
      },
    ],
  },
};
