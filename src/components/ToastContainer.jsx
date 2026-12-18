import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  if (!toasts.length) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const styles = {
          success: {
            bg: 'bg-[#064B50] text-white border-[#0D8585]',
            icon: <CheckCircle2 className="h-5 w-5 text-[#F4C76B] shrink-0" />,
          },
          error: {
            bg: 'bg-red-700 text-white border-red-500',
            icon: <AlertCircle className="h-5 w-5 text-red-200 shrink-0" />,
          },
          info: {
            bg: 'bg-white text-[#183438] border-[#0D8585]/30',
            icon: <Info className="h-5 w-5 text-[#0D8585] shrink-0" />,
          },
        }[toast.type] || {
          bg: 'bg-[#064B50] text-white border-[#0D8585]',
          icon: <Info className="h-5 w-5 text-[#F4C76B] shrink-0" />,
        };

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 rounded-2xl border px-4 py-3.5 shadow-elevated transition-all ${styles.bg}`}
          >
            {styles.icon}
            <p className="text-sm font-medium flex-1 leading-snug">{toast.message}</p>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="opacity-75 hover:opacity-100 transition shrink-0"
              aria-label="Close notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
