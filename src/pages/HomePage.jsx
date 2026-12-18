import React, { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  MapPin,
  Calendar,
  Languages,
  Compass,
  Users,
  CalendarCheck,
  ShieldCheck,
  Sparkles,
  Clock,
  IndianRupee,
  CheckCircle2,
  ArrowRight,
  Info,
} from 'lucide-react';
import heroRatnagiri from '../assets/images/hero-ratnagiri.jpg';
import { RATNAGIRI_DESTINATIONS, LANGUAGES_LIST } from '../data/destinations';
import { useApp } from '../context/AppContext';
import DestinationCard from '../components/DestinationCard';
import GuideCard from '../components/GuideCard';
import { AmbientGlow, Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { addDaysISO, getTodayISO } from '../utils/formatters';

export default function HomePage() {
  const { guides } = useApp();
  const navigate = useNavigate();
  const heroRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(heroProgress, [0, 1], [0, shouldReduceMotion ? 0 : 28]);

  const [destination, setDestination] = useState('');
  const [travelDate, setTravelDate] = useState(addDaysISO(2));
  const [language, setLanguage] = useState('');

  const featuredGuides = guides
    .filter((g) => g.verificationStatus === 'verified')
    .slice(0, 3);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination) params.set('destination', destination);
    if (travelDate) params.set('date', travelDate);
    if (language) params.set('language', language);
    navigate(`/explore?${params.toString()}`);
  };

  return (
    <div>
      {/* HERO SECTION */}
      <section ref={heroRef} className="relative min-h-[600px] lg:min-h-[650px] flex items-center overflow-hidden">
        <motion.img
          src={heroRatnagiri}
          alt="Ratnagiri Konkan Coastline at Golden Hour"
          style={{ y: heroImageY }}
          className="absolute inset-0 h-full w-full scale-105 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#064B50]/90 via-[#064B50]/75 to-[#064B50]/45" />
        <AmbientGlow className="z-[1] opacity-40" />

        <Reveal className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 w-full">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-4 py-1.5 text-xs font-semibold text-[#F4C76B] mb-5">
              <MapPin className="h-3.5 w-3.5 text-[#F28C28]" />
              Ratnagiri, Maharashtra • Hyperlocal Tourist Guide Network
            </span>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.12] tracking-tight">
              Explore Ratnagiri Through{' '}
              <span className="text-[#F4C76B]">Local Eyes.</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-white/90 max-w-2xl leading-relaxed">
              Discover hidden gems, experience local culture and explore Ratnagiri with people who
              know it best.
            </p>
          </div>

          {/* Guide Search Bar */}
          <form
            onSubmit={handleHeroSearch}
            className="mt-8 rounded-3xl bg-white/95 backdrop-blur-md p-4 sm:p-5 shadow-elevated border border-white/50 max-w-5xl"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3.5 items-end">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#064B50] mb-1.5">
                  Destination
                </label>
                <div className="relative">
                  <MapPin className="h-4 w-4 text-[#0D8585] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] pl-11 pr-3 py-3 text-sm font-medium text-[#183438] focus:border-[#0D8585] focus:outline-none focus:ring-2 focus:ring-[#0D8585]/20"
                  >
                    <option value="">All Ratnagiri Spots</option>
                    {RATNAGIRI_DESTINATIONS.map((d) => (
                      <option key={d.id} value={d.name}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#064B50] mb-1.5">
                  Travel Date
                </label>
                <div className="relative">
                  <Calendar className="h-4 w-4 text-[#0D8585] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="date"
                    min={getTodayISO()}
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] pl-11 pr-3 py-3 text-sm font-medium text-[#183438] focus:border-[#0D8585] focus:outline-none focus:ring-2 focus:ring-[#0D8585]/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#064B50] mb-1.5">
                  Preferred Language
                </label>
                <div className="relative">
                  <Languages className="h-4 w-4 text-[#0D8585] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] pl-11 pr-3 py-3 text-sm font-medium text-[#183438] focus:border-[#0D8585] focus:outline-none focus:ring-2 focus:ring-[#0D8585]/20"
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

              <button
                type="submit"
                className="cta-shimmer hover:after:animate-shimmer w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#F28C28] px-6 py-3.5 text-sm font-bold text-white shadow-glow hover:bg-[#df7b18] active:scale-[0.99] transition"
              >
                <Search className="h-4 w-4" />
                <span>Search Guides</span>
              </button>
            </div>
          </form>

          {/* Secondary CTA */}
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              to="/become-guide"
              className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/15 backdrop-blur-sm px-5 py-2.5 text-sm font-semibold text-white hover:bg-white hover:text-[#064B50] transition"
            >
              <span>Become a Local Guide</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <span className="text-xs sm:text-sm text-white/80">
              <strong className="text-[#F4C76B]">Rahi</strong> means a traveller — Every Rahi Needs a Local.
            </span>
          </div>
        </Reveal>
      </section>

      {/* POPULAR DESTINATIONS */}
      <section className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#F28C28]">
              Iconic Konkan Trails
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#064B50] mt-1">
              Popular Destinations in Ratnagiri
            </h2>
            <p className="mt-2 text-[#183438]/75 max-w-2xl">
              From 17th-century sea forts to quiet spiritual villages and twin crescent beaches,
              pair each stop with a storyteller who grew up nearby.
            </p>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0D8585] hover:text-[#064B50] shrink-0"
          >
            <span>See all local guides</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {RATNAGIRI_DESTINATIONS.map((dest) => (
            <StaggerItem key={dest.id} className="h-full">
              <DestinationCard destination={dest} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* HOW RAHITRAILS WORKS */}
      <section id="how-it-works" className="relative overflow-hidden py-16 lg:py-20 bg-white border-y border-[#064B50]/10">
        <AmbientGlow />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0D8585]">
              Simple 3-Step Journey
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#064B50] mt-1">
              How RAHITrails Works
            </h2>
            <p className="mt-2 text-[#183438]/75">
              Dedicated exclusively to connecting travellers with vetted part-time Ratnagiri locals.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Discover',
                desc: 'Find local guides based on destination, travel date, and preferred language.',
                icon: Compass,
                accent: 'bg-[#064B50] text-white',
              },
              {
                step: '02',
                title: 'Connect',
                desc: 'Explore guide profiles, languages spoken, local stories, experience, and verified ratings.',
                icon: Users,
                accent: 'bg-[#0D8585] text-white',
              },
              {
                step: '03',
                title: 'Book',
                desc: 'Select an open hourly or half-day timeslot and submit your booking request.',
                icon: CalendarCheck,
                accent: 'bg-[#F28C28] text-white',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.step} className="h-full">
                  <div className="relative rounded-3xl bg-[#FFF9EF] border border-[#064B50]/10 p-7 shadow-card hover:shadow-soft transition h-full">
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className={`h-13 w-13 p-3.5 rounded-2xl inline-flex items-center justify-center ${item.accent}`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="font-heading text-3xl font-extrabold text-[#064B50]/15">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="font-heading text-xl font-bold text-[#064B50]">{item.title}</h3>
                    <p className="mt-2 text-sm text-[#183438]/80 leading-relaxed">{item.desc}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* FEATURED LOCAL GUIDES */}
      <section className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#F28C28]">
              Meet Our Locals
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#064B50] mt-1">
              Featured Local Guides
            </h2>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 rounded-xl bg-[#064B50] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0D8585] transition shrink-0"
          >
            <span>Explore All Guides</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        {/* Clear Demonstration Data Notice */}
        <Reveal className="mb-8 rounded-2xl bg-[#F4C76B]/25 border border-[#F28C28]/30 px-4 py-3 flex items-center gap-3 text-xs sm:text-sm text-[#064B50]">
          <Info className="h-4 w-4 text-[#F28C28] shrink-0" />
          <span>
            <strong>Demonstration Data Notice:</strong> Featured profiles below are realistic
            sample Ratnagiri guide profiles created to demonstrate discovery, filtering, and
            live slot booking.
          </span>
        </Reveal>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {featuredGuides.map((guide) => (
            <StaggerItem key={guide.id} className="h-full">
              <GuideCard guide={guide} showBookQuickAction />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* WHY CHOOSE RAHITRAILS */}
      <section className="py-16 lg:py-20 bg-[#064B50] text-white">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-block rounded-full bg-[#F28C28]/20 border border-[#F28C28]/40 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#F4C76B]">
                Why RAHITrails
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold leading-tight">
                Authentic Konkan Travel, Built on Local Trust
              </h2>
              <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                We focus 100% on tourist guide booking — no hotels, no transport upsells, no crowded
                package buses. Just genuine human connection with locals who cherish Ratnagiri.
              </p>
              <div className="pt-2">
                <Link
                  to="/explore"
                  className="cta-shimmer hover:after:animate-shimmer inline-flex items-center gap-2 rounded-xl bg-[#F28C28] px-5 py-3 text-sm font-bold text-white shadow-glow hover:bg-[#df7b18] transition"
                >
                  <span>Find Your Local Guide</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: 'Verified Local Guides',
                  desc: 'Every guide submits government ID and local details reviewed by our admin team before going live.',
                  icon: ShieldCheck,
                },
                {
                  title: 'Authentic Local Experiences',
                  desc: 'Hear regional folklore, Maratha maritime history, and offbeat stories you won’t find in brochures.',
                  icon: Sparkles,
                },
                {
                  title: 'Flexible Part-Time Guide Services',
                  desc: 'Book by the hour or choose a relaxed 4-hour half-day trail tailored to your pace.',
                  icon: Clock,
                },
                {
                  title: 'Transparent Pricing',
                  desc: 'Clear upfront ₹ hourly rates and itemized cost breakdowns before you send a request.',
                  icon: IndianRupee,
                },
                {
                  title: 'Convenient Online Booking',
                  desc: 'Live timeslot availability prevents double-booking and keeps schedules synced for everyone.',
                  icon: CheckCircle2,
                },
              ].map((perk, idx) => {
                const Icon = perk.icon;
                return (
                  <div
                    key={perk.title}
                    className={`rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-5 ${
                      idx === 4 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="rounded-xl bg-[#F28C28]/20 p-2.5 text-[#F4C76B] shrink-0">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-heading font-bold text-base text-white">
                          {perk.title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-white/75 leading-relaxed">
                          {perk.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </section>

      {/* BECOME A GUIDE CTA SECTION */}
      <section className="relative overflow-hidden py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AmbientGlow />
        <Reveal className="relative z-10 rounded-3xl bg-gradient-to-br from-[#F4C76B]/35 via-white to-[#0D8585]/15 border border-[#064B50]/15 p-8 sm:p-12 shadow-soft flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3 text-center lg:text-left">
            <span className="inline-block rounded-full bg-[#064B50]/10 px-3.5 py-1 text-xs font-bold text-[#064B50]">
              Earn Part-Time Sharing Your Hometown
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#064B50]">
              Know Ratnagiri Like the Back of Your Hand?
            </h2>
            <p className="text-[#183438]/80 text-base leading-relaxed">
              Turn your local knowledge into an earning opportunity. Become a part-time guide and
              help travellers discover your hometown.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <Link
              to="/become-guide"
              className="cta-shimmer hover:after:animate-shimmer inline-flex items-center gap-2 rounded-2xl bg-[#F28C28] px-7 py-4 text-base font-bold text-white shadow-glow hover:bg-[#df7b18] transition"
            >
              <span>Register as a Guide</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
