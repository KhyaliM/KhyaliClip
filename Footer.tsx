import React from 'react';
import { RoutePath } from '../types/media';
import { Logo } from './Logo';

interface FooterProps {
  onNavigate: (route: RoutePath) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const linkClass =
    'text-sm text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-sky-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded';

  const handleClick = (e: React.MouseEvent, route: RoutePath) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="mt-auto border-t border-slate-200 dark:border-[#162442] bg-white dark:bg-[#050912]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand summary */}
          <div className="md:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => handleClick(e, '/')}
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg"
            >
              <Logo />
            </a>
            <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
              Your Media. Your Choice.
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-xs">
              A privacy-first web utility for inspecting authorized video links, reviewing metadata, and organizing your own media responsibly.
            </p>
          </div>

          {/* Platform Tools */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Platform Tools</h2>
            <ul className="space-y-2.5">
              <li>
                <a href="/youtube-tools" onClick={(e) => handleClick(e, '/youtube-tools')} className={linkClass}>
                  YouTube Tools
                </a>
              </li>
              <li>
                <a href="/tiktok-tools" onClick={(e) => handleClick(e, '/tiktok-tools')} className={linkClass}>
                  TikTok Tools
                </a>
              </li>
              <li>
                <a href="/facebook-tools" onClick={(e) => handleClick(e, '/facebook-tools')} className={linkClass}>
                  Facebook Tools
                </a>
              </li>
              <li>
                <a href="/instagram-tools" onClick={(e) => handleClick(e, '/instagram-tools')} className={linkClass}>
                  Instagram Tools
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="md:col-span-2 space-y-3">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Company</h2>
            <ul className="space-y-2.5">
              <li>
                <a href="/how-to-use" onClick={(e) => handleClick(e, '/how-to-use')} className={linkClass}>
                  How to Use
                </a>
              </li>
              <li>
                <a href="/about" onClick={(e) => handleClick(e, '/about')} className={linkClass}>
                  About
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => handleClick(e, '/contact')} className={linkClass}>
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Legal & Compliance</h2>
            <ul className="space-y-2.5">
              <li>
                <a href="/privacy-policy" onClick={(e) => handleClick(e, '/privacy-policy')} className={linkClass}>
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms-of-service" onClick={(e) => handleClick(e, '/terms-of-service')} className={linkClass}>
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Sitemap XML
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-[#162442] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} KhyaliClip. All rights reserved.</p>
          <p className="max-w-xl sm:text-right leading-relaxed">
            KhyaliClip only supports authorized media links and official platform export workflows. Users are responsible for respecting copyright and platform terms.
          </p>
        </div>
      </div>
    </footer>
  );
};
