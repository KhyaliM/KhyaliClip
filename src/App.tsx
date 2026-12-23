import { useCallback, useState } from 'react';
import { AnalyzerWidget } from './components/AnalyzerWidget';
import { ToastContainer } from './components/ToastContainer';
import { MediaAnalysisResult, ToastMessage } from './types/media';

export default function App() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const notify = useCallback((toast: Omit<ToastMessage, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((current) => [...current.slice(-2), { ...toast, id }]);
    window.setTimeout(() => {
      setToasts((current) => current.filter((item) => item.id !== id));
    }, 4200);
  }, []);

  const handleResultSaved = useCallback((_result: MediaAnalysisResult) => {
    // History is intentionally omitted from the single-screen downloader.
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((current) => current.filter((item) => item.id !== id));
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#060B16] text-slate-100 px-4 py-10">
      <main className="w-full max-w-3xl">
        <header className="text-center mb-8">
          <div className="inline-flex items-center justify-center gap-3 mb-3">
            <div className="h-11 w-11 rounded-xl bg-blue-600 flex items-center justify-center text-white text-xl font-black">K</div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">KhyaliClip</h1>
          </div>
          <p className="text-sm sm:text-base text-slate-400">Your Media. Your Choice.</p>
        </header>

        <AnalyzerWidget
          placeholder="Paste a video URL here..."
          onResultSaved={handleResultSaved}
          onNotify={notify}
        />

        <p className="mt-6 text-center text-xs text-slate-500">
          Downloads are available only for direct media links you own or are authorized to save. Platform restrictions are respected.
        </p>
      </main>
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
