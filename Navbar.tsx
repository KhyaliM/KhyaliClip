import React, { useEffect, useState } from 'react';
import { History, Menu, Moon, Sun, X } from 'lucide-react';
import { RoutePath, ThemeMode } from '../types/media';
import { Logo } from './Logo';

interface NavbarProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  historyCount: number;
  onOpenHistory: () => void;
}

const PRIMARY_NAV_LINKS: { label: string; route: RoutePath }[] = [
  { label: 'Home', route: '/' },
  { label: 'YouTube', route: '/youtube-tools' },
  { label: 'TikTok', route: '/tiktok-tools' },
  { label: 'Facebook', route: '/facebook-tools' },
  { label: 'Instagram', route: '/instagram-tools' },
];

const MOBILE_SECONDARY_LINKS: { label: string; route: RoutePath }[] = [
  { label: 'How to Use', route: '/how-to-use' },
  { label: 'About Us', route: '/about' },
  { label: 'Contact Us', route: '/contact' },
  { label: 'Privacy Policy', route: '/privacy-policy' },
  { label: 'Terms of Service', route: '/terms-of-service' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  theme,
  onToggleTheme,
  historyCount,
  onOpenHistory,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentRoute]);

  const handleLinkClick = (e: React.MouseEvent, route: RoutePath) => {
    e.preventDefault();
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 h-16 w-full border-b border-slate-200/80 dark:border-[#162442] bg-white/90 dark:bg-[#060B16]/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg"
          aria-label="KhyaliClip Home"
        >
          <Logo />
        </a>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 lg:gap-7">
          {PRIMARY_NAV_LINKS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => handleLinkClick(e, item.route)}
                className={`relative text-sm font-medium whitespace-nowrap shrink-0 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded ${
                  isActive
                    ? 'text-blue-600 dark:text-sky-400'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute left-0 right-0 -bottom-[1px] h-[2px] rounded-full bg-blue-600 dark:bg-sky-400"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Actions (Theme toggle + History button on desktop, Menu on mobile) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:text-slate-950 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-[#101B33] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
          </button>

          <button
            type="button"
            onClick={onOpenHistory}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 px-3.5 sm:px-4 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#060B16]"
            aria-label={`Open link history (${historyCount} items)`}
          >
            <History className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>History</span>
            {historyCount > 0 && (
              <span className="tabular-nums text-xs opacity-90">({historyCount})</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-[#101B33] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile navigation drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-panel"
          className="md:hidden animate-kc-in border-b border-slate-200 dark:border-[#1E2F52] bg-white dark:bg-[#0A1120] shadow-xl shadow-slate-900/10 dark:shadow-black/50"
        >
          <nav aria-label="Mobile navigation" className="mx-auto max-w-6xl px-4 py-4 space-y-5">
            <div>
              <p className="px-3 mb-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                Tools
              </p>
              <ul className="space-y-1">
                {PRIMARY_NAV_LINKS.map((item) => {
                  const isActive = currentRoute === item.route;
                  return (
                    <li key={item.route}>
                      <a
                        href={item.route}
                        onClick={(e) => handleLinkClick(e, item.route)}
                        className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-sky-300'
                            : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-[#101B33]'
                        }`}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="border-t border-slate-200 dark:border-[#162442] pt-4">
              <p className="px-3 mb-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                Resources & Legal
              </p>
              <ul className="grid grid-cols-2 gap-1">
                {MOBILE_SECONDARY_LINKS.map((item) => {
                  const isActive = currentRoute === item.route;
                  return (
                    <li key={item.route}>
                      <a
                        href={item.route}
                        onClick={(e) => handleLinkClick(e, item.route)}
                        className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm transition-colors ${
                          isActive
                            ? 'bg-blue-50 text-blue-700 font-medium dark:bg-blue-500/15 dark:text-sky-300'
                            : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-[#101B33]'
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
