import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, RefreshCw, AlertTriangle } from 'lucide-react';

export function LoadingState({ message = 'Loading Ratnagiri local guides...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="h-12 w-12 rounded-full border-4 border-[#0D8585]/20 border-t-[#F28C28] animate-spin mb-4" />
      <p className="font-heading text-base font-semibold text-[#064B50]">{message}</p>
      <p className="text-sm text-[#183438]/60 mt-1">Preparing verified local schedules...</p>
    </div>
  );
}

export function EmptyState({
  title = 'No matches found',
  description = 'Try adjusting your filters or explore all verified local guides in Ratnagiri.',
  actionLabel,
  onAction,
  actionTo,
}) {
  return (
    <div className="rounded-3xl border border-dashed border-[#0D8585]/30 bg-white/80 py-14 px-6 text-center max-w-xl mx-auto">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF9EF] text-[#F28C28] border border-[#F4C76B]/50">
        <Compass className="h-7 w-7" />
      </div>
      <h3 className="font-heading text-xl font-bold text-[#064B50]">{title}</h3>
      <p className="mt-2 text-sm text-[#183438]/75 leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#064B50] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0D8585] transition"
        >
          <RefreshCw className="h-4 w-4" />
          <span>{actionLabel}</span>
        </button>
      )}
      {actionLabel && actionTo && !onAction && (
        <Link
          to={actionTo}
          className="cta-shimmer hover:after:animate-shimmer mt-5 inline-flex items-center gap-2 rounded-xl bg-[#F28C28] px-5 py-2.5 text-sm font-semibold text-white shadow-glow hover:bg-[#df7b18] transition"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}

export function ErrorState({
  title = 'Something went wrong',
  description = 'We could not load this information right now. Please try again.',
  onRetry,
}) {
  return (
    <div className="rounded-3xl border border-red-200 bg-red-50/70 py-12 px-6 text-center max-w-xl mx-auto">
      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-100 text-red-600">
        <AlertTriangle className="h-6 w-6" />
      </div>
      <h3 className="font-heading text-lg font-bold text-red-900">{title}</h3>
      <p className="mt-1.5 text-sm text-red-700">{description}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 transition"
        >
          Try Again
        </button>
      )}
    </div>
  );
}
