import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  SlidersHorizontal,
  MapPin,
  Languages,
  IndianRupee,
  Star,
  Calendar,
  X,
  Info,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RATNAGIRI_DESTINATIONS, LANGUAGES_LIST } from '../data/destinations';
import GuideCard from '../components/GuideCard';
import { Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { EmptyState, LoadingState } from '../components/StateViews';
import { getDateSlotStatus } from '../utils/availability';
import { getTodayISO } from '../utils/formatters';

export default function ExploreGuidesPage() {
  const { guides, bookings } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [destination, setDestination] = useState(searchParams.get('destination') || '');
  const [language, setLanguage] = useState(searchParams.get('language') || '');
  const [maxPrice, setMaxPrice] = useState(Number(searchParams.get('maxPrice')) || 1000);
  const [minRating, setMinRating] = useState(Number(searchParams.get('rating')) || 0);
  const [dateFilter, setDateFilter] = useState(searchParams.get('date') || '');
  const [isFiltering, setIsFiltering] = useState(false);

  // Sync URL query param updates if user clicks footer/destination links while on Explore
  useEffect(() => {
    setDestination(searchParams.get('destination') || '');
    setLanguage(searchParams.get('language') || '');
    setDateFilter(searchParams.get('date') || '');
  }, [searchParams]);

  const triggerBriefLoad = () => {
    setIsFiltering(true);
    setTimeout(() => setIsFiltering(false), 180);
  };

  const resetFilters = () => {
    setQuery('');
    setDestination('');
    setLanguage('');
    setMaxPrice(1000);
    setMinRating(0);
    setDateFilter('');
    setSearchParams({});
    triggerBriefLoad();
  };

  const verifiedGuides = useMemo(
    () => guides.filter((g) => g.verificationStatus === 'verified'),
    [guides]
  );

  const filteredGuides = useMemo(() => {
    return verifiedGuides.filter((guide) => {
      if (query.trim()) {
        const q = query.toLowerCase();
        const matchesText =
          guide.name.toLowerCase().includes(q) ||
          guide.shortBio.toLowerCase().includes(q) ||
          guide.areasCovered.some((a) => a.toLowerCase().includes(q)) ||
          guide.languages.some((l) => l.toLowerCase().includes(q));
        if (!matchesText) return false;
      }

      if (destination && !guide.areasCovered.includes(destination)) {
        return false;
      }

      if (language && !guide.languages.includes(language)) {
        return false;
      }

      if (guide.hourlyRate > maxPrice) {
        return false;
      }

      if (guide.rating < minRating) {
        return false;
      }

      if (dateFilter) {
        const status = getDateSlotStatus({
          guide,
          dateStr: dateFilter,
          bookings,
          bookingType: 'hourly',
        });
        if (!status.isDateAvailable) return false;
      }

      return true;
    });
  }, [verifiedGuides, query, destination, language, maxPrice, minRating, dateFilter, bookings]);

  const hasActiveFilters =
    query || destination || language || maxPrice < 1000 || minRating > 0 || dateFilter;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <Reveal className="mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-[#F28C28]">
          Ratnagiri Local Directory
        </span>
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#064B50] mt-1">
          Explore Verified Local Guides
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#183438]/75 max-w-2xl">
          Filter by Ratnagiri destination, preferred language, hourly ₹ rate, rating, and live date
          availability.
        </p>
      </Reveal>

      {/* Filter Card */}
      <Reveal className="rounded-3xl bg-white border border-[#064B50]/10 p-5 sm:p-6 shadow-card mb-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-bold text-[#064B50]">
            <SlidersHorizontal className="h-4 w-4 text-[#F28C28]" />
            <span>Filter Local Guides</span>
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F28C28] hover:text-[#064B50] transition"
            >
              <X className="h-3.5 w-3.5" />
              <span>Clear all filters</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {/* Keyword Search */}
          <div>
            <label className="block text-xs font-semibold text-[#064B50] mb-1">
              Search Keyword
            </label>
            <div className="relative">
              <Search className="h-4 w-4 text-[#0D8585] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Name or trail..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] pl-10 pr-3 py-2.5 text-sm focus:border-[#0D8585] focus:outline-none"
              />
            </div>
          </div>

          {/* Destination */}
          <div>
            <label className="block text-xs font-semibold text-[#064B50] mb-1">
              Destination
            </label>
            <div className="relative">
              <MapPin className="h-4 w-4 text-[#0D8585] absolute left-3 top-1/2 -translate-y-1/2" />
              <select
                value={destination}
                onChange={(e) => {
                  setDestination(e.target.value);
                  triggerBriefLoad();
                }}
                className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] pl-10 pr-3 py-2.5 text-sm focus:border-[#0D8585] focus:outline-none"
              >
                <option value="">All Destinations</option>
                {RATNAGIRI_DESTINATIONS.map((d) => (
                  <option key={d.id} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Language */}
          <div>
            <label className="block text-xs font-semibold text-[#064B50] mb-1">
              Language
            </label>
            <div className="relative">
              <Languages className="h-4 w-4 text-[#0D8585] absolute left-3 top-1/2 -translate-y-1/2" />
              <select
                value={language}
                onChange={(e) => {
                  setLanguage(e.target.value);
                  triggerBriefLoad();
                }}
                className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] pl-10 pr-3 py-2.5 text-sm focus:border-[#0D8585] focus:outline-none"
              >
                <option value="">Any Language</option>
                {LANGUAGES_LIST.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Max Hourly Price */}
          <div>
            <label className="block text-xs font-semibold text-[#064B50] mb-1">
              Max Price: <span className="text-[#F28C28]">₹{maxPrice}/hr</span>
            </label>
            <div className="flex items-center gap-2 h-[42px] rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] px-3">
              <IndianRupee className="h-4 w-4 text-[#0D8585] shrink-0" />
              <input
                type="range"
                min={300}
                max={1000}
                step={25}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#F28C28]"
              />
            </div>
          </div>

          {/* Rating */}
          <div>
            <label className="block text-xs font-semibold text-[#064B50] mb-1">
              Minimum Rating
            </label>
            <div className="relative">
              <Star className="h-4 w-4 text-[#F28C28] absolute left-3 top-1/2 -translate-y-1/2" />
              <select
                value={minRating}
                onChange={(e) => {
                  setMinRating(Number(e.target.value));
                  triggerBriefLoad();
                }}
                className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] pl-10 pr-3 py-2.5 text-sm focus:border-[#0D8585] focus:outline-none"
              >
                <option value={0}>Any Rating</option>
                <option value={4.5}>4.5★ & above</option>
                <option value={4.8}>4.8★ & above</option>
                <option value={4.9}>4.9★ Top Rated</option>
              </select>
            </div>
          </div>

          {/* Availability Date */}
          <div>
            <label className="block text-xs font-semibold text-[#064B50] mb-1">
              Availability Date
            </label>
            <div className="relative">
              <Calendar className="h-4 w-4 text-[#0D8585] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="date"
                min={getTodayISO()}
                value={dateFilter}
                onChange={(e) => {
                  setDateFilter(e.target.value);
                  triggerBriefLoad();
                }}
                className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] pl-10 pr-3 py-2.5 text-sm focus:border-[#0D8585] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </Reveal>

      {/* Results Header */}
      <Reveal className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <p className="text-sm font-medium text-[#183438]/80">
          Showing <strong className="text-[#064B50]">{filteredGuides.length}</strong> verified
          local {filteredGuides.length === 1 ? 'guide' : 'guides'}
          {destination ? ` covering ${destination}` : ' across Ratnagiri'}
          {dateFilter ? ` available on ${dateFilter}` : ''}
        </p>

        <span className="inline-flex items-center gap-1.5 text-xs text-[#064B50]/75 bg-white border border-[#064B50]/10 rounded-full px-3 py-1">
          <Info className="h-3.5 w-3.5 text-[#F28C28]" />
          Sample demonstration data included
        </span>
      </Reveal>

      {/* Results Grid */}
      {isFiltering ? (
        <LoadingState message="Filtering local Ratnagiri guides..." />
      ) : filteredGuides.length === 0 ? (
        <EmptyState
          title="No guides match those exact filters"
          description="Try widening your hourly ₹ budget, selecting another Ratnagiri destination, or clearing the date filter."
          actionLabel="Reset All Filters"
          onAction={resetFilters}
        />
      ) : (
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredGuides.map((guide) => (
            <StaggerItem key={guide.id} className="h-full">
              <GuideCard guide={guide} showBookQuickAction />
            </StaggerItem>
          ))}
        </StaggerGrid>
      )}
    </div>
  );
}
