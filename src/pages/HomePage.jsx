import React, { useMemo, useRef, useState } from 'react';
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
  Video,
  Star,
  Phone,
  Lock,
} from 'lucide-react';
import heroRatnagiri from '../assets/images/hero-ratnagiri.jpg';
import { RATNAGIRI_DESTINATIONS, LANGUAGES_LIST } from '../data/destinations';
import { useApp } from '../context/AppContext';
import DestinationCard from '../components/DestinationCard';
import GuideCard from '../components/GuideCard';
import { Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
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
  const heroImageY = useTransform(heroProgress, [0, 1], [0, shouldReduceMotion ? 0 : 24]);

  const [destination, setDestination] = useState('');
  const [travelDate, setTravelDate] = useState(addDaysISO(2));
  const [language, setLanguage] = useState('');

  const featuredGuides = useMemo(
    () => guides.filter((g) => g.verificationStatus === 'verified').slice(0, 3),
    [guides]
  );

  // Pull real reviews directly from guides data — no fabricated testimonials
  const testimonials = useMemo(() => {
    const collected = [];
    guides.forEach((guide) => {
      (guide.reviews || []).forEach((rev) => {
        collected.push({
          ...rev,
          guideId: guide.id,
          guideName: guide.name,
          isSampleDemo: guide.isSampleDemo,
        });
      });
    });
    return collected.slice(0, 3);
  }, [guides]);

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
      <section
        ref={heroRef}
        className="relative min-h-[580px] lg:min-h-[640px] flex items-center overflow-hidden bg-[#075B53]"
      >
        <motion.img
          src={heroRatnagiri}
          alt="Ratnagiri Konkan coastline at golden hour"
          style={{ y: heroImageY }}
          className="absolute inset-0 h-full w-full scale-105 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#075B53]/90 via-[#075B53]/70 to-[#1F2933]/35" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 w-full">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 px-3.5 py-1 text-xs font-medium text-[#F0C571] mb-5">
              <MapPin className="h-3.5 w-3.5 text-[#E98B36]" />
              Ratnagiri, Maharashtra • Hyperlocal Local Guide Booking
            </span>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[54px] font-bold text-white leading-[1.12] tracking-tight">
              Discover Ratnagiri Through{' '}
              <span className="text-[#F0C571]">Local Eyes.</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-white/90 leading-relaxed max-w-xl">
              Connect directly with hometown locals to explore sea forts, coastal trails, temples,
              and Ratnagiri’s living culture at your own pace.
            </p>
          </div>

          {/* Prominent Guide Search Bar */}
          <form
            onSubmit={handleHeroSearch}
            className="mt-9 rounded-2xl bg-white p-3.5 sm:p-4 shadow-elevated max-w-5xl"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
              <div>
                <label
                  htmlFor="hero-destination"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-[#52606D] mb-1.5"
                >
                  Destination
                </label>
                <div className="relative">
                  <MapPin className="h-4 w-4 text-[#075B53] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    id="hero-destination"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full rounded-xl border border-[#075B53]/15 bg-[#FAF5EC] pl-10 pr-3 py-3 text-sm font-medium text-[#1F2933] focus:border-[#075B53] focus:bg-white focus:outline-none"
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
                <label
                  htmlFor="hero-date"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-[#52606D] mb-1.5"
                >
                  Travel Date
                </label>
                <div className="relative">
                  <Calendar className="h-4 w-4 text-[#075B53] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="hero-date"
                    type="date"
                    min={getTodayISO()}
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full rounded-xl border border-[#075B53]/15 bg-[#FAF5EC] pl-10 pr-3 py-3 text-sm font-medium text-[#1F2933] focus:border-[#075B53] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="hero-language"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-[#52606D] mb-1.5"
                >
                  Preferred Language
                </label>
                <div className="relative">
                  <Languages className="h-4 w-4 text-[#075B53] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    id="hero-language"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full rounded-xl border border-[#075B53]/15 bg-[#FAF5EC] pl-10 pr-3 py-3 text-sm font-medium text-[#1F2933] focus:border-[#075B53] focus:bg-white focus:outline-none"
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
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#E98B36] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#D27624] transition h-[46px]"
              >
                <Search className="h-4 w-4" />
                <span>Search Guides</span>
              </button>
            </div>
          </form>

          {/* Secondary CTA */}
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <Link
              to="/become-guide"
              className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 backdrop-blur-sm px-4 py-2.5 text-sm font-semibold text-white hover:bg-white hover:text-[#075B53] transition"
            >
              <span>Become a Local Guide</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <span className="text-xs sm:text-sm text-white/85">
              <strong className="text-[#F0C571]">Rahi</strong> means traveller — Every Rahi Needs a Local.
            </span>
          </div>
        </div>
      </section>

      {/* VALUE STRIP */}
      <div className="bg-white border-b border-[#075B53]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm text-[#1F2933]">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-[#075B53] shrink-0" />
            <span>Admin-reviewed guide applications & intro video check</span>
          </div>
          <div className="flex items-center gap-2.5">
            <IndianRupee className="h-5 w-5 text-[#E98B36] shrink-0" />
            <span>Clear hourly & half-day ₹ pricing with zero hidden fees</span>
          </div>
          <div className="flex items-center gap-2.5">
            <CalendarCheck className="h-5 w-5 text-[#075B53] shrink-0" />
            <span>Real-time slot checking with double-booking protection</span>
          </div>
        </div>
      </div>

      {/* POPULAR DESTINATIONS */}
      <section className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#E98B36]">
              Explore Ratnagiri
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#1F2933] mt-1">
              Popular Destinations
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#52606D] max-w-2xl">
              From sea forts and coastal ridges to quiet spiritual villages, pair each stop with a
              local who knows its stories.
            </p>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#075B53] hover:text-[#E98B36] shrink-0 transition"
          >
            <span>Browse all guides</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {RATNAGIRI_DESTINATIONS.map((dest) => (
            <StaggerItem key={dest.id} className="h-full">
              <DestinationCard destination={dest} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* FEATURED LOCAL GUIDES */}
      <section className="py-16 lg:py-20 bg-white border-y border-[#075B53]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#075B53]">
                Meet Your Hosts
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#1F2933] mt-1">
                Featured Local Guides
              </h2>
            </div>
            <Link to="/explore" className="btn-teal shrink-0">
              <span>View All Guides</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mb-8 rounded-xl bg-[#FAF5EC] border border-[#E98B36]/25 px-4 py-3 flex items-start sm:items-center gap-2.5 text-xs text-[#52606D]">
            <Info className="h-4 w-4 text-[#E98B36] shrink-0 mt-0.5 sm:mt-0" />
            <span>
              <strong className="text-[#1F2933]">Sample Demonstration Profiles:</strong> Guide
              profiles, ratings, and availability shown below are demonstration data for this
              frontend preview.
            </span>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredGuides.map((guide) => (
              <StaggerItem key={guide.id} className="h-full">
                <GuideCard guide={guide} showBookQuickAction />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#E98B36]">
            How It Works
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#1F2933] mt-1">
            Three Simple Steps to a Local Trail
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#52606D]">
            Focused solely on tourist guide booking — no hotels, transport upsells, or package
            clutter.
          </p>
        </Reveal>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {[
            {
              step: '01',
              title: 'Discover',
              desc: 'Filter Ratnagiri guides by destination, date availability, language, experience, and hourly ₹ budget.',
              icon: Compass,
            },
            {
              step: '02',
              title: 'Connect',
              desc: 'Read each guide’s local story, areas covered, spoken languages, availability calendar, and reviews.',
              icon: Users,
            },
            {
              step: '03',
              title: 'Book',
              desc: 'Pick an open hourly or half-day timeslot and send a request directly to the guide with clear pricing.',
              icon: CalendarCheck,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.step} className="h-full">
                <div className="h-full rounded-2xl bg-white border border-[#075B53]/10 p-7 shadow-card flex flex-col">
                  <div className="flex items-center justify-between mb-5">
                    <div className="h-12 w-12 rounded-xl bg-[#075B53] text-white inline-flex items-center justify-center">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-heading text-2xl font-bold text-[#075B53]/20 tabular-nums">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#1F2933]">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#52606D] leading-relaxed">{item.desc}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </section>

      {/* WHY CHOOSE LOCAL GUIDES */}
      <section className="py-16 lg:py-20 bg-[#075B53] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-5 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#F0C571]">
                Why Choose Local Guides
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold leading-tight">
                Authentic Konkan Travel, Guided by Hometown Voices
              </h2>
              <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                Every beach and fort holds stories you won’t find on signs. Local guides share
                context, pacing, and cultural respect while earning fair part-time income.
              </p>
              <div className="pt-2">
                <Link to="/explore" className="btn-primary">
                  <span>Explore Guides</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: 'Cultural Context & Stories',
                  desc: 'Hear Konkani folklore, Maratha maritime history, and architectural stories from residents.',
                  icon: Sparkles,
                },
                {
                  title: 'Flexible Hourly & Half-Day Walks',
                  desc: 'Choose 1–4 hour single-stop walks or relaxed half-day trails tailored to families or solo travellers.',
                  icon: Clock,
                },
                {
                  title: 'Upfront ₹ Pricing',
                  desc: 'Itemized hourly and group estimates shown clearly before you send any request.',
                  icon: IndianRupee,
                },
                {
                  title: 'No Double-Booking Conflicts',
                  desc: 'Booked timeslots and blocked dates are disabled automatically across the schedule.',
                  icon: CheckCircle2,
                },
              ].map((perk) => {
                const Icon = perk.icon;
                return (
                  <div
                    key={perk.title}
                    className="rounded-2xl bg-white/8 border border-white/15 p-5"
                  >
                    <div className="rounded-xl bg-[#E98B36]/20 p-2.5 text-[#F0C571] w-fit mb-3.5">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-heading font-semibold text-base text-white">
                      {perk.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-white/75 leading-relaxed">
                      {perk.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* TRUST & SAFETY INFORMATION */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#075B53]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-10">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#075B53]">
              Trust & Safety
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#1F2933] mt-1">
              Thoughtful Safeguards for Tourists & Locals
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#52606D]">
              Practical workflows designed into the platform so both travellers and hosts know what
              to expect.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Video,
                title: 'Intro Video Review',
                desc: 'New guide applicants upload a short introduction video reviewed by admins before publishing.',
              },
              {
                icon: ShieldCheck,
                title: 'ID Verification Queue',
                desc: 'Guide profiles remain pending until government ID reference and local details are approved.',
              },
              {
                icon: Phone,
                title: 'Opt-In Safety Check-In',
                desc: 'Consent-based trip check-in tool in dashboards with nearest mapped station info and 112 access.',
              },
              {
                icon: Lock,
                title: 'No Card Collection',
                desc: 'Demo booking submits requests directly — no online card or payment data is collected.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-[#FAF5EC] border border-[#075B53]/10 p-5 space-y-2.5"
                >
                  <div className="h-10 w-10 rounded-xl bg-white border border-[#075B53]/10 flex items-center justify-center text-[#075B53]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-sm font-bold text-[#1F2933]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#52606D] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS (from actual guide.reviews sample data) */}
      {testimonials.length > 0 && (
        <section className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#E98B36]">
                Traveller Feedback
              </span>
              <h2 className="font-heading text-3xl font-bold text-[#1F2933] mt-1">
                Stories from Recent Walks
              </h2>
            </div>
            <span className="text-xs text-[#52606D] bg-white border border-[#075B53]/10 rounded-full px-3 py-1 w-fit">
              Sample reviews linked to demonstration profiles
            </span>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((rev) => (
              <figure
                key={rev.id}
                className="rounded-2xl bg-white border border-[#075B53]/10 p-6 shadow-card flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-0.5 text-[#E98B36]">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-[#E98B36]" />
                    ))}
                  </div>
                  <blockquote className="text-sm text-[#1F2933] leading-relaxed">
                    “{rev.comment}”
                  </blockquote>
                </div>
                <figcaption className="pt-4 border-t border-[#075B53]/10 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-semibold text-[#1F2933]">{rev.touristName}</p>
                    <p className="text-[#52606D]">{rev.date}</p>
                  </div>
                  <Link
                    to={`/guides/${rev.guideId}`}
                    className="font-semibold text-[#075B53] hover:text-[#E98B36] transition"
                  >
                    with {rev.guideName.split(' ')[0]} →
                  </Link>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* BECOME A LOCAL GUIDE CTA */}
      <section className="pb-20 pt-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="rounded-3xl bg-white border border-[#075B53]/12 p-8 sm:p-12 shadow-soft flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3 text-center lg:text-left">
            <span className="inline-block rounded-full bg-[#F5EBDD] px-3.5 py-1 text-xs font-semibold text-[#075B53]">
              Part-Time Guiding in Ratnagiri
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-[#1F2933]">
              Know Ratnagiri Like the Back of Your Hand?
            </h2>
            <p className="text-[#52606D] text-sm sm:text-base leading-relaxed">
              Turn your local knowledge into a meaningful part-time opportunity. Set your own
              hours, choose the spots you know best, and help travellers discover Konkan.
            </p>
          </div>

          <Link
            to="/become-guide"
            className="btn-primary px-7 py-3.5 text-base shrink-0"
          >
            <span>Register as a Guide</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
