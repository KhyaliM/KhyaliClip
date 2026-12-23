import { useCallback, useEffect, useState } from 'react';
import {
  HistoryItem,
  MediaAnalysisResult,
  RoutePath,
  ThemeMode,
  ToastMessage,
} from './types/media';
import { PLATFORM_GUIDES } from './data/siteContent';
import {
  clearHistoryStorage,
  loadHistory,
  loadPreferences,
  prependHistoryItem,
  removeHistoryItem,
  savePreferences,
} from './services/storage';
import { usePageSeo } from './services/seo';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HistoryDrawer } from './components/HistoryDrawer';
import { ToastContainer } from './components/ToastContainer';
import { HomePage } from './components/HomePage';
import { PlatformToolPage } from './components/PlatformToolPage';
import { HowToUsePage } from './components/HowToUsePage';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { LegalPage } from './components/LegalPage';

const VALID_ROUTES: RoutePath[] = [
  '/',
  '/youtube-tools',
  '/tiktok-tools',
  '/facebook-tools',
  '/instagram-tools',
  '/how-to-use',
  '/about',
  '/contact',
  '/privacy-policy',
  '/terms-of-service',
];

function resolveRouteFromLocation(): RoutePath {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  return VALID_ROUTES.includes(path as RoutePath) ? (path as RoutePath) : '/';
}

export default function App() {
  const [route, setRoute] = useState<RoutePath>(() => resolveRouteFromLocation());
  const [theme, setTheme] = useState<ThemeMode>(() => loadPreferences().theme);
  const [history, setHistory] = useState<HistoryItem[]>(() => loadHistory());
  const [historyOpen, setHistoryOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [pendingAnalyzeUrl, setPendingAnalyzeUrl] = useState('');

  usePageSeo(route);

  // Sync Tailwind .dark class and meta theme-color with user preference
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const metaTheme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#060B16' : '#F8FAFC');
    }
    savePreferences({ ...loadPreferences(), theme });
  }, [theme]);

  // Listen for browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRouteFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((nextRoute: RoutePath) => {
    if (nextRoute !== window.location.pathname) {
      window.history.pushState({}, '', nextRoute);
    }
    setRoute(nextRoute);
    setPendingAnalyzeUrl('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    (toast: Omit<ToastMessage, 'id'>) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { ...toast, id }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 4200);
    },
    [dismissToast]
  );

  const handleSaveResult = useCallback(
    (result: MediaAnalysisResult, actionType: 'analyzed' | 'downloaded' | 'copied' = 'analyzed') => {
      if (result.isDemoSample) return;
      const entry: HistoryItem = {
        id: result.id,
        url: result.url,
        platform: result.platform,
        platformLabel: result.platformLabel,
        title: result.title,
        thumbnailUrl: result.thumbnailUrl,
        durationFormatted: result.durationFormatted,
        status: result.status,
        analyzedAt: new Date().toISOString(),
        actionType,
      };
      setHistory((prev) => prependHistoryItem(prev, entry));
    },
    []
  );

  const handleReanalyze = useCallback((url: string) => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
      setRoute('/');
    }
    setPendingAnalyzeUrl(url);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCopyHistoryUrl = useCallback(
    async (url: string) => {
      try {
        await navigator.clipboard.writeText(url);
        notify({ type: 'success', title: 'Link copied to clipboard' });
      } catch {
        notify({ type: 'error', title: 'Could not copy link automatically' });
      }
    },
    [notify]
  );

  const handleRemoveHistoryItem = useCallback(
    (id: string) => {
      setHistory((prev) => removeHistoryItem(prev, id));
      notify({ type: 'info', title: 'Entry removed from history' });
    },
    [notify]
  );

  const handleClearHistory = useCallback(() => {
    clearHistoryStorage();
    setHistory([]);
    notify({ type: 'info', title: 'History cleared' });
  }, [notify]);

  const renderPage = () => {
    switch (route) {
      case '/youtube-tools':
        return (
          <PlatformToolPage
            guide={PLATFORM_GUIDES.youtube}
            initialAnalyzerUrl={pendingAnalyzeUrl}
            onNavigate={navigate}
            onResultSaved={handleSaveResult}
            onNotify={notify}
          />
        );
      case '/tiktok-tools':
        return (
          <PlatformToolPage
            guide={PLATFORM_GUIDES.tiktok}
            initialAnalyzerUrl={pendingAnalyzeUrl}
            onNavigate={navigate}
            onResultSaved={handleSaveResult}
            onNotify={notify}
          />
        );
      case '/facebook-tools':
        return (
          <PlatformToolPage
            guide={PLATFORM_GUIDES.facebook}
            initialAnalyzerUrl={pendingAnalyzeUrl}
            onNavigate={navigate}
            onResultSaved={handleSaveResult}
            onNotify={notify}
          />
        );
      case '/instagram-tools':
        return (
          <PlatformToolPage
            guide={PLATFORM_GUIDES.instagram}
            initialAnalyzerUrl={pendingAnalyzeUrl}
            onNavigate={navigate}
            onResultSaved={handleSaveResult}
            onNotify={notify}
          />
        );
      case '/how-to-use':
        return <HowToUsePage onNavigate={navigate} />;
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/contact':
        return <ContactPage onNotify={notify} />;
      case '/privacy-policy':
        return <LegalPage variant="privacy" onNavigate={navigate} />;
      case '/terms-of-service':
        return <LegalPage variant="terms" onNavigate={navigate} />;
      case '/':
      default:
        return (
          <HomePage
            initialAnalyzerUrl={pendingAnalyzeUrl}
            onNavigate={navigate}
            onResultSaved={handleSaveResult}
            onNotify={notify}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#060B16] dark:text-slate-100 transition-colors duration-150">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar
        currentRoute={route}
        onNavigate={navigate}
        theme={theme}
        onToggleTheme={toggleTheme}
        historyCount={history.length}
        onOpenHistory={() => setHistoryOpen(true)}
      />

      <main id="main-content" className="flex-1 w-full">
        {renderPage()}
      </main>

      <Footer onNavigate={navigate} />

      <HistoryDrawer
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
        items={history}
        onReanalyze={handleReanalyze}
        onCopyUrl={handleCopyHistoryUrl}
        onRemoveItem={handleRemoveHistoryItem}
        onClearAll={handleClearHistory}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
