import React from 'react';
import { Link } from 'react-router-dom';
import {
  BadgeCheck,
  Briefcase,
  Clock,
  Heart,
  Languages,
  MapPin,
  Sparkles,
  Star,
} from 'lucide-react';
import { formatINR, getTodayISO } from '../utils/formatters';
import { getDateSlotStatus } from '../utils/availability';
import { useApp } from '../context/AppContext';

export default function GuideCard({ guide, showBookQuickAction = false, selectedDate = '' }) {
  const { savedGuideIds, toggleSaveGuide, bookings } = useApp();
  const isSaved = savedGuideIds.includes(guide.id);
  const checkDate = selectedDate || getTodayISO();
  const { isDateAvailable } = getDateSlotStatus({
    guide,
    dateStr: checkDate,
    bookings,
    bookingType: 'hourly',
  });
  const isAvailableOnDate =
    isDateAvailable && guide.verificationStatus === 'verified';
  const locality = guide.address
    ? guide.address.split(',')[0]
    : guide.areasCovered?.[0] || 'Ratnagiri';
  const expertise = guide.specializations?.length
    ? guide.specializations
    : guide.areasCovered || [];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#075B53]/10 bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-elevated">
      <div className="relative aspect-[16/10] overflow-hidden bg-[#F5EBDD]">
        <img
          src={guide.avatar}
          alt={`${guide.name}, local guide`}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1F2933]/55 via-transparent to-[#1F2933]/10" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          {guide.isSampleDemo && (
            <span className="rounded-full border border-white/30 bg-[#1F2933]/55 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
              Sample profile
            </span>
          )}
          {guide.verificationStatus === 'verified' && !guide.isSampleDemo && (
            <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-[10px] font-semibold text-[#075B53]">
              <BadgeCheck className="h-3.5 w-3.5" />
              Verified guide
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => toggleSaveGuide(guide.id)}
          aria-label={isSaved ? `Remove ${guide.name} from saved guides` : `Save ${guide.name}`}
          className={`absolute right-4 top-4 rounded-full border p-2.5 shadow-sm transition ${
            isSaved
              ? 'border-white bg-white text-[#E98B36]'
              : 'border-white/60 bg-white/90 text-[#52606D] hover:text-[#E98B36]'
          }`}
        >
          <Heart className={`h-4 w-4 ${isSaved ? 'fill-[#E98B36]' : ''}`} />
        </button>
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
          <div className="min-w-0 text-white">
            <h3 className="truncate font-heading text-xl font-bold drop-shadow-sm">
              {guide.name}
            </h3>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-white/90">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#F0C571]" />
              <span className="truncate">{locality}, Ratnagiri</span>
            </p>
          </div>
          {guide.reviewCount > 0 && (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/95 px-2.5 py-1.5 text-xs font-bold text-[#1F2933]">
              <Star className="h-3.5 w-3.5 fill-[#E98B36] text-[#E98B36]" />
              {guide.rating.toFixed(1)}
              <span className="font-normal text-[#52606D]">({guide.reviewCount})</span>
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-5 p-5 sm:p-6">
        <div className="space-y-3.5">
          <p className="line-clamp-2 text-sm leading-relaxed text-[#52606D]">{guide.shortBio}</p>

          <div className="grid grid-cols-2 gap-3 border-y border-[#075B53]/10 py-3 text-xs">
            <div className="flex items-start gap-2">
              <Languages className="mt-0.5 h-4 w-4 shrink-0 text-[#075B53]" />
              <div className="min-w-0">
                <p className="font-semibold text-[#1F2933]">Languages</p>
                <p className="mt-0.5 line-clamp-2 text-[#52606D]">
                  {guide.languages.join(', ')}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-[#075B53]" />
              <div>
                <p className="font-semibold text-[#1F2933]">Local experience</p>
                <p className="mt-0.5 text-[#52606D]">
                  {guide.experienceYears} {guide.experienceYears === 1 ? 'year' : 'years'}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#52606D]">
              <Sparkles className="h-3.5 w-3.5 text-[#E98B36]" />
              Local knowledge
            </span>
            {expertise.slice(0, 2).map((area) => (
              <span
                key={area}
                className="rounded-full border border-[#075B53]/10 bg-[#FAF5EC] px-2.5 py-1 text-[10px] font-medium text-[#075B53]"
              >
                {area}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#075B53]/10 pt-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#52606D]">
              Guide fee
            </p>
            <p className="font-heading text-lg font-bold leading-tight tabular-nums text-[#075B53]">
              {formatINR(guide.hourlyRate)}
              <span className="text-xs font-normal text-[#52606D]"> / hour</span>
            </p>
            <p
              className={`mt-1 flex items-center gap-1 text-[10px] font-medium ${
                isAvailableOnDate ? 'text-emerald-700' : 'text-[#52606D]'
              }`}
            >
              <Clock className="h-3 w-3" />
              {guide.verificationStatus !== 'verified'
                ? 'Application under review'
                : isAvailableOnDate
                  ? selectedDate
                    ? 'Open slots on selected date'
                    : 'Open slots today'
                  : selectedDate
                    ? 'No open slots on selected date'
                    : 'No open slots today'}
            </p>
          </div>

          <div className="flex w-full gap-2 sm:w-auto">
            <Link
              to={`/guides/${guide.id}`}
              className="inline-flex flex-1 items-center justify-center rounded-xl border border-[#075B53]/20 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#075B53] transition hover:border-[#075B53] hover:bg-[#FAF5EC] sm:flex-none"
            >
              View Profile
            </Link>
            {showBookQuickAction && (
              <Link
                to={`/book/${guide.id}`}
                className="inline-flex flex-1 items-center justify-center rounded-xl bg-[#E98B36] px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#D27624] sm:flex-none"
              >
                Book Guide
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
