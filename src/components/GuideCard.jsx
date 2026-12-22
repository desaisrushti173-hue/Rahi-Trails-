import React from 'react';
import { Link } from 'react-router-dom';
import {
  Star,
  MapPin,
  Languages,
  Briefcase,
  BadgeCheck,
  Heart,
  Clock,
} from 'lucide-react';
import { formatINR, getDayOfWeek, getTodayISO } from '../utils/formatters';
import { useApp } from '../context/AppContext';

export default function GuideCard({ guide, showBookQuickAction = false, selectedDate = '' }) {
  const { savedGuideIds, toggleSaveGuide } = useApp();
  const isSaved = savedGuideIds.includes(guide.id);

  // Derive real availability status from guide's actual schedule
  const checkDate = selectedDate || getTodayISO();
  const dayName = getDayOfWeek(checkDate);
  const isBlocked = guide.availability?.blockedDates?.includes(checkDate);
  const worksOnDay = !guide.availability?.days || guide.availability.days.includes(dayName);
  const isAvailableOnDate = !isBlocked && worksOnDay && guide.verificationStatus === 'verified';

  const locality = guide.address ? guide.address.split(',')[0] : guide.areasCovered?.[0] || 'Ratnagiri';

  return (
    <article className="group h-full rounded-2xl bg-white border border-[#075B53]/10 shadow-card hover:shadow-elevated hover:-translate-y-0.5 transition-all duration-300 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="p-5 pb-4 flex items-start justify-between gap-3">
        <div className="flex items-start gap-3.5 min-w-0">
          <div className="relative shrink-0">
            <img
              src={guide.avatar}
              alt={guide.name}
              className="h-16 w-16 rounded-2xl object-cover object-top ring-2 ring-[#F5EBDD]"
              loading="lazy"
            />
            {guide.verificationStatus === 'verified' && !guide.isSampleDemo && (
              <span
                title="Verified Local Guide"
                className="absolute -bottom-1 -right-1 rounded-full bg-white p-0.5 shadow"
              >
                <BadgeCheck className="h-4 w-4 text-[#075B53]" />
              </span>
            )}
          </div>

          <div className="min-w-0">
            <h3 className="font-heading text-base font-bold text-[#1F2933] leading-snug truncate">
              {guide.name}
            </h3>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-[#52606D] truncate">
              <MapPin className="h-3.5 w-3.5 text-[#E98B36] shrink-0" />
              <span className="truncate">{locality}, Ratnagiri</span>
            </p>
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              {guide.reviewCount > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF5EC] border border-[#075B53]/10 px-2 py-0.5 text-[11px] font-semibold text-[#1F2933]">
                  <Star className="h-3 w-3 fill-[#E98B36] text-[#E98B36]" />
                  <span className="tabular-nums">{guide.rating.toFixed(1)}</span>
                  <span className="text-[#52606D] font-normal">({guide.reviewCount})</span>
                </span>
              )}
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
                  isAvailableOnDate
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                <Clock className="h-3 w-3" />
                {isAvailableOnDate
                  ? selectedDate
                    ? 'Available'
                    : 'Available today'
                  : 'Check dates'}
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => toggleSaveGuide(guide.id)}
          aria-label={isSaved ? `Remove ${guide.name} from saved guides` : `Save ${guide.name}`}
          className={`shrink-0 p-2 rounded-xl border transition ${
            isSaved
              ? 'bg-[#E98B36]/10 border-[#E98B36]/40 text-[#E98B36]'
              : 'bg-[#FAF5EC] border-[#075B53]/10 text-[#52606D] hover:text-[#E98B36]'
          }`}
        >
          <Heart className={`h-4 w-4 ${isSaved ? 'fill-[#E98B36]' : ''}`} />
        </button>
      </div>

      {/* Body */}
      <div className="px-5 pb-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          {guide.isSampleDemo && (
            <span className="inline-block rounded-md bg-[#F5EBDD] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#075B53]">
              Sample Profile
            </span>
          )}

          <p className="text-xs text-[#52606D] leading-relaxed line-clamp-2">
            {guide.shortBio}
          </p>

          <div className="space-y-1.5 text-xs text-[#1F2933]">
            <div className="flex items-start gap-2">
              <Languages className="h-3.5 w-3.5 text-[#075B53] shrink-0 mt-0.5" />
              <span className="text-[#52606D]">
                <strong className="text-[#1F2933] font-medium">Languages:</strong>{' '}
                {guide.languages.join(', ')}
              </span>
            </div>

            <div className="flex items-start gap-2">
              <Briefcase className="h-3.5 w-3.5 text-[#075B53] shrink-0 mt-0.5" />
              <span className="text-[#52606D]">
                <strong className="text-[#1F2933] font-medium">Experience:</strong>{' '}
                {guide.experienceYears} {guide.experienceYears === 1 ? 'year' : 'years'} locally
              </span>
            </div>
          </div>

          {/* Specialization / Areas chips */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {guide.areasCovered.slice(0, 3).map((area) => (
              <span
                key={area}
                className="rounded-lg bg-[#FAF5EC] border border-[#075B53]/10 px-2 py-0.5 text-[11px] font-medium text-[#075B53]"
              >
                {area}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-[#075B53]/10 flex items-center justify-between gap-2">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-[#52606D] font-semibold">
              Starting at
            </p>
            <p className="font-heading text-lg font-bold text-[#075B53] tabular-nums leading-tight">
              {formatINR(guide.hourlyRate)}
              <span className="text-xs font-normal text-[#52606D]"> / hr</span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to={`/guides/${guide.id}`}
              className="rounded-xl border border-[#075B53]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#075B53] hover:border-[#075B53] hover:bg-[#FAF5EC] transition"
            >
              View Profile
            </Link>
            {showBookQuickAction && (
              <Link
                to={`/book/${guide.id}`}
                className="rounded-xl bg-[#E98B36] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#D27624] transition"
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
