# KhyaliClip

**Your Media. Your Choice.**

KhyaliClip is a responsive, single-page React + TypeScript media link checker for inspecting direct video files and reading public metadata through official platform oEmbed services. Direct-file downloads are enabled only after browser playback and metadata inspection succeed.

> **Compliance Notice:** KhyaliClip respects platform terms of service, copyright law, and access controls. It never bypasses DRM, login walls, private streams, or platform restrictions. Download options appear only for authorized direct media URLs or officially permitted integrations where you hold permission to save the file.

## Features

- **Video Link Analyzer:** Strict URL validation, automatic platform detection (YouTube, TikTok, Facebook, Instagram, Direct Video URLs), live browser metadata inspection for direct videos, and authorized oEmbed metadata lookup where supported.
- **Direct Media Support:** Preview and save `.mp4`, `.webm`, `.mov`, `.m4v`, and `.ogv` files you own or are permitted to download. The browser reports the actual source dimensions and duration when the host permits inspection; inaccessible files do not receive invented qualities or download buttons.
- **Single-page workflow:** Paste a supported link, identify the platform, inspect the metadata result, and follow an official creator export route where available.
- **Local Privacy-First Storage:** Analysis history, filters, and light/dark theme preferences are saved strictly in browser `localStorage` with one-click clear history.
- **SEO & Accessibility Ready:** Dynamic per-page titles and meta descriptions, Open Graph/Twitter cards, JSON-LD structured data, `sitemap.xml`, `robots.txt`, semantic landmarks, keyboard focus rings, and WCAG-compliant contrast.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

Type check:

```bash
npm run lint
```

## Official API Integration Placeholders

KhyaliClip runs completely free on the frontend without paid APIs or subscriptions. Cloudflare Pages Functions provide a same-origin server-side metadata proxy for official public oEmbed endpoints. YouTube and TikTok public oEmbed can work without credentials. Facebook and Instagram official oEmbed require Meta app credentials. This proxy returns metadata only; it does not extract platform video streams.

For Facebook and Instagram public oEmbed metadata, add these in Cloudflare Pages → Settings → Variables and Secrets (use a secret for the app secret):

- `META_APP_ID`: your Meta developer app ID.
- `META_APP_SECRET`: your Meta developer app secret (store as a secret; never expose it in frontend `VITE_*` variables).

The Pages Function at `functions/api/metadata.js` calls official oEmbed endpoints only. Without Meta credentials, Facebook and Instagram links are still recognized, but their public metadata will report that configuration is required. YouTube and TikTok public oEmbed lookups need no credentials. None of these APIs provides arbitrary third-party video download streams; official platform restrictions remain in place.

## Deploy Free on GitHub + Cloudflare Pages

1. Push this repository to GitHub.
2. Open the [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select your repository and configure:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Click **Save and Deploy**.

SPA routing (`public/_redirects`) and security headers (`public/_headers`) are already included for Cloudflare Pages. After deployment, update the domain inside `public/sitemap.xml` and `public/robots.txt` to match your live URL.

## Project Structure

```
public/
  _headers          Security headers for Cloudflare Pages
  _redirects        SPA routing fallback
  robots.txt        Search crawler rules
  sitemap.xml       All route entries
src/
  components/       Reusable UI, pages, analyzer, history drawer, navbar, footer
  data/             Original content, platform guides, FAQs, legal copy
  services/         URL validation, media analyzer, localStorage persistence
  types/            TypeScript interfaces & route definitions
```
