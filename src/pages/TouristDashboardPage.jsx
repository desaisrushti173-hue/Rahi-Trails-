import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarCheck,
  Clock,
  History,
  Ban,
  Heart,
  Settings,
  MapPin,
  User,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatDateDisplay, formatINR } from '../utils/formatters';
import { LANGUAGES_LIST } from '../data/destinations';
import StatusBadge from '../components/StatusBadge';
import GuideCard from '../components/GuideCard';
import { EmptyState } from '../components/StateViews';
import SafetyTracker from '../components/SafetyTracker';
import { ActivePill } from '../components/MotionPrimitives';

export default function TouristDashboardPage() {
  const {
    currentUser,
    bookings,
    guides,
    savedGuideIds,
    updateBookingStatus,
    updateTouristProfile,
    loginWithRoleDemo,
  } = useApp();

  const [activeTab, setActiveTab] = useState('upcoming');

  const activeTouristId =
    currentUser?.role === 'tourist' ? currentUser.id : 'tourist-1';
  const activeName =
    currentUser?.role === 'tourist' ? currentUser.name : 'Aarav Kulkarni';

  const [profileForm, setProfileForm] = useState({
    fullName: activeName,
    mobile: currentUser?.mobile || '9820112233',
    preferredLanguage: currentUser?.preferredLanguage || 'Marathi',
  });

  const myBookings = useMemo(
    () => bookings.filter((b) => b.touristId === activeTouristId),
    [bookings, activeTouristId]
  );

  const upcomingBookings = myBookings.filter((b) => b.status === 'accepted');
  const pendingRequests = myBookings.filter((b) => b.status === 'pending');
  const historyBookings = myBookings.filter((b) => b.status === 'completed');
  const cancelledBookings = myBookings.filter(
    (b) => b.status === 'cancelled' || b.status === 'rejected'
  );
  const savedGuides = guides.filter((g) => savedGuideIds.includes(g.id));

  const tabs = [
    { id: 'upcoming', label: 'Upcoming', count: upcomingBookings.length, icon: CalendarCheck },
    { id: 'pending', label: 'Pending', count: pendingRequests.length, icon: Clock },
    { id: 'history', label: 'History', count: historyBookings.length, icon: History },
    { id: 'cancelled', label: 'Cancelled', count: cancelledBookings.length, icon: Ban },
    { id: 'saved', label: 'Saved Guides', count: savedGuides.length, icon: Heart },
    { id: 'settings', label: 'Profile Settings', count: null, icon: Settings },
  ];

  const handleProfileSave = (e) => {
    e.preventDefault();
    if (currentUser?.role !== 'tourist') {
      loginWithRoleDemo('tourist');
    }
    updateTouristProfile(profileForm);
  };

  const renderBookingList = (list, emptyTitle, emptyDesc, allowCancel = false) => {
    if (list.length === 0) {
      return (
        <EmptyState
          title={emptyTitle}
          description={emptyDesc}
          actionLabel="Explore Local Guides"
          actionTo="/explore"
        />
      );
    }

    return (
      <div className="space-y-4">
        {list.map((b) => (
          <div
            key={b.id}
            className="rounded-3xl bg-white border border-[#064B50]/10 p-5 sm:p-6 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-bold text-[#0D8585] bg-[#0D8585]/10 px-2.5 py-0.5 rounded-full">
                  {b.id}
                </span>
                <StatusBadge status={b.status} />
                <span className="text-xs text-[#183438]/60">
                  {b.bookingType === 'half-day' ? 'Half-Day Trail' : `${b.hoursCount} hr tour`}
                </span>
              </div>

              <h3 className="font-heading text-lg font-bold text-[#064B50]">
                {b.destination} with{' '}
                <Link
                  to={`/guides/${b.guideId}`}
                  className="underline decoration-[#F28C28]/60 hover:text-[#F28C28]"
                >
                  {b.guideName}
                </Link>
              </h3>

              <div className="flex flex-wrap items-center gap-4 text-xs text-[#183438]/80">
                <span className="inline-flex items-center gap-1">
                  <CalendarCheck className="h-3.5 w-3.5 text-[#0D8585]" />
                  {formatDateDisplay(b.date)}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-[#F28C28]" />
                  {b.timeSlot}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[#0D8585]" />
                  {b.groupSize} {b.groupSize === 1 ? 'traveller' : 'travellers'}
                </span>
              </div>

              {b.guideNote && (
                <p className="text-xs text-[#064B50] bg-[#FFF9EF] rounded-xl px-3 py-2 border border-[#064B50]/10">
                  <strong>Guide note:</strong> {b.guideNote}
                </p>
              )}
            </div>

            <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0 border-t md:border-t-0 pt-3 md:pt-0 border-[#064B50]/10">
              <div className="text-left sm:text-right">
                <p className="text-[11px] uppercase tracking-wider text-[#183438]/55 font-semibold">
                  Estimate
                </p>
                <p className="font-heading text-xl font-extrabold text-[#064B50]">
                  {formatINR(b.priceBreakdown?.total)}
                </p>
              </div>

              {allowCancel && (
                <button
                  type="button"
                  onClick={() =>
                    updateBookingStatus(b.id, 'cancelled', 'Cancelled by traveller.')
                  }
                  className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-bold text-red-600 hover:bg-red-100 transition"
                >
                  Cancel Request
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="rounded-3xl bg-[#064B50] text-white p-6 sm:p-8 shadow-elevated flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-2xl bg-[#F28C28] flex items-center justify-center text-white shrink-0">
            <User className="h-7 w-7" />
          </div>
          <div>
            <span className="text-xs uppercase tracking-widest text-[#F4C76B] font-bold">
              Tourist Dashboard
            </span>
            <h1 className="font-heading text-2xl sm:text-3xl font-extrabold">
              Namaste, {activeName}
            </h1>
            <p className="text-xs sm:text-sm text-white/75">
              Track your Ratnagiri guide requests, saved locals, and trip history.
            </p>
          </div>
        </div>

        <Link
          to="/explore"
          className="cta-shimmer hover:after:animate-shimmer inline-flex items-center justify-center gap-2 rounded-xl bg-[#F28C28] px-5 py-3 text-sm font-bold text-white shadow-glow hover:bg-[#df7b18] transition shrink-0"
        >
          Book Another Guide
        </Link>
      </div>

      <SafetyTracker
        role="tourist"
        participantId={activeTouristId}
        bookingOptions={myBookings.filter(
          (booking) => booking.status === 'accepted' || booking.status === 'pending'
        )}
      />

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-bold border transition ${
                active
                  ? 'text-white border-[#064B50] shadow-sm'
                  : 'bg-white text-[#064B50] border-[#064B50]/15 hover:border-[#0D8585]'
              }`}
            >
              {active && (
                <ActivePill layoutId="tourist-dashboard-tab" className="rounded-2xl bg-[#064B50]" />
              )}
              <Icon className="relative z-10 h-4 w-4" />
              <span className="relative z-10">{tab.label}</span>
              {tab.count !== null && (
                <span
                  className={`relative z-10 rounded-full px-2 py-0.5 text-[11px] ${
                    active ? 'bg-white/20 text-white' : 'bg-[#FFF9EF] text-[#064B50]'
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Content Panels */}
      {activeTab === 'upcoming' &&
        renderBookingList(
          upcomingBookings,
          'No upcoming confirmed tours',
          'Once a local guide accepts your booking request, it will appear here.',
          true
        )}

      {activeTab === 'pending' &&
        renderBookingList(
          pendingRequests,
          'No pending booking requests',
          'Explore local guides across Ratnagiri and pick a timeslot to send a request.',
          true
        )}

      {activeTab === 'history' &&
        renderBookingList(
          historyBookings,
          'No completed tours yet',
          'Completed Ratnagiri walks and trails will appear in your history.'
        )}

      {activeTab === 'cancelled' &&
        renderBookingList(
          cancelledBookings,
          'No cancelled bookings',
          'Any cancelled or declined requests will appear here.'
        )}

      {activeTab === 'saved' &&
        (savedGuides.length === 0 ? (
          <EmptyState
            title="No saved guides yet"
            description="Tap the heart icon on any Ratnagiri guide profile to save them for your trip."
            actionLabel="Browse Guides"
            actionTo="/explore"
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedGuides.map((g) => (
              <GuideCard key={g.id} guide={g} showBookQuickAction />
            ))}
          </div>
        ))}

      {activeTab === 'settings' && (
        <div className="max-w-xl rounded-3xl bg-white border border-[#064B50]/10 p-6 sm:p-8 shadow-card">
          <h2 className="font-heading text-xl font-bold text-[#064B50] mb-1">
            Profile Settings
          </h2>
          <p className="text-xs text-[#183438]/70 mb-5">
            Keep your traveller details up to date for smooth guide coordination.
          </p>

          <form onSubmit={handleProfileSave} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#064B50] mb-1">Full Name</label>
              <input
                type="text"
                required
                value={profileForm.fullName}
                onChange={(e) =>
                  setProfileForm((prev) => ({ ...prev, fullName: e.target.value }))
                }
                className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] px-3.5 py-2.5 text-sm focus:border-[#0D8585] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#064B50] mb-1">
                Mobile Number
              </label>
              <input
                type="tel"
                required
                value={profileForm.mobile}
                onChange={(e) =>
                  setProfileForm((prev) => ({ ...prev, mobile: e.target.value }))
                }
                className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] px-3.5 py-2.5 text-sm focus:border-[#0D8585] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#064B50] mb-1">
                Preferred Guiding Language
              </label>
              <select
                value={profileForm.preferredLanguage}
                onChange={(e) =>
                  setProfileForm((prev) => ({
                    ...prev,
                    preferredLanguage: e.target.value,
                  }))
                }
                className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] px-3.5 py-2.5 text-sm focus:border-[#0D8585] focus:outline-none"
              >
                {LANGUAGES_LIST.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#064B50] px-5 py-3 text-sm font-bold text-white hover:bg-[#0D8585] transition"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Save Profile Settings</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
