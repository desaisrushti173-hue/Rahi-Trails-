import React, { useState } from 'react';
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
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatINR, addDaysISO, getTodayISO } from '../utils/formatters';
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
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#064B50] hover:text-[#F28C28] mb-6 transition"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to guides</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Profile Details */}
        <div className="lg:col-span-8 space-y-6">
          {/* Header Card */}
          <div className="rounded-3xl bg-white border border-[#064B50]/10 p-6 sm:p-8 shadow-card">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="relative shrink-0">
                <img
                  src={guide.avatar}
                  alt={guide.name}
                  className="h-28 w-28 sm:h-32 sm:w-32 rounded-3xl object-cover object-top ring-4 ring-[#F4C76B]/50 shadow-md"
                />
                {guide.verificationStatus === 'verified' && (
                  <span className="absolute -bottom-2 -right-2 rounded-full bg-white p-1 shadow-md">
                    <BadgeCheck className="h-6 w-6 text-[#0D8585]" />
                  </span>
                )}
              </div>

              <div className="flex-1 space-y-2.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#064B50]">
                    {guide.name}
                  </h1>
                  <StatusBadge status={guide.verificationStatus} />
                  {guide.isSampleDemo && (
                    <span className="rounded-full bg-[#FFF9EF] border border-[#064B50]/15 px-2.5 py-0.5 text-xs font-medium text-[#064B50]/80">
                      Sample Demo Guide
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 text-sm text-[#183438]/80">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#064B50]">
                    <Star className="h-4 w-4 fill-[#F28C28] text-[#F28C28]" />
                    {guide.rating.toFixed(1)} ({guide.reviewCount} reviews)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-4 w-4 text-[#0D8585]" />
                    {guide.experienceYears} years experience • {guide.completedTours} tours led
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {guide.areasCovered.map((area) => (
                    <span
                      key={area}
                      className="inline-flex items-center gap-1 rounded-full bg-[#064B50]/5 px-3 py-1 text-xs font-semibold text-[#064B50]"
                    >
                      <MapPin className="h-3 w-3 text-[#F28C28]" />
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#064B50]/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-[#183438]/70">
                <MapPin className="h-4 w-4 text-[#0D8585]" />
                <span>Based in {guide.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => toggleSaveGuide(guide.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                    isSaved
                      ? 'border-[#F28C28] bg-[#F28C28]/10 text-[#F28C28]'
                      : 'border-[#064B50]/20 bg-[#FFF9EF] text-[#064B50] hover:border-[#F28C28]'
                  }`}
                >
                  <Heart className={`h-3.5 w-3.5 ${isSaved ? 'fill-[#F28C28]' : ''}`} />
                  <span>{isSaved ? 'Saved' : 'Save Guide'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setReportOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#064B50]/15 px-3 py-2 text-xs font-semibold text-[#183438]/70 hover:text-red-600 hover:border-red-200 transition"
                >
                  <Flag className="h-3.5 w-3.5" />
                  <span>Report</span>
                </button>
              </div>
            </div>
          </div>

          {/* About the Guide */}
          <div className="rounded-3xl bg-white border border-[#064B50]/10 p-6 sm:p-8 shadow-card space-y-6">
            <div>
              <h2 className="font-heading text-xl font-bold text-[#064B50] mb-2">
                About {guide.name}
              </h2>
              <p className="text-sm sm:text-base text-[#183438]/85 leading-relaxed">
                {guide.shortBio}
              </p>
            </div>

            {/* Local Knowledge */}
            <div>
              <h3 className="font-heading text-base font-bold text-[#064B50] flex items-center gap-2 mb-3">
                <Sparkles className="h-4 w-4 text-[#F28C28]" />
                <span>Local Knowledge & Trail Highlights</span>
              </h3>
              <ul className="space-y-2.5">
                {guide.localKnowledge.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-2xl bg-[#FFF9EF] border border-[#064B50]/10 px-4 py-3 text-sm text-[#183438]/85"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#0D8585] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Communication Languages */}
            <div>
              <h3 className="font-heading text-base font-bold text-[#064B50] flex items-center gap-2 mb-3">
                <Languages className="h-4 w-4 text-[#0D8585]" />
                <span>Communication Languages</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {guide.languages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-xl bg-[#0D8585]/10 border border-[#0D8585]/20 px-4 py-1.5 text-sm font-semibold text-[#064B50]"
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

          {/* Ratings and Reviews */}
          <div className="rounded-3xl bg-white border border-[#064B50]/10 p-6 sm:p-8 shadow-card">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-heading text-xl font-bold text-[#064B50]">
                Traveller Reviews ({guide.reviews?.length || 0})
              </h2>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4C76B]/35 px-3 py-1 text-sm font-bold text-[#064B50]">
                <Star className="h-4 w-4 fill-[#F28C28] text-[#F28C28]" />
                {guide.rating.toFixed(1)} / 5.0
              </span>
            </div>

            {guide.reviews?.length ? (
              <div className="space-y-4">
                {guide.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-2xl bg-[#FFF9EF] border border-[#064B50]/10 p-4 space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-heading font-bold text-sm text-[#064B50]">
                        {rev.touristName}
                      </span>
                      <span className="text-xs text-[#183438]/60">{rev.date}</span>
                    </div>
                    <div className="flex items-center gap-0.5 text-[#F28C28]">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-[#F28C28]" />
                      ))}
                    </div>
                    <p className="text-sm text-[#183438]/80 leading-relaxed">{rev.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-[#183438]/65">
                No traveller reviews yet — be the first Rahi to explore Ratnagiri with {guide.name}!
              </p>
            )}
          </div>
        </div>

        {/* Right Sticky Booking & Pricing Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
          <div className="rounded-3xl bg-white border border-[#064B50]/15 p-6 shadow-elevated space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0D8585]">
                Transparent Guide Pricing
              </span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-heading text-3xl font-extrabold text-[#064B50]">
                  {formatINR(guide.hourlyRate)}
                </span>
                <span className="text-sm text-[#183438]/70">/ hour</span>
              </div>
              <p className="text-xs text-[#183438]/70 mt-1">
                Half-day (4 hrs) bundle: <strong className="text-[#064B50]">{formatINR(halfDayEstimate)}</strong> (10% off)
              </p>
            </div>

            {/* Live Slot Preview */}
            <div className="rounded-2xl bg-[#FFF9EF] border border-[#064B50]/10 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#064B50] flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#F28C28]" />
                  Check Open Slots
                </span>
                <input
                  type="date"
                  min={getTodayISO()}
                  value={previewDate}
                  onChange={(e) => setPreviewDate(e.target.value)}
                  className="rounded-lg border border-[#064B50]/20 bg-white px-2 py-1 text-xs font-medium text-[#064B50]"
                />
              </div>

              {slotStatus.slots.length === 0 ? (
                <p className="text-xs text-amber-700 font-medium">{slotStatus.reason}</p>
              ) : (
                <div className="space-y-1.5">
                  {slotStatus.slots.map((slot) => (
                    <div
                      key={slot.label}
                      className={`flex items-center justify-between rounded-xl px-3 py-1.5 text-xs ${
                        slot.isAvailable
                          ? 'bg-white border border-[#0D8585]/25 text-[#064B50]'
                          : 'bg-slate-100 text-slate-400 line-through'
                      }`}
                    >
                      <span>{slot.label}</span>
                      <span className="font-semibold">{slot.statusText}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {guide.verificationStatus === 'verified' ? (
              <Link
                to={`/book/${guide.id}`}
                className="cta-shimmer hover:after:animate-shimmer w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#F28C28] px-6 py-4 text-base font-bold text-white shadow-glow hover:bg-[#df7b18] active:scale-[0.99] transition"
              >
                <CalendarCheck className="h-5 w-5" />
                <span>Book This Guide</span>
              </Link>
            ) : (
              <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-800 text-center font-medium">
                Booking unlocks once Admin verifies this guide profile.
              </div>
            )}

            <p className="text-[11px] text-center text-[#183438]/60">
              No online payment required now. Submit a booking request and the guide confirms
              availability directly.
            </p>
          </div>
        </aside>
      </div>

      {/* Report Guide Modal */}
      {reportOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#064B50]/50 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-elevated space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-lg font-bold text-[#064B50]">
                Report Guide Account
              </h3>
              <button
                type="button"
                onClick={() => setReportOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-xs text-[#183438]/75">
              Reports are reviewed directly in the RAHITrails Admin Console to keep local
              experiences safe and authentic.
            </p>
            <form onSubmit={handleReportSubmit} className="space-y-4">
              <textarea
                rows={4}
                required
                value={reportReason}
                onChange={(e) => setReportReason(e.target.value)}
                placeholder={`Describe your concern regarding ${guide.name}...`}
                className="w-full rounded-2xl border border-[#064B50]/20 bg-[#FFF9EF] p-3 text-sm focus:border-[#0D8585] focus:outline-none"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setReportOpen(false)}
                  className="rounded-xl px-4 py-2 text-xs font-semibold text-[#183438]/75 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700"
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
