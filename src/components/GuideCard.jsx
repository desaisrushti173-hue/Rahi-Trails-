import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Star,
  MapPin,
  Languages,
  Briefcase,
  BadgeCheck,
  Heart,
} from 'lucide-react';
import { formatINR } from '../utils/formatters';
import { useApp } from '../context/AppContext';

export default function GuideCard({ guide, showBookQuickAction = false }) {
  const { savedGuideIds, toggleSaveGuide } = useApp();
  const isSaved = savedGuideIds.includes(guide.id);

  return (
    <div data-cursor="explore" className="group h-full rounded-3xl bg-white border border-[#064B50]/10 shadow-card hover:shadow-elevated hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
      {/* Top Profile Header */}
      <div className="p-5 pb-0 flex items-start justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="relative shrink-0">
            <img
              src={guide.avatar}
              alt={guide.name}
              className="h-16 w-16 rounded-2xl object-cover object-top ring-2 ring-[#F4C76B]/60 transition-transform duration-500 group-hover:scale-105"
            />
            {guide.verificationStatus === 'verified' && (
              <span
                title="Verified Local Guide"
                className="absolute -bottom-1 -right-1 rounded-full bg-white p-0.5 shadow"
              >
                <BadgeCheck className="h-4 w-4 text-[#0D8585]" />
              </span>
            )}
          </div>
          <div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <h3 className="font-heading text-lg font-bold text-[#064B50] leading-tight">
                {guide.name}
              </h3>
            </div>
            <div className="mt-1 flex items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1 font-bold text-[#183438] bg-[#F4C76B]/30 px-2 py-0.5 rounded-full">
                <Star className="h-3.5 w-3.5 fill-[#F28C28] text-[#F28C28]" />
                {guide.rating.toFixed(1)}
              </span>
              <span className="text-[#183438]/60">
                ({guide.reviewCount} reviews)
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => toggleSaveGuide(guide.id)}
          aria-label={isSaved ? 'Remove from saved guides' : 'Save guide'}
          className={`p-2 rounded-xl border transition ${
            isSaved
              ? 'bg-[#F28C28]/10 border-[#F28C28]/40 text-[#F28C28]'
              : 'bg-[#FFF9EF] border-[#064B50]/10 text-[#183438]/50 hover:text-[#F28C28]'
          }`}
        >
          <Heart className={`h-4 w-4 ${isSaved ? 'fill-[#F28C28]' : ''}`} />
        </button>
      </div>

      {/* Details */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2.5 text-sm">
          {guide.isSampleDemo && (
            <span className="inline-block rounded-md bg-[#064B50]/5 border border-[#064B50]/10 px-2 py-0.5 text-[11px] font-medium text-[#064B50]/80">
              Sample Demonstration Profile
            </span>
          )}

          <p className="text-[#183438]/80 text-xs leading-relaxed line-clamp-2">
            {guide.shortBio}
          </p>

          <div className="flex items-start gap-2 text-xs text-[#183438]/80">
            <Languages className="h-4 w-4 text-[#0D8585] shrink-0 mt-0.5" />
            <span>
              <strong className="text-[#064B50]">Speaks:</strong>{' '}
              {guide.languages.join(', ')}
            </span>
          </div>

          <div className="flex items-start gap-2 text-xs text-[#183438]/80">
            <MapPin className="h-4 w-4 text-[#F28C28] shrink-0 mt-0.5" />
            <span>
              <strong className="text-[#064B50]">Covers:</strong>{' '}
              {guide.areasCovered.join(', ')}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#183438]/80">
            <Briefcase className="h-4 w-4 text-[#0D8585] shrink-0" />
            <span>
              <strong className="text-[#064B50]">Experience:</strong>{' '}
              {guide.experienceYears} {guide.experienceYears === 1 ? 'year' : 'years'} guiding locally
            </span>
          </div>
        </div>

        {/* Footer Price + Actions */}
        <div className="pt-4 border-t border-[#064B50]/10 flex items-center justify-between gap-2">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[#183438]/55 font-semibold">
              Hourly Rate
            </p>
            <p className="font-heading text-lg font-extrabold text-[#064B50]">
              {formatINR(guide.hourlyRate)}
              <span className="text-xs font-medium text-[#183438]/60"> / hr</span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to={`/guides/${guide.id}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] px-3.5 py-2 text-xs font-bold text-[#064B50] hover:bg-[#064B50] hover:text-white transition"
            >
              View Profile
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            {showBookQuickAction && (
              <Link
                to={`/book/${guide.id}`}
                className="cta-shimmer hover:after:animate-shimmer rounded-xl bg-[#F28C28] px-3.5 py-2 text-xs font-bold text-white shadow-glow hover:bg-[#df7b18] transition"
              >
                Book
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
