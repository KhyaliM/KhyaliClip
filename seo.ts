import { useEffect } from 'react';
import { RoutePath } from '../types/media';

interface PageSeoMeta {
  title: string;
  description: string;
}

export const ROUTE_SEO: Record<RoutePath, PageSeoMeta> = {
  '/': {
    title: 'KhyaliClip – Download and Manage Your Media',
    description:
      'Inspect, preview, and manage authorized video links from YouTube, TikTok, Facebook, Instagram, and direct media URLs with KhyaliClip.',
  },
  '/youtube-tools': {
    title: 'YouTube Tools – Metadata Inspector & Export Guide | KhyaliClip',
    description:
      'Validate YouTube links, read authorized oEmbed titles and thumbnails, and learn official ways to export your own videos from YouTube Studio.',
  },
  '/tiktok-tools': {
    title: 'TikTok Tools – Link Validator & Creator Guide | KhyaliClip',
    description:
      'Check TikTok video URLs, review authorized oEmbed integration options, and manage your own clips responsibly with KhyaliClip.',
  },
  '/facebook-tools': {
    title: 'Facebook Tools – Video Link Analyzer & Meta API Guide | KhyaliClip',
    description:
      'Validate Facebook video and Reel URLs, review Meta Graph API requirements, and export your own uploaded videos safely.',
  },
  '/instagram-tools': {
    title: 'Instagram Tools – Reel Inspector & Creator Export | KhyaliClip',
    description:
      'Inspect Instagram Reel and video links, review official Instagram Graph API integration details, and back up your own content securely.',
  },
  '/how-to-use': {
    title: 'How to Use KhyaliClip – Step-by-Step Media Guide',
    description:
      'Learn how to paste, analyze, preview, and organize authorized direct video links and social metadata using KhyaliClip.',
  },
  '/about': {
    title: 'About KhyaliClip – Privacy-First Media Management',
    description:
      'Discover the mission behind KhyaliClip, our commitment to compliant official integrations, and how local-first browser storage protects your privacy.',
  },
  '/contact': {
    title: 'Contact Us – Support & Integration Inquiries | KhyaliClip',
    description:
      'Reach the KhyaliClip team for technical support, compliance questions, or authorized platform integration guidance.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy – Local Storage & Data Practices | KhyaliClip',
    description:
      'Read how KhyaliClip handles URLs, browser local storage, theme preferences, and third-party oEmbed requests.',
  },
  '/terms-of-service': {
    title: 'Terms of Service – Authorized Media Use | KhyaliClip',
    description:
      'Review the KhyaliClip terms of service, acceptable use standards, intellectual property responsibilities, and platform compliance rules.',
  },
};

function updateMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function usePageSeo(route: RoutePath) {
  useEffect(() => {
    const meta = ROUTE_SEO[route] || ROUTE_SEO['/'];
    document.title = meta.title;
    updateMetaTag('meta[name="description"]', 'name', 'description', meta.description);
    updateMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
    updateMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
    updateMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    updateMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);

    const canonicalUrl = `${window.location.origin}${route === '/' ? '/' : route}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
    updateMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  }, [route]);
}
