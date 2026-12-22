import React from 'react';

export function GuideCardSkeleton() {
  return (
    <div
      className="rounded-2xl border border-[#075B53]/10 bg-white p-5 shadow-card animate-pulse"
      aria-hidden="true"
    >
      <div className="flex items-center gap-3.5">
        <div className="h-16 w-16 rounded-2xl bg-[#F5EBDD]" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-3/4 rounded-md bg-[#F5EBDD]" />
          <div className="h-3 w-1/2 rounded-md bg-[#FAF5EC]" />
        </div>
      </div>
      <div className="mt-5 space-y-2.5">
        <div className="h-3 w-full rounded bg-[#FAF5EC]" />
        <div className="h-3 w-5/6 rounded bg-[#FAF5EC]" />
        <div className="h-3 w-2/3 rounded bg-[#FAF5EC]" />
      </div>
      <div className="mt-5 pt-4 border-t border-[#075B53]/5 flex items-center justify-between">
        <div className="h-6 w-20 rounded bg-[#F5EBDD]" />
        <div className="flex gap-2">
          <div className="h-9 w-24 rounded-xl bg-[#FAF5EC]" />
          <div className="h-9 w-16 rounded-xl bg-[#F5EBDD]" />
        </div>
      </div>
    </div>
  );
}

export function BookingCardSkeleton() {
  return (
    <div
      className="rounded-2xl border border-[#075B53]/10 bg-white p-5 shadow-card animate-pulse"
      aria-hidden="true"
    >
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div className="flex-1 space-y-2.5">
          <div className="flex gap-2">
            <div className="h-5 w-16 rounded-full bg-[#F5EBDD]" />
            <div className="h-5 w-20 rounded-full bg-[#FAF5EC]" />
          </div>
          <div className="h-5 w-2/3 rounded bg-[#F5EBDD]" />
          <div className="h-3 w-1/2 rounded bg-[#FAF5EC]" />
        </div>
        <div className="h-10 w-24 rounded-xl bg-[#F5EBDD]" />
      </div>
    </div>
  );
}
