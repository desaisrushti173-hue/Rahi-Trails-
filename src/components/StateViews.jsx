import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, RefreshCw, AlertTriangle } from 'lucide-react';

export function LoadingState({ message = 'Loading Ratnagiri local guides...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-14 px-4 text-center">
      <div className="h-10 w-10 rounded-full border-[3px] border-[#075B53]/15 border-t-[#E98B36] animate-spin mb-3.5" />
      <p className="font-heading text-sm font-semibold text-[#075B53]">{message}</p>
    </div>
  );
}

export function EmptyState({
  title = 'No matches found',
  description = 'Try adjusting your filters or explore all local guides in Ratnagiri.',
  actionLabel,
  onAction,
  actionTo,
}) {
  return (
    <div className="rounded-2xl border border-dashed border-[#075B53]/25 bg-white py-12 px-6 text-center max-w-lg mx-auto">
      <div className="mx-auto mb-3.5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FAF5EC] text-[#E98B36]">
        <Compass className="h-6 w-6" />
      </div>
      <h3 className="font-heading text-lg font-bold text-[#1F2933]">{title}</h3>
      <p className="mt-1.5 text-sm text-[#52606D] leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 btn-teal"
        >
          <RefreshCw className="h-4 w-4" />
          <span>{actionLabel}</span>
        </button>
      )}
      {actionLabel && actionTo && !onAction && (
        <Link to={actionTo} className="mt-5 btn-primary">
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
    <div className="rounded-2xl border border-red-200 bg-red-50/70 py-10 px-6 text-center max-w-lg mx-auto">
      <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-red-100 text-red-600">
        <AlertTriangle className="h-5 w-5" />
      </div>
      <h3 className="font-heading text-base font-bold text-red-900">{title}</h3>
      <p className="mt-1 text-sm text-red-700">{description}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 transition"
        >
          Try Again
        </button>
      )}
    </div>
  );
}
