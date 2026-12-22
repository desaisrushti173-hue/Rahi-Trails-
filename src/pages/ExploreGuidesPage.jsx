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
  Briefcase,
  ArrowUpDown,
  X,
  Info,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RATNAGIRI_DESTINATIONS, LANGUAGES_LIST } from '../data/destinations';
import GuideCard from '../components/GuideCard';
import { Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { EmptyState } from '../components/StateViews';
import { GuideCardSkeleton } from '../components/SkeletonLoaders';
import { getDateSlotStatus } from '../utils/availability';
import { getTodayISO } from '../utils/formatters';

export default function ExploreGuidesPage() {
  const { guides, bookings } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [destination, setDestination] = useState(searchParams.get('destination') || '');
  const [language, setLanguage] = useState(searchParams.get('language') || '');
  const [maxPrice, setMaxPrice] = useState(Number(searchParams.get('maxPrice')) || 1000);
  const [minExperience, setMinExperience] = useState(0);
  const [minRating, setMinRating] = useState(Number(searchParams.get('rating')) || 0);
  const [dateFilter, setDateFilter] = useState(searchParams.get('date') || '');
  const [sortBy, setSortBy] = useState('recommended');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [isFiltering, setIsFiltering] = useState(false);

  useEffect(() => {
    setDestination(searchParams.get('destination') || '');
    setLanguage(searchParams.get('language') || '');
    setDateFilter(searchParams.get('date') || '');
  }, [searchParams]);

  const triggerBriefLoad = () => {
    setIsFiltering(true);
    window.setTimeout(() => setIsFiltering(false), 180);
  };

  const resetFilters = () => {
    setQuery('');
    setDestination('');
    setLanguage('');
    setMaxPrice(1000);
    setMinExperience(0);
    setMinRating(0);
    setDateFilter('');
    setSortBy('recommended');
    setSearchParams({});
    triggerBriefLoad();
  };

  const verifiedGuides = useMemo(
    () => guides.filter((g) => g.verificationStatus === 'verified'),
    [guides]
  );

  const filteredAndSortedGuides = useMemo(() => {
    const filtered = verifiedGuides.filter((guide) => {
      if (query.trim()) {
        const q = query.toLowerCase();
        const matchesText =
          guide.name.toLowerCase().includes(q) ||
          guide.shortBio.toLowerCase().includes(q) ||
          guide.areasCovered.some((a) => a.toLowerCase().includes(q)) ||
          guide.languages.some((l) => l.toLowerCase().includes(q));
        if (!matchesText) return false;
      }

      if (destination && !guide.areasCovered.includes(destination)) return false;
      if (language && !guide.languages.includes(language)) return false;
      if (guide.hourlyRate > maxPrice) return false;
      if ((guide.experienceYears || 0) < minExperience) return false;
      if (guide.rating < minRating) return false;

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

    const sorted = [...filtered];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.hourlyRate - b.hourlyRate);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.hourlyRate - a.hourlyRate);
    else if (sortBy === 'experience-desc')
      sorted.sort((a, b) => (b.experienceYears || 0) - (a.experienceYears || 0));
    else if (sortBy === 'rating-desc') sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));

    return sorted;
  }, [
    verifiedGuides,
    query,
    destination,
    language,
    maxPrice,
    minExperience,
    minRating,
    dateFilter,
    sortBy,
    bookings,
  ]);

  const activeChips = [
    destination && { key: 'destination', label: `Location: ${destination}`, clear: () => setDestination('') },
    language && { key: 'language', label: `Language: ${language}`, clear: () => setLanguage('') },
    maxPrice < 1000 && { key: 'price', label: `Max ₹${maxPrice}/hr`, clear: () => setMaxPrice(1000) },
    minExperience > 0 && { key: 'exp', label: `${minExperience}+ yrs exp`, clear: () => setMinExperience(0) },
    minRating > 0 && { key: 'rating', label: `${minRating}★+`, clear: () => setMinRating(0) },
    dateFilter && { key: 'date', label: `Date: ${dateFilter}`, clear: () => setDateFilter('') },
    query.trim() && { key: 'query', label: `"${query.trim()}"`, clear: () => setQuery('') },
  ].filter(Boolean);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      {/* Header */}
      <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#E98B36]">
            Guide Discovery
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#1F2933] mt-1">
            Explore Ratnagiri Local Guides
          </h1>
          <p className="mt-1.5 text-sm text-[#52606D] max-w-2xl">
            Filter by location, language, hourly ₹ rate, experience, rating, and real-time date
            availability.
          </p>
        </div>

        {/* Sort Control */}
        <div className="flex items-center gap-2 shrink-0">
          <ArrowUpDown className="h-4 w-4 text-[#075B53]" />
          <label htmlFor="sort-guides" className="sr-only">
            Sort guides
          </label>
          <select
            id="sort-guides"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-xl border border-[#075B53]/15 bg-white px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#1F2933] shadow-sm focus:border-[#075B53] focus:outline-none"
          >
            <option value="recommended">Sort: Recommended</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="experience-desc">Experience: Most Experienced</option>
            <option value="rating-desc">Rating: Highest First</option>
          </select>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center gap-1.5 rounded-xl border border-[#075B53]/20 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#075B53]"
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>Filters{activeChips.length ? ` (${activeChips.length})` : ''}</span>
          </button>
        </div>
      </Reveal>

      {/* Filter Panel */}
      <div
        className={`rounded-2xl bg-white border border-[#075B53]/10 p-5 shadow-card space-y-4 ${
          mobileFiltersOpen ? 'block' : 'hidden lg:block'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#075B53]">
            <SlidersHorizontal className="h-4 w-4 text-[#E98B36]" />
            Refine Results
          </span>
          {activeChips.length > 0 && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#E98B36] hover:text-[#075B53] transition"
            >
              <X className="h-3.5 w-3.5" />
              Clear all
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3.5">
          {/* Keyword */}
          <div className="sm:col-span-2 lg:col-span-2 xl:col-span-1">
            <label className="block text-[11px] font-semibold text-[#52606D] mb-1">
              Keyword
            </label>
            <div className="relative">
              <Search className="h-4 w-4 text-[#075B53] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Name or trail..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="input-field pl-9 py-2"
              />
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="block text-[11px] font-semibold text-[#52606D] mb-1">
              Location
            </label>
            <div className="relative">
              <MapPin className="h-4 w-4 text-[#075B53] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={destination}
                onChange={(e) => {
                  setDestination(e.target.value);
                  triggerBriefLoad();
                }}
                className="input-field pl-9 py-2"
              >
                <option value="">All Spots</option>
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
            <label className="block text-[11px] font-semibold text-[#52606D] mb-1">
              Language
            </label>
            <div className="relative">
              <Languages className="h-4 w-4 text-[#075B53] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={language}
                onChange={(e) => {
                  setLanguage(e.target.value);
                  triggerBriefLoad();
                }}
                className="input-field pl-9 py-2"
              >
                <option value="">Any</option>
                {LANGUAGES_LIST.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Experience */}
          <div>
            <label className="block text-[11px] font-semibold text-[#52606D] mb-1">
              Experience
            </label>
            <div className="relative">
              <Briefcase className="h-4 w-4 text-[#075B53] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={minExperience}
                onChange={(e) => {
                  setMinExperience(Number(e.target.value));
                  triggerBriefLoad();
                }}
                className="input-field pl-9 py-2"
              >
                <option value={0}>Any</option>
                <option value={2}>2+ years</option>
                <option value={3}>3+ years</option>
                <option value={4}>4+ years</option>
              </select>
            </div>
          </div>

          {/* Price */}
          <div>
            <label className="block text-[11px] font-semibold text-[#52606D] mb-1">
              Max Price: <span className="text-[#E98B36] font-bold">₹{maxPrice}/hr</span>
            </label>
            <div className="flex items-center gap-2 h-[38px] rounded-xl border border-[#075B53]/15 bg-[#FAF5EC] px-3">
              <IndianRupee className="h-3.5 w-3.5 text-[#075B53] shrink-0" />
              <input
                type="range"
                min={350}
                max={1000}
                step={25}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#E98B36]"
                aria-label="Maximum hourly price"
              />
            </div>
          </div>

          {/* Rating */}
          <div>
            <label className="block text-[11px] font-semibold text-[#52606D] mb-1">
              Min Rating
            </label>
            <div className="relative">
              <Star className="h-4 w-4 text-[#E98B36] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={minRating}
                onChange={(e) => {
                  setMinRating(Number(e.target.value));
                  triggerBriefLoad();
                }}
                className="input-field pl-9 py-2"
              >
                <option value={0}>Any</option>
                <option value={4.5}>4.5★ & up</option>
                <option value={4.8}>4.8★ & up</option>
                <option value={4.9}>4.9★</option>
              </select>
            </div>
          </div>

          {/* Date Availability */}
          <div>
            <label className="block text-[11px] font-semibold text-[#52606D] mb-1">
              Availability Date
            </label>
            <div className="relative">
              <Calendar className="h-4 w-4 text-[#075B53] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="date"
                min={getTodayISO()}
                value={dateFilter}
                onChange={(e) => {
                  setDateFilter(e.target.value);
                  triggerBriefLoad();
                }}
                className="input-field pl-9 py-2"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Active Chips & Results Meta */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm text-[#52606D]">
            Showing{' '}
            <strong className="text-[#1F2933] tabular-nums">
              {filteredAndSortedGuides.length}
            </strong>{' '}
            {filteredAndSortedGuides.length === 1 ? 'guide' : 'guides'}
            {destination ? ` covering ${destination}` : ' across Ratnagiri'}
          </p>
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={() => {
                chip.clear();
                triggerBriefLoad();
              }}
              className="inline-flex items-center gap-1 rounded-full bg-white border border-[#075B53]/15 px-2.5 py-0.5 text-xs font-medium text-[#075B53] hover:border-[#E98B36] transition"
            >
              <span>{chip.label}</span>
              <X className="h-3 w-3" />
            </button>
          ))}
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs text-[#52606D] bg-white border border-[#075B53]/10 rounded-full px-3 py-1">
          <Info className="h-3.5 w-3.5 text-[#E98B36]" />
          Sample demonstration data
        </span>
      </div>

      {/* Grid / Skeleton / Empty */}
      {isFiltering ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((k) => (
            <GuideCardSkeleton key={k} />
          ))}
        </div>
      ) : filteredAndSortedGuides.length === 0 ? (
        <EmptyState
          title="No guides match those filters"
          description="Try raising your hourly ₹ budget, lowering the experience filter, or picking a different Ratnagiri destination."
          actionLabel="Reset All Filters"
          onAction={resetFilters}
        />
      ) : (
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAndSortedGuides.map((guide) => (
            <StaggerItem key={guide.id} className="h-full">
              <GuideCard guide={guide} showBookQuickAction selectedDate={dateFilter} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      )}
    </div>
  );
}
