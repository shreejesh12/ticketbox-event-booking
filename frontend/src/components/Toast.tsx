import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

type ToastTone = 'success' | 'error' | 'info';

interface ToastItem {
  id: number;
  message: string;
  tone: ToastTone;
}

interface ToastState {
  showToast: (message: string, tone?: ToastTone) => void;
}

const ToastContext = createContext<ToastState | undefined>(undefined);

const toneClasses: Record<ToastTone, string> = {
  success: 'border-success-500/30 bg-success-500/10 text-success-500',
  error: 'border-danger-500/30 bg-danger-500/10 text-danger-500 dark:text-danger-300',
<<<<<<< HEAD
  info: 'border-brand-400/30 bg-ink-200 text-ink-800 dark:text-ink-300',
=======
  info: 'border-brand-400/30 bg-brand-500/10 text-brand-700 dark:text-brand-300',
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
};

let nextId = 1;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = useCallback((message: string, tone: ToastTone = 'success') => {
    const id = nextId++;
    setToasts((current) => [...current, { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, 4200);
  }, []);

  const value = useMemo<ToastState>(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex flex-col items-center gap-2 px-4 sm:bottom-6 sm:right-6 sm:left-auto sm:items-end">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            role="status"
            className={`pointer-events-auto w-full max-w-sm animate-rise-in rounded-xl border px-4 py-3 text-sm font-medium shadow-lift backdrop-blur motion-reduce:animate-none dark:bg-ink-800/95 ${toneClasses[toast.tone]}`}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastState {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error('useToast must be used inside a ToastProvider');
  }

  return context;
}
