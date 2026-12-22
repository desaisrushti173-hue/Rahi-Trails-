import React, { useMemo, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  BadgeCheck,
  Star,
  MapPin,
  Languages,
  Briefcase,
  CalendarCheck,
  Heart,
  Flag,
  ArrowLeft,
  Sparkles,
  Clock,
  CheckCircle2,
  X,
  Calendar,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatINR, addDaysISO, getTodayISO, getDayOfWeek } from '../utils/formatters';
import { getDateSlotStatus } from '../utils/availability';
import StatusBadge from '../components/StatusBadge';
import { EmptyState } from '../components/StateViews';
import GuideIntroVideo from '../components/GuideIntroVideo';

export default function GuideProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { guides, bookings, savedGuideIds, toggleSaveGuide, submitAccountReport } = useApp();

  const guide = guides.find((g) => g.id === id);
  const [previewDate, setPreviewDate] = useState(addDaysISO(2));
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState('');

  const weekStrip = useMemo(() => {
    if (!guide) return [];
    return Array.from({ length: 7 }).map((_, i) => {
      const iso = addDaysISO(i);
      const dayLabel = getDayOfWeek(iso);
      const dateNum = Number(iso.split('-')[2]);
      const status = getDateSlotStatus({
        guide,
        dateStr: iso,
        bookings,
        bookingType: 'hourly',
      });
      const openCount = status.slots.filter((s) => s.isAvailable).length;
      return { iso, dayLabel, dateNum, openCount, isAvailable: status.isDateAvailable };
    });
  }, [guide, bookings]);

  if (!guide) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <EmptyState
          title="Guide profile not found"
          description="This local guide profile may have been removed or the URL is incorrect."
          actionLabel="Explore All Guides"
          actionTo="/explore"
        />
      </div>
    );
  }

  const isSaved = savedGuideIds.includes(guide.id);
  const slotStatus = getDateSlotStatus({
    guide,
    dateStr: previewDate,
    bookings,
    bookingType: 'hourly',
  });
  const halfDayEstimate = Math.round(guide.hourlyRate * 4 * 0.9);

  const handleReportSubmit = (e) => {
    e.preventDefault();
    if (!reportReason.trim()) return;
    submitAccountReport({
      targetType: 'guide',
      targetId: guide.id,
      targetName: guide.name,
      reason: reportReason.trim(),
    });
    setReportReason('');
    setReportOpen(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#075B53] hover:text-[#E98B36] mb-6 transition"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to guides</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left Main Content */}
        <div className="lg:col-span-8 space-y-6">
          {/* Hero Profile Card */}
          <div className="rounded-2xl bg-white border border-[#075B53]/10 p-6 sm:p-8 shadow-card">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="relative shrink-0">
                <img
                  src={guide.avatar}
                  alt={guide.name}
                  className="h-28 w-28 sm:h-32 sm:w-32 rounded-2xl object-cover object-top ring-4 ring-[#F5EBDD] shadow-sm"
                />
                {guide.verificationStatus === 'verified' && !guide.isSampleDemo && (
                  <span className="absolute -bottom-2 -right-2 rounded-full bg-white p-1 shadow-md">
                    <BadgeCheck className="h-5 w-5 text-[#075B53]" />
                  </span>
                )}
              </div>

              <div className="flex-1 space-y-2.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#1F2933]">
                    {guide.name}
                  </h1>
                  <StatusBadge
                    status={guide.verificationStatus}
                    labelOverride={
                      guide.verificationStatus === 'verified' && guide.isSampleDemo
                        ? 'Sample Verified'
                        : undefined
                    }
                  />
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-[#52606D]">
                  {guide.reviewCount > 0 && (
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#1F2933]">
                      <Star className="h-4 w-4 fill-[#E98B36] text-[#E98B36]" />
                      {guide.rating.toFixed(1)} ({guide.reviewCount} reviews)
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-4 w-4 text-[#075B53]" />
                    {guide.experienceYears} years experience • {guide.completedTours} tours led
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {guide.areasCovered.map((area) => (
                    <span
                      key={area}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#FAF5EC] border border-[#075B53]/10 px-2.5 py-1 text-xs font-medium text-[#075B53]"
                    >
                      <MapPin className="h-3 w-3 text-[#E98B36]" />
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#075B53]/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-[#52606D]">
                <MapPin className="h-4 w-4 text-[#075B53]" />
                <span>Based in {guide.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleSaveGuide(guide.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                    isSaved
                      ? 'border-[#E98B36] bg-[#E98B36]/10 text-[#E98B36]'
                      : 'border-[#075B53]/15 bg-[#FAF5EC] text-[#075B53] hover:border-[#E98B36]'
                  }`}
                >
                  <Heart className={`h-3.5 w-3.5 ${isSaved ? 'fill-[#E98B36]' : ''}`} />
                  <span>{isSaved ? 'Saved' : 'Save'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setReportOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#075B53]/15 px-3 py-2 text-xs font-medium text-[#52606D] hover:text-red-600 hover:border-red-200 transition"
                >
                  <Flag className="h-3.5 w-3.5" />
                  <span>Report</span>
                </button>
              </div>
            </div>
          </div>

          {/* Introduction, Specializations & Languages */}
          <div className="rounded-2xl bg-white border border-[#075B53]/10 p-6 sm:p-8 shadow-card space-y-6">
            <div>
              <h2 className="font-heading text-lg font-bold text-[#1F2933] mb-2">
                About {guide.name}
              </h2>
              <p className="text-sm sm:text-base text-[#52606D] leading-relaxed">
                {guide.shortBio}
              </p>
            </div>

            <div>
              <h3 className="font-heading text-sm font-bold text-[#1F2933] flex items-center gap-2 mb-3">
                <Sparkles className="h-4 w-4 text-[#E98B36]" />
                <span>Specializations & Local Knowledge</span>
              </h3>
              <ul className="space-y-2">
                {guide.localKnowledge.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl bg-[#FAF5EC] border border-[#075B53]/10 px-4 py-3 text-sm text-[#1F2933]"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#075B53] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-heading text-sm font-bold text-[#1F2933] flex items-center gap-2 mb-3">
                <Languages className="h-4 w-4 text-[#075B53]" />
                <span>Languages Spoken</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {guide.languages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-xl bg-[#075B53]/8 border border-[#075B53]/15 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#075B53]"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            {guide.verificationStatus === 'verified' &&
              guide.communicationReviewStatus === 'Approved' &&
              guide.introVideoId && <GuideIntroVideo guide={guide} compact />}
          </div>

          {/* Availability Calendar Strip */}
          <div className="rounded-2xl bg-white border border-[#075B53]/10 p-6 sm:p-8 shadow-card space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-heading text-lg font-bold text-[#1F2933] flex items-center gap-2">
                <Calendar className="h-5 w-5 text-[#075B53]" />
                <span>Upcoming Availability Calendar</span>
              </h2>
              <input
                type="date"
                min={getTodayISO()}
                value={previewDate}
                onChange={(e) => setPreviewDate(e.target.value)}
                className="rounded-xl border border-[#075B53]/15 bg-[#FAF5EC] px-3 py-1.5 text-xs font-medium text-[#1F2933]"
              />
            </div>

            <div className="grid grid-cols-7 gap-2">
              {weekStrip.map((day) => {
                const selected = day.iso === previewDate;
                return (
                  <button
                    key={day.iso}
                    type="button"
                    onClick={() => setPreviewDate(day.iso)}
                    className={`rounded-xl border p-2.5 text-center transition ${
                      selected
                        ? 'bg-[#075B53] border-[#075B53] text-white shadow-sm'
                        : day.isAvailable
                        ? 'bg-[#FAF5EC] border-[#075B53]/15 text-[#1F2933] hover:border-[#075B53]'
                        : 'bg-slate-50 border-slate-200 text-slate-400'
                    }`}
                  >
                    <span className="block text-[10px] font-semibold uppercase opacity-80">
                      {day.dayLabel}
                    </span>
                    <span className="block font-heading text-base font-bold tabular-nums mt-0.5">
                      {day.dateNum}
                    </span>
                    <span
                      className={`block text-[10px] mt-1 font-medium ${
                        selected
                          ? 'text-[#F0C571]'
                          : day.isAvailable
                          ? 'text-emerald-700'
                          : 'text-slate-400'
                      }`}
                    >
                      {day.openCount > 0 ? `${day.openCount} open` : 'Full'}
                    </span>
                  </button>
                );
              })}
            </div>

            {slotStatus.slots.length === 0 ? (
              <p className="text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-xl p-3">
                {slotStatus.reason}
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {slotStatus.slots.map((slot) => (
                  <div
                    key={slot.label}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs ${
                      slot.isAvailable
                        ? 'bg-[#FAF5EC] border border-[#075B53]/15 text-[#1F2933]'
                        : 'bg-slate-100 text-slate-400 line-through'
                    }`}
                  >
                    <span className="flex items-center gap-1.5 font-medium">
                      <Clock className="h-3.5 w-3.5 text-[#075B53]" />
                      {slot.label}
                    </span>
                    <span className={`font-semibold ${slot.isAvailable ? 'text-emerald-700' : ''}`}>
                      {slot.statusText}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Reviews */}
          <div className="rounded-2xl bg-white border border-[#075B53]/10 p-6 sm:p-8 shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <h2 className="font-heading text-lg font-bold text-[#1F2933]">
                Traveller Reviews ({guide.reviews?.length || 0})
              </h2>
              {guide.reviewCount > 0 && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF5EC] border border-[#075B53]/10 px-3 py-1 text-xs font-semibold text-[#1F2933]">
                  <Star className="h-3.5 w-3.5 fill-[#E98B36] text-[#E98B36]" />
                  {guide.rating.toFixed(1)} / 5.0
                </span>
              )}
            </div>

            {guide.reviews?.length ? (
              <div className="space-y-3.5">
                {guide.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-xl bg-[#FAF5EC] border border-[#075B53]/10 p-4 space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-heading font-semibold text-sm text-[#1F2933]">
                        {rev.touristName}
                      </span>
                      <span className="text-xs text-[#52606D]">{rev.date}</span>
                    </div>
                    <div className="flex items-center gap-0.5 text-[#E98B36]">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-[#E98B36]" />
                      ))}
                    </div>
                    <p className="text-sm text-[#52606D] leading-relaxed">{rev.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-[#52606D]">
                No traveller reviews yet for {guide.name}.
              </p>
            )}
          </div>
        </div>

        {/* Sticky Booking Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-28">
          <div className="rounded-2xl bg-white border border-[#075B53]/15 p-6 shadow-elevated space-y-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#075B53]">
                Guide Pricing
              </span>
              <div className="mt-1.5 flex items-baseline gap-1.5">
                <span className="font-heading text-3xl font-bold text-[#075B53] tabular-nums">
                  {formatINR(guide.hourlyRate)}
                </span>
                <span className="text-sm text-[#52606D]">/ hour</span>
              </div>
              <p className="text-xs text-[#52606D] mt-1">
                Half-day (4 hrs) trail:{' '}
                <strong className="text-[#1F2933] tabular-nums">
                  {formatINR(halfDayEstimate)}
                </strong>{' '}
                (10% bundle discount)
              </p>
            </div>

            <div className="rounded-xl bg-[#FAF5EC] border border-[#075B53]/10 p-3.5 space-y-2 text-xs text-[#52606D]">
              <div className="flex justify-between">
                <span>Selected date</span>
                <strong className="text-[#1F2933]">{previewDate}</strong>
              </div>
              <div className="flex justify-between">
                <span>Open slots</span>
                <strong className={slotStatus.isDateAvailable ? 'text-emerald-700' : 'text-red-600'}>
                  {slotStatus.slots.filter((s) => s.isAvailable).length} available
                </strong>
              </div>
              <div className="flex justify-between">
                <span>Up to 4 guests</span>
                <strong className="text-[#1F2933]">Included in base fee</strong>
              </div>
            </div>

            {guide.verificationStatus === 'verified' ? (
              <Link
                to={`/book/${guide.id}`}
                className="btn-primary w-full py-3.5 text-sm"
              >
                <CalendarCheck className="h-4 w-4" />
                <span>Book This Guide</span>
              </Link>
            ) : (
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-800 text-center font-medium">
                Booking opens once Admin approves this guide profile.
              </div>
            )}

            <p className="text-[11px] text-center text-[#52606D] leading-relaxed">
              No online payment is collected in this demo. Submitting sends a booking request to{' '}
              {guide.name}.
            </p>
          </div>
        </aside>
      </div>

      {/* Report Modal */}
      {reportOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F2933]/50 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-elevated space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-lg font-bold text-[#1F2933]">
                Report Guide Account
              </h3>
              <button
                type="button"
                onClick={() => setReportOpen(false)}
                className="p-1.5 rounded-lg hover:bg-[#FAF5EC]"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-xs text-[#52606D]">
              Submitted reports appear in the Admin Dashboard for review.
            </p>
            <form onSubmit={handleReportSubmit} className="space-y-4">
              <textarea
                rows={4}
                required
                value={reportReason}
                onChange={(e) => setReportReason(e.target.value)}
                placeholder={`Describe your concern regarding ${guide.name}...`}
                className="input-field"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setReportOpen(false)}
                  className="btn-outline py-2 px-4 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700"
                >
                  Submit Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
