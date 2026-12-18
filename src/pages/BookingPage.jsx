import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  Users,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  ArrowLeft,
  Ban,
  Info,
  BadgeCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  addDaysISO,
  getTodayISO,
  formatINR,
  formatDateDisplay,
  calculateBookingPrice,
} from '../utils/formatters';
import { getDateSlotStatus } from '../utils/availability';
import { EmptyState } from '../components/StateViews';

export default function BookingPage() {
  const { guideId } = useParams();
  const navigate = useNavigate();
  const { guides, bookings, currentUser, createBookingRequest } = useApp();

  const guide = guides.find((g) => g.id === guideId);

  const [destination, setDestination] = useState(guide?.areasCovered?.[0] || 'Ganpatipule');
  const [date, setDate] = useState(addDaysISO(2));
  const [bookingType, setBookingType] = useState('hourly');
  const [hoursCount, setHoursCount] = useState(2);
  const [timeSlot, setTimeSlot] = useState('');
  const [groupSize, setGroupSize] = useState(2);
  const [specialRequests, setSpecialRequests] = useState('');
  const [touristName, setTouristName] = useState(currentUser?.name || 'Aarav Kulkarni');
  const [touristEmail, setTouristEmail] = useState(
    currentUser?.email || 'aarav.kulkarni@example.com'
  );
  const [formError, setFormError] = useState('');
  const [submittedBooking, setSubmittedBooking] = useState(null);

  useEffect(() => {
    if (guide?.areasCovered?.length && !guide.areasCovered.includes(destination)) {
      setDestination(guide.areasCovered[0]);
    }
  }, [guide, destination]);

  const slotStatus = useMemo(
    () =>
      getDateSlotStatus({
        guide,
        dateStr: date,
        bookings,
        bookingType,
      }),
    [guide, date, bookings, bookingType]
  );

  // Clear selected timeSlot if switching date/type makes it unavailable
  useEffect(() => {
    const stillValid = slotStatus.slots.some(
      (s) => s.label === timeSlot && s.isAvailable
    );
    if (!stillValid) {
      const firstOpen = slotStatus.slots.find((s) => s.isAvailable);
      setTimeSlot(firstOpen ? firstOpen.label : '');
    }
  }, [slotStatus, timeSlot]);

  const priceBreakdown = useMemo(
    () =>
      calculateBookingPrice({
        hourlyRate: guide?.hourlyRate || 0,
        bookingType,
        hoursCount,
        groupSize,
      }),
    [guide, bookingType, hoursCount, groupSize]
  );

  if (!guide) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <EmptyState
          title="Guide not found"
          description="Please choose a verified local guide from our Ratnagiri directory."
          actionLabel="Explore Guides"
          actionTo="/explore"
        />
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    if (!date) {
      setFormError('Please select a booking date.');
      return;
    }
    if (!timeSlot) {
      setFormError('No available timeslot selected. Please pick an open date and slot.');
      return;
    }
    if (!touristName.trim() || !touristEmail.trim()) {
      setFormError('Please provide your name and email so the guide can confirm.');
      return;
    }

    const res = createBookingRequest({
      guide,
      destination,
      date,
      bookingType,
      hoursCount: bookingType === 'half-day' ? 4 : hoursCount,
      timeSlot,
      groupSize,
      specialRequests,
      priceBreakdown,
      touristName: touristName.trim(),
      touristEmail: touristEmail.trim(),
    });

    if (res.ok) {
      setSubmittedBooking(res.booking);
    } else {
      setFormError(res.error || 'Could not submit booking request.');
    }
  };

  if (submittedBooking) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-14">
        <div className="rounded-3xl bg-white border border-[#0D8585]/25 p-8 sm:p-10 shadow-elevated text-center space-y-5">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <span className="inline-block rounded-full bg-[#F4C76B]/30 px-3 py-1 text-xs font-bold text-[#064B50]">
            Booking Request #{submittedBooking.id}
          </span>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#064B50]">
            Request Sent to {guide.name}!
          </h1>
          <p className="text-sm text-[#183438]/80 leading-relaxed">
            Your timeslot on <strong>{formatDateDisplay(submittedBooking.date)}</strong> (
            <strong>{submittedBooking.timeSlot}</strong>) for{' '}
            <strong>{submittedBooking.destination}</strong> is now held pending guide confirmation.
          </p>

          <div className="rounded-2xl bg-[#FFF9EF] border border-[#064B50]/10 p-4 text-left text-xs space-y-1.5">
            <div className="flex justify-between">
              <span className="text-[#183438]/70">Guide</span>
              <span className="font-bold text-[#064B50]">{guide.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#183438]/70">Travellers</span>
              <span className="font-bold text-[#064B50]">{submittedBooking.groupSize} guests</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#183438]/70">Estimated Total</span>
              <span className="font-bold text-[#F28C28]">
                {formatINR(submittedBooking.priceBreakdown.total)}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/dashboard/tourist"
              className="rounded-xl bg-[#064B50] px-6 py-3 text-sm font-bold text-white hover:bg-[#0D8585] transition"
            >
              View in Tourist Dashboard
            </Link>
            <Link
              to="/explore"
              className="rounded-xl border border-[#064B50]/20 px-6 py-3 text-sm font-bold text-[#064B50] hover:bg-[#FFF9EF] transition"
            >
              Explore More Guides
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <button
        type="button"
        onClick={() => navigate(`/guides/${guide.id}`)}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#064B50] hover:text-[#F28C28] mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to {guide.name}’s profile</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Booking Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-8 rounded-3xl bg-white border border-[#064B50]/10 p-6 sm:p-8 shadow-card space-y-6"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#F28C28]">
              Request Local Guide
            </span>
            <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#064B50] mt-1">
              Book Your Ratnagiri Trail
            </h1>
          </div>

          {formError && (
            <div className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-semibold text-red-700">
              {formError}
            </div>
          )}

          {/* Destination & Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#064B50] mb-1.5">
                Select Destination
              </label>
              <div className="relative">
                <MapPin className="h-4 w-4 text-[#F28C28] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] pl-10 pr-3 py-3 text-sm font-medium focus:border-[#0D8585] focus:outline-none"
                >
                  {guide.areasCovered.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#064B50] mb-1.5">
                Booking Date
              </label>
              <div className="relative">
                <Calendar className="h-4 w-4 text-[#0D8585] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="date"
                  min={getTodayISO()}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] pl-10 pr-3 py-3 text-sm font-medium focus:border-[#0D8585] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Hourly vs Half-Day */}
          <div>
            <label className="block text-xs font-bold text-[#064B50] mb-2">
              Booking Format
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setBookingType('hourly')}
                className={`rounded-2xl border p-4 text-left transition ${
                  bookingType === 'hourly'
                    ? 'border-[#064B50] bg-[#064B50]/5 ring-2 ring-[#064B50]/15'
                    : 'border-[#064B50]/15 bg-[#FFF9EF] hover:border-[#0D8585]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading font-bold text-sm text-[#064B50]">
                    Hourly Booking
                  </span>
                  <span className="text-xs font-bold text-[#F28C28]">
                    {formatINR(guide.hourlyRate)}/hr
                  </span>
                </div>
                <p className="text-xs text-[#183438]/70 mt-1">
                  Flexible 1–4 hour walk focused on a single fort, beach, or shrine.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setBookingType('half-day')}
                className={`rounded-2xl border p-4 text-left transition ${
                  bookingType === 'half-day'
                    ? 'border-[#064B50] bg-[#064B50]/5 ring-2 ring-[#064B50]/15'
                    : 'border-[#064B50]/15 bg-[#FFF9EF] hover:border-[#0D8585]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading font-bold text-sm text-[#064B50]">
                    Half-Day Trail (4 hrs)
                  </span>
                  <span className="rounded-full bg-emerald-100 text-emerald-700 px-2 py-0.5 text-[11px] font-bold">
                    Save 10%
                  </span>
                </div>
                <p className="text-xs text-[#183438]/70 mt-1">
                  Immersive 4-hour morning or sunset exploration with unhurried storytelling.
                </p>
              </button>
            </div>

            {bookingType === 'hourly' && (
              <div className="mt-3 flex items-center gap-3">
                <span className="text-xs font-semibold text-[#064B50]">Number of hours:</span>
                {[1, 2, 3, 4].map((hr) => (
                  <button
                    key={hr}
                    type="button"
                    onClick={() => setHoursCount(hr)}
                    className={`rounded-xl px-3.5 py-1.5 text-xs font-bold border transition ${
                      hoursCount === hr
                        ? 'bg-[#064B50] text-white border-[#064B50]'
                        : 'bg-[#FFF9EF] text-[#064B50] border-[#064B50]/20 hover:border-[#064B50]'
                    }`}
                  >
                    {hr} {hr === 1 ? 'hr' : 'hrs'}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Available Timeslots */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-[#064B50] flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#0D8585]" />
                <span>Select Available Timeslot ({formatDateDisplay(date)})</span>
              </label>
              <span className="text-[11px] text-[#183438]/60">
                Booked slots are automatically disabled
              </span>
            </div>

            {slotStatus.slots.length === 0 ? (
              <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs font-medium text-amber-800">
                {slotStatus.reason} Please pick another date above.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {slotStatus.slots.map((slot) => {
                  const selected = timeSlot === slot.label;
                  return (
                    <button
                      key={slot.label}
                      type="button"
                      disabled={!slot.isAvailable}
                      onClick={() => setTimeSlot(slot.label)}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-xs font-semibold transition ${
                        !slot.isAvailable
                          ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                          : selected
                          ? 'bg-[#064B50] border-[#064B50] text-white shadow-sm'
                          : 'bg-[#FFF9EF] border-[#064B50]/20 text-[#064B50] hover:border-[#F28C28]'
                      }`}
                    >
                      <span className={!slot.isAvailable ? 'line-through' : ''}>{slot.label}</span>
                      {slot.isAvailable ? (
                        <span
                          className={`text-[11px] ${
                            selected ? 'text-[#F4C76B]' : 'text-[#0D8585]'
                          }`}
                        >
                          {selected ? 'Selected' : 'Available'}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] text-red-500">
                          <Ban className="h-3 w-3" />
                          Booked
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Group Size & Contact Info */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#064B50] mb-1.5">
                Group Size (1–10)
              </label>
              <div className="relative">
                <Users className="h-4 w-4 text-[#0D8585] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={groupSize}
                  onChange={(e) =>
                    setGroupSize(Math.min(10, Math.max(1, Number(e.target.value) || 1)))
                  }
                  className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] pl-10 pr-3 py-2.5 text-sm font-medium focus:border-[#0D8585] focus:outline-none"
                />
              </div>
              <p className="text-[11px] text-[#183438]/60 mt-1">Up to 4 guests included in base rate.</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#064B50] mb-1.5">
                Your Name *
              </label>
              <input
                type="text"
                value={touristName}
                onChange={(e) => setTouristName(e.target.value)}
                className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] px-3.5 py-2.5 text-sm focus:border-[#0D8585] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#064B50] mb-1.5">
                Your Email *
              </label>
              <input
                type="email"
                value={touristEmail}
                onChange={(e) => setTouristEmail(e.target.value)}
                className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] px-3.5 py-2.5 text-sm focus:border-[#0D8585] focus:outline-none"
              />
            </div>
          </div>

          {/* Special Requests */}
          <div>
            <label className="block text-xs font-bold text-[#064B50] mb-1.5">
              Special Requests (Optional)
            </label>
            <textarea
              rows={3}
              value={specialRequests}
              onChange={(e) => setSpecialRequests(e.target.value)}
              placeholder="E.g., Travelling with elderly parents, interested in Maratha history, prefer Marathi + English..."
              className="w-full rounded-2xl border border-[#064B50]/20 bg-[#FFF9EF] p-3.5 text-sm focus:border-[#0D8585] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={!timeSlot}
            className="cta-shimmer hover:after:animate-shimmer w-full rounded-2xl bg-[#F28C28] px-6 py-4 text-base font-bold text-white shadow-glow hover:bg-[#df7b18] disabled:bg-slate-300 disabled:cursor-not-allowed transition"
          >
            Submit Booking Request ({formatINR(priceBreakdown.total)})
          </button>
        </form>

        {/* Right Price Breakdown Summary */}
        <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
          <div className="rounded-3xl bg-white border border-[#064B50]/15 p-6 shadow-elevated space-y-5">
            <div className="flex items-center gap-3.5 pb-4 border-b border-[#064B50]/10">
              <img
                src={guide.avatar}
                alt={guide.name}
                className="h-14 w-14 rounded-2xl object-cover object-top"
              />
              <div>
                <div className="flex items-center gap-1.5">
                  <h2 className="font-heading font-bold text-base text-[#064B50]">{guide.name}</h2>
                  <BadgeCheck className="h-4 w-4 text-[#0D8585]" />
                </div>
                <p className="text-xs text-[#183438]/70">{guide.languages.join(', ')}</p>
              </div>
            </div>

            <div className="space-y-2.5 text-sm">
              <h3 className="font-heading font-bold text-[#064B50] text-sm">
                Price Breakdown (INR ₹)
              </h3>

              <div className="flex justify-between text-[#183438]/80">
                <span>
                  Guide Fee ({priceBreakdown.hoursDuration}{' '}
                  {priceBreakdown.hoursDuration === 1 ? 'hr' : 'hrs'}
                  {bookingType === 'half-day' ? ', 10% off' : ''})
                </span>
                <span className="font-semibold text-[#064B50]">
                  {formatINR(priceBreakdown.baseFee)}
                </span>
              </div>

              {priceBreakdown.extraGuests > 0 && (
                <div className="flex justify-between text-[#183438]/80">
                  <span>Extra group support (+{priceBreakdown.extraGuests} guests)</span>
                  <span className="font-semibold text-[#064B50]">
                    {formatINR(priceBreakdown.groupAddon)}
                  </span>
                </div>
              )}

              <div className="flex justify-between text-[#183438]/80">
                <span>Platform facilitation (5%)</span>
                <span className="font-semibold text-[#064B50]">
                  {formatINR(priceBreakdown.platformFee)}
                </span>
              </div>

              <div className="pt-3 border-t border-[#064B50]/10 flex justify-between items-baseline">
                <span className="font-heading font-bold text-[#064B50]">Total Estimate</span>
                <span className="font-heading text-2xl font-extrabold text-[#F28C28]">
                  {formatINR(priceBreakdown.total)}
                </span>
              </div>
            </div>

            <div className="rounded-2xl bg-[#FFF9EF] border border-[#0D8585]/20 p-3.5 flex items-start gap-2.5 text-xs text-[#183438]/80">
              <Info className="h-4 w-4 text-[#0D8585] shrink-0 mt-0.5" />
              <span>
                This submits a booking request to {guide.name}. No card or online payment is
                collected on this platform.
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#064B50]/80">
              <ShieldCheck className="h-4 w-4 text-[#0D8585]" />
              <span>Double-booking protection enabled</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
