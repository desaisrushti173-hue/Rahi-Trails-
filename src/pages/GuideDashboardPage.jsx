import React, { useState, useMemo, useEffect } from 'react';
import { ActivePill } from '../components/MotionPrimitives';
import {
  Bell,
  CheckCircle2,
  XCircle,
  Calendar,
  IndianRupee,
  Clock,
  Plus,
  Trash2,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatDateDisplay, formatINR, getTodayISO } from '../utils/formatters';
import { DEFAULT_SLOTS } from '../utils/availability';
import StatusBadge from '../components/StatusBadge';
import { EmptyState } from '../components/StateViews';
import GuideIntroVideo from '../components/GuideIntroVideo';
import SafetyTracker from '../components/SafetyTracker';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function GuideDashboardPage() {
  const {
    guides,
    bookings,
    currentUser,
    updateBookingStatus,
    updateGuideAvailability,
    showToast,
  } = useApp();

  // Select active guide: logged-in guide if role === 'guide', otherwise guide-1 for demo
  const activeGuide = useMemo(() => {
    if (currentUser?.role === 'guide') {
      const matched = guides.find((g) => g.id === currentUser.id);
      if (matched) return matched;
    }
    return guides[0];
  }, [guides, currentUser]);

  const [activeTab, setActiveTab] = useState('requests');
  const [replyNote, setReplyNote] = useState({});

  // Availability form state
  const [availDays, setAvailDays] = useState(
    activeGuide?.availability?.days || WEEKDAYS
  );
  const [workHours, setWorkHours] = useState(
    activeGuide?.availability?.workingHours || { start: '07:00', end: '19:00' }
  );
  const [slots, setSlots] = useState(
    activeGuide?.availability?.slots || DEFAULT_SLOTS
  );
  const [blockedDates, setBlockedDates] = useState(
    activeGuide?.availability?.blockedDates || []
  );
  const [newSlotInput, setNewSlotInput] = useState('');
  const [newBlockedDate, setNewBlockedDate] = useState('');

  useEffect(() => {
    if (activeGuide?.availability) {
      setAvailDays(activeGuide.availability.days || WEEKDAYS);
      setWorkHours(
        activeGuide.availability.workingHours || { start: '07:00', end: '19:00' }
      );
      setSlots(activeGuide.availability.slots || DEFAULT_SLOTS);
      setBlockedDates(activeGuide.availability.blockedDates || []);
    }
  }, [activeGuide]);

  const guideBookings = useMemo(
    () => bookings.filter((b) => b.guideId === activeGuide?.id),
    [bookings, activeGuide]
  );

  const pendingBookings = guideBookings.filter((b) => b.status === 'pending');
  const acceptedBookings = guideBookings.filter((b) => b.status === 'accepted');
  const completedBookings = guideBookings.filter((b) => b.status === 'completed');
  const rejectedBookings = guideBookings.filter(
    (b) => b.status === 'rejected' || b.status === 'cancelled'
  );

  const totalEarned = completedBookings.reduce(
    (sum, b) => sum + (b.priceBreakdown?.baseFee || 0) + (b.priceBreakdown?.groupAddon || 0),
    0
  );
  const upcomingPotential = acceptedBookings.reduce(
    (sum, b) => sum + (b.priceBreakdown?.baseFee || 0) + (b.priceBreakdown?.groupAddon || 0),
    0
  );

  const toggleDay = (day) => {
    setAvailDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const toggleSlot = (slotLabel) => {
    const hasBookingOnSlot = guideBookings.some(
      (b) =>
        (b.status === 'pending' || b.status === 'accepted') &&
        b.timeSlot === slotLabel
    );
    if (slots.includes(slotLabel) && hasBookingOnSlot) {
      showToast(
        `Cannot remove "${slotLabel}" while an active booking uses this slot.`,
        'error'
      );
      return;
    }
    setSlots((prev) =>
      prev.includes(slotLabel)
        ? prev.filter((s) => s !== slotLabel)
        : [...prev, slotLabel]
    );
  };

  const handleAddCustomSlot = () => {
    const clean = newSlotInput.trim();
    if (!clean) return;
    if (slots.includes(clean)) {
      showToast('This booking slot already exists.', 'info');
      return;
    }
    setSlots((prev) => [...prev, clean]);
    setNewSlotInput('');
  };

  const handleAddBlockedDate = () => {
    if (!newBlockedDate) return;
    const conflict = guideBookings.find(
      (b) =>
        b.date === newBlockedDate &&
        (b.status === 'pending' || b.status === 'accepted')
    );
    if (conflict) {
      showToast(
        `Cannot block ${newBlockedDate}: booking ${conflict.id} is active on this date.`,
        'error'
      );
      return;
    }
    if (!blockedDates.includes(newBlockedDate)) {
      setBlockedDates((prev) => [...prev, newBlockedDate]);
    }
    setNewBlockedDate('');
  };

  const handleSaveSchedule = (e) => {
    e.preventDefault();
    if (availDays.length === 0) {
      showToast('Select at least one working day.', 'error');
      return;
    }
    if (slots.length === 0) {
      showToast('Keep at least one booking timeslot enabled.', 'error');
      return;
    }
    updateGuideAvailability(activeGuide.id, {
      days: availDays,
      workingHours: workHours,
      slots,
      blockedDates,
    });
  };

  if (!activeGuide) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-[#064B50] text-white p-6 sm:p-8 shadow-elevated flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={activeGuide.avatar}
            alt={activeGuide.name}
            className="h-16 w-16 rounded-2xl object-cover object-top ring-2 ring-[#F4C76B]"
          />
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs uppercase tracking-widest text-[#F4C76B] font-bold">
                Local Guide Workspace
              </span>
              <StatusBadge status={activeGuide.verificationStatus} />
            </div>
            <h1 className="font-heading text-2xl sm:text-3xl font-extrabold mt-0.5">
              {activeGuide.name}
            </h1>
            <p className="text-xs sm:text-sm text-white/75">
              Covering: {activeGuide.areasCovered.join(' • ')}
            </p>
          </div>
        </div>

        {/* Earnings Overview Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-3">
            <p className="text-[11px] text-white/70 uppercase font-semibold">Earned (Completed)</p>
            <p className="font-heading text-xl font-extrabold text-[#F4C76B]">
              {formatINR(totalEarned)}
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-3">
            <p className="text-[11px] text-white/70 uppercase font-semibold">Upcoming Value</p>
            <p className="font-heading text-xl font-extrabold text-white">
              {formatINR(upcomingPotential)}
            </p>
          </div>
          <div className="col-span-2 sm:col-span-1 rounded-2xl bg-white/10 border border-white/15 px-4 py-3">
            <p className="text-[11px] text-white/70 uppercase font-semibold">Hourly Rate</p>
            <p className="font-heading text-xl font-extrabold text-white">
              {formatINR(activeGuide.hourlyRate)}/hr
            </p>
          </div>
        </div>
      </div>

      {/* Pending Verification Alert */}
      {activeGuide.verificationStatus === 'pending' && (
        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3 text-sm text-amber-900">
          <AlertCircle className="h-5 w-5 text-[#F28C28] shrink-0 mt-0.5" />
          <div>
            <strong>Profile Pending Admin Verification:</strong> Your guide profile has been
            submitted and is waiting in the Admin Console queue. You can already set up your
            availability slots below. (Switch to <em>Admin View</em> in the top bar to approve it!)
          </div>
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-3xl border border-[#064B50]/10 bg-white p-5 shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-heading text-base font-bold text-[#064B50]">
              Introduction video review
            </h2>
            <span className="rounded-full bg-[#F4C76B]/30 px-3 py-1 text-[11px] font-semibold text-[#064B50]">
              {activeGuide.communicationReviewStatus || 'Pending Review'}
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#183438]/70">
            Admins review this introduction for communication clarity, tone, and language skills.
          </p>
          {activeGuide.communicationReviewNotes && (
            <p className="mt-3 rounded-xl bg-[#FFF9EF] p-3 text-xs leading-relaxed text-[#183438]/75">
              <strong>Review note:</strong> {activeGuide.communicationReviewNotes}
            </p>
          )}
        </div>
        <GuideIntroVideo guide={activeGuide} />
      </div>

      <SafetyTracker
        role="guide"
        guideId={activeGuide.id}
        bookingOptions={guideBookings.filter(
          (booking) => booking.status === 'accepted' || booking.status === 'pending'
        )}
      />

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'requests', label: 'New Requests', count: pendingBookings.length, icon: Bell },
          { id: 'upcoming', label: 'Upcoming & Accepted', count: acceptedBookings.length, icon: CheckCircle2 },
          { id: 'completed', label: 'Completed Tours', count: completedBookings.length, icon: IndianRupee },
          { id: 'rejected', label: 'Rejected / Cancelled', count: rejectedBookings.length, icon: XCircle },
          { id: 'availability', label: 'Availability Management', count: null, icon: Calendar },
        ].map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`relative inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-bold border transition ${
                active
                  ? 'text-white border-[#064B50] shadow-sm'
                  : 'bg-white text-[#064B50] border-[#064B50]/15 hover:border-[#0D8585]'
              }`}
            >
              {active && (
                <ActivePill layoutId="guide-dashboard-tab" className="rounded-2xl bg-[#064B50]" />
              )}
              <Icon className="relative z-10 h-4 w-4" />
              <span className="relative z-10">{t.label}</span>
              {t.count !== null && (
                <span
                  className={`relative z-10 rounded-full px-2 py-0.5 text-[11px] ${
                    active ? 'bg-white/20 text-white' : 'bg-[#FFF9EF] text-[#064B50]'
                  }`}
                >
                  {t.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* NEW REQUESTS */}
      {activeTab === 'requests' &&
        (pendingBookings.length === 0 ? (
          <EmptyState
            title="No new booking requests"
            description="When a tourist requests one of your Ratnagiri slots, you can accept or decline here."
          />
        ) : (
          <div className="space-y-4">
            {pendingBookings.map((b) => (
              <div
                key={b.id}
                className="rounded-3xl bg-white border border-[#F28C28]/30 p-6 shadow-card space-y-4"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#F28C28]">{b.id}</span>
                      <StatusBadge status={b.status} />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-[#064B50]">
                      {b.touristName} — {b.destination}
                    </h3>
                    <p className="text-xs text-[#183438]/75">
                      {formatDateDisplay(b.date)} • <strong>{b.timeSlot}</strong> • {b.groupSize}{' '}
                      guests ({b.bookingType === 'half-day' ? 'Half-Day' : `${b.hoursCount} hrs`})
                    </p>
                    <p className="text-xs text-[#183438]/80 bg-[#FFF9EF] rounded-xl p-3 border border-[#064B50]/10">
                      <strong>Traveller Note:</strong> {b.specialRequests}
                    </p>
                  </div>

                  <div className="text-left md:text-right shrink-0">
                    <p className="text-[11px] text-[#183438]/60 uppercase font-semibold">
                      Guide Earnings
                    </p>
                    <p className="font-heading text-2xl font-extrabold text-[#064B50]">
                      {formatINR(
                        (b.priceBreakdown?.baseFee || 0) +
                          (b.priceBreakdown?.groupAddon || 0)
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-3 border-t border-[#064B50]/10">
                  <input
                    type="text"
                    placeholder="Optional note to traveller (e.g., meeting point landmark)..."
                    value={replyNote[b.id] || ''}
                    onChange={(e) =>
                      setReplyNote((prev) => ({ ...prev, [b.id]: e.target.value }))
                    }
                    className="flex-1 rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] px-3.5 py-2 text-xs focus:border-[#0D8585] focus:outline-none"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        updateBookingStatus(
                          b.id,
                          'accepted',
                          replyNote[b.id] || 'Confirmed! See you at the trail.'
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 transition"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Accept Request</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateBookingStatus(
                          b.id,
                          'rejected',
                          replyNote[b.id] || 'Unavailable during this timeslot.'
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-bold text-red-600 hover:bg-red-100 transition"
                    >
                      <XCircle className="h-4 w-4" />
                      <span>Reject</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}

      {/* UPCOMING & ACCEPTED */}
      {activeTab === 'upcoming' &&
        (acceptedBookings.length === 0 ? (
          <EmptyState
            title="No upcoming confirmed tours"
            description="Accepted booking requests will appear here."
          />
        ) : (
          <div className="space-y-4">
            {acceptedBookings.map((b) => (
              <div
                key={b.id}
                className="rounded-3xl bg-white border border-[#0D8585]/25 p-6 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#0D8585]">{b.id}</span>
                    <StatusBadge status={b.status} />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#064B50]">
                    {b.destination} with {b.touristName}
                  </h3>
                  <p className="text-xs text-[#183438]/75">
                    {formatDateDisplay(b.date)} • {b.timeSlot} • {b.groupSize} guests
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-heading text-lg font-extrabold text-[#064B50]">
                    {formatINR(
                      (b.priceBreakdown?.baseFee || 0) +
                        (b.priceBreakdown?.groupAddon || 0)
                    )}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateBookingStatus(b.id, 'completed', 'Tour completed!')}
                    className="rounded-xl bg-[#064B50] px-4 py-2 text-xs font-bold text-white hover:bg-[#0D8585] transition"
                  >
                    Mark Completed
                  </button>
                </div>
              </div>
            ))}
          </div>
        ))}

      {/* COMPLETED */}
      {activeTab === 'completed' &&
        (completedBookings.length === 0 ? (
          <EmptyState
            title="No completed tours yet"
            description="Finished tours and earned amounts will appear here."
          />
        ) : (
          <div className="space-y-3">
            {completedBookings.map((b) => (
              <div
                key={b.id}
                className="rounded-2xl bg-white border border-[#064B50]/10 p-5 flex items-center justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-[#064B50]">{b.id}</span>
                    <StatusBadge status={b.status} />
                  </div>
                  <p className="font-heading font-bold text-[#064B50]">
                    {b.destination} — {b.touristName}
                  </p>
                  <p className="text-xs text-[#183438]/70">
                    {formatDateDisplay(b.date)} • {b.timeSlot}
                  </p>
                </div>
                <span className="font-heading text-lg font-extrabold text-emerald-700">
                  +{formatINR(
                    (b.priceBreakdown?.baseFee || 0) +
                      (b.priceBreakdown?.groupAddon || 0)
                  )}
                </span>
              </div>
            ))}
          </div>
        ))}

      {/* REJECTED / CANCELLED */}
      {activeTab === 'rejected' &&
        (rejectedBookings.length === 0 ? (
          <EmptyState
            title="No rejected or cancelled bookings"
            description="Declined or traveller-cancelled requests appear here."
          />
        ) : (
          <div className="space-y-3">
            {rejectedBookings.map((b) => (
              <div
                key={b.id}
                className="rounded-2xl bg-white border border-[#064B50]/10 p-5 flex items-center justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-[#064B50]">{b.id}</span>
                    <StatusBadge status={b.status} />
                  </div>
                  <p className="font-heading font-bold text-[#064B50]">
                    {b.destination} — {b.touristName}
                  </p>
                  <p className="text-xs text-[#183438]/70">
                    {formatDateDisplay(b.date)} • {b.timeSlot}
                  </p>
                  {b.guideNote && (
                    <p className="text-xs text-[#183438]/65 mt-1">Note: {b.guideNote}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        ))}

      {/* AVAILABILITY MANAGEMENT */}
      {activeTab === 'availability' && (
        <form
          onSubmit={handleSaveSchedule}
          className="rounded-3xl bg-white border border-[#064B50]/10 p-6 sm:p-8 shadow-card space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-heading text-xl font-bold text-[#064B50]">
                Manage Weekly Schedule & Slots
              </h2>
              <p className="text-xs text-[#183438]/70">
                Double-booking protection prevents blocking dates or removing slots with active
                bookings.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-700">
              <ShieldCheck className="h-4 w-4" />
              Auto Double-Booking Guard Active
            </span>
          </div>

          {/* Available Days */}
          <div>
            <label className="block text-xs font-bold text-[#064B50] mb-2">
              Available Days of the Week
            </label>
            <div className="flex flex-wrap gap-2">
              {WEEKDAYS.map((day) => {
                const active = availDays.includes(day);
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => toggleDay(day)}
                    className={`rounded-xl px-4 py-2 text-xs font-bold border transition ${
                      active
                        ? 'bg-[#064B50] text-white border-[#064B50]'
                        : 'bg-[#FFF9EF] text-[#064B50] border-[#064B50]/20'
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Working Hours */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md">
            <div>
              <label className="block text-xs font-bold text-[#064B50] mb-1">
                Working Hours Start
              </label>
              <input
                type="time"
                value={workHours.start}
                onChange={(e) => setWorkHours({ ...workHours, start: e.target.value })}
                className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#064B50] mb-1">
                Working Hours End
              </label>
              <input
                type="time"
                value={workHours.end}
                onChange={(e) => setWorkHours({ ...workHours, end: e.target.value })}
                className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] px-3 py-2 text-sm"
              />
            </div>
          </div>

          {/* Booking Slots */}
          <div>
            <label className="block text-xs font-bold text-[#064B50] mb-2">
              Active Hourly Booking Slots
            </label>
            <div className="flex flex-wrap gap-2 mb-3">
              {Array.from(new Set([...DEFAULT_SLOTS, ...slots])).map((slot) => {
                const enabled = slots.includes(slot);
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => toggleSlot(slot)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold border transition ${
                      enabled
                        ? 'bg-[#0D8585]/10 border-[#0D8585] text-[#064B50]'
                        : 'bg-slate-50 border-slate-200 text-slate-400'
                    }`}
                  >
                    <Clock className="h-3.5 w-3.5" />
                    <span>{slot}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex gap-2 max-w-md">
              <input
                type="text"
                placeholder="Add custom slot (e.g., 06:00 AM - 07:30 AM)"
                value={newSlotInput}
                onChange={(e) => setNewSlotInput(e.target.value)}
                className="flex-1 rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] px-3 py-2 text-xs focus:border-[#0D8585] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddCustomSlot}
                className="inline-flex items-center gap-1 rounded-xl bg-[#0D8585] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#064B50] transition"
              >
                <Plus className="h-4 w-4" />
                <span>Add Slot</span>
              </button>
            </div>
          </div>

          {/* Block Unavailable Dates */}
          <div>
            <label className="block text-xs font-bold text-[#064B50] mb-2">
              Block Specific Unavailable Dates
            </label>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <input
                type="date"
                min={getTodayISO()}
                value={newBlockedDate}
                onChange={(e) => setNewBlockedDate(e.target.value)}
                className="rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] px-3 py-2 text-xs"
              />
              <button
                type="button"
                onClick={handleAddBlockedDate}
                className="rounded-xl bg-[#064B50] px-4 py-2 text-xs font-bold text-white hover:bg-[#0D8585] transition"
              >
                Block Date
              </button>
            </div>

            {blockedDates.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {blockedDates.map((d) => (
                  <span
                    key={d}
                    className="inline-flex items-center gap-2 rounded-full bg-red-50 border border-red-200 px-3 py-1 text-xs font-semibold text-red-700"
                  >
                    {formatDateDisplay(d)}
                    <button
                      type="button"
                      onClick={() =>
                        setBlockedDates((prev) => prev.filter((item) => item !== d))
                      }
                      aria-label={`Unblock ${d}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <button
            type="submit"
            className="cta-shimmer hover:after:animate-shimmer rounded-2xl bg-[#F28C28] px-6 py-3.5 text-sm font-bold text-white shadow-glow hover:bg-[#df7b18] transition"
          >
            Update Schedule & Save Changes
          </button>
        </form>
      )}
    </div>
  );
}
