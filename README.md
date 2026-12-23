# KhyaliClip

**Your Media. Your Choice.**

KhyaliClip is a responsive React + TypeScript media link analyzer and creator workflow platform designed for inspecting, previewing, and organizing authorized video links from direct media URLs and official platform integrations.

> **Compliance Notice:** KhyaliClip respects platform terms of service, copyright law, and access controls. It never bypasses DRM, login walls, private streams, or platform restrictions. Download options appear only for authorized direct media URLs or officially permitted integrations where you hold permission to save the file.

## Features

- **Video Link Analyzer:** Strict URL validation, automatic platform detection (YouTube, TikTok, Facebook, Instagram, Direct Video URLs), live browser metadata inspection for direct videos, and authorized oEmbed metadata lookup where supported.
- **Direct Media Support:** Preview and save `.mp4`, `.webm`, `.mov`, `.m4v`, and `.ogv` files you own or are permitted to download, displaying real duration and resolution read directly from the media stream.
- **10 Complete Pages:** Home, YouTube Tools, TikTok Tools, Facebook Tools, Instagram Tools, How to Use, About Us, Contact Us, Privacy Policy, and Terms of Service.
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

KhyaliClip runs completely free on the frontend without paid APIs or subscriptions. Public oEmbed lookup is attempted directly for supported links when CORS allows.

To connect authorized creator APIs in production (for your own videos or apps with approved platform access):

1. Copy `.env.example` to `.env` for local development.
2. Never place private OAuth client secrets inside `VITE_*` variables (they are bundled into browser code).
3. Proxy authenticated calls through a **Cloudflare Pages Function** (`/functions/api/*`) or serverless endpoint and set the endpoint URL in:
   - `VITE_YOUTUBE_API_ENDPOINT` (YouTube Data API v3)
   - `VITE_TIKTOK_API_ENDPOINT` (TikTok Display API)
   - `VITE_META_API_ENDPOINT` (Meta Graph API for Facebook & Instagram)
   - `VITE_CONTACT_FORM_ENDPOINT` (optional form handler)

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
