import { getDayOfWeek } from './formatters';

export const DEFAULT_SLOTS = [
  '07:00 AM - 09:00 AM',
  '09:30 AM - 11:30 AM',
  '12:00 PM - 02:00 PM',
  '03:30 PM - 05:30 PM',
  '05:30 PM - 07:00 PM',
];

export const HALF_DAY_SLOTS = [
  '07:30 AM - 11:30 AM (Morning Half-Day)',
  '02:30 PM - 06:30 PM (Sunset Half-Day)',
];

/**
 * Checks whether a given slot on a specific date is already reserved (pending or accepted)
 * or falls on a blocked date / non-working day.
 */
export const getDateSlotStatus = ({ guide, dateStr, bookings, bookingType = 'hourly' }) => {
  if (!guide || !dateStr) {
    return { isDateAvailable: false, reason: 'Select a valid date', slots: [] };
  }

  const availability = guide.availability || {
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    workingHours: { start: '07:00', end: '19:00' },
    slots: DEFAULT_SLOTS,
    blockedDates: [],
  };

  if (availability.blockedDates?.includes(dateStr)) {
    return {
      isDateAvailable: false,
      reason: 'Guide has marked this date as unavailable.',
      slots: [],
    };
  }

  const dayName = getDayOfWeek(dateStr);
  if (dayName && !availability.days?.includes(dayName)) {
    return {
      isDateAvailable: false,
      reason: `Guide is not scheduled to work on ${dayName}s.`,
      slots: [],
    };
  }

  const activeBookingsForDate = (bookings || []).filter(
    (b) =>
      b.guideId === guide.id &&
      b.date === dateStr &&
      (b.status === 'pending' || b.status === 'accepted')
  );

  const bookedSlotLabels = new Set(activeBookingsForDate.map((b) => b.timeSlot));

  const candidateSlots =
    bookingType === 'half-day'
      ? HALF_DAY_SLOTS
      : availability.slots?.length
      ? availability.slots
      : DEFAULT_SLOTS;

  // Prevent double booking across hourly & half-day overlaps
  const hasMorningOverlap = activeBookingsForDate.some(
    (b) =>
      b.timeSlot.includes('07:00 AM') ||
      b.timeSlot.includes('09:30 AM') ||
      b.timeSlot.includes('Morning Half-Day')
  );
  const hasAfternoonOverlap = activeBookingsForDate.some(
    (b) =>
      b.timeSlot.includes('03:30 PM') ||
      b.timeSlot.includes('05:30 PM') ||
      b.timeSlot.includes('Sunset Half-Day')
  );
  const hasFullMorningBlock = activeBookingsForDate.some((b) =>
    b.timeSlot.includes('Morning Half-Day')
  );
  const hasFullAfternoonBlock = activeBookingsForDate.some((b) =>
    b.timeSlot.includes('Sunset Half-Day')
  );

  const slots = candidateSlots.map((slot) => {
    let isBooked = bookedSlotLabels.has(slot);

    if (bookingType === 'half-day') {
      if (slot.includes('Morning Half-Day') && hasMorningOverlap) isBooked = true;
      if (slot.includes('Sunset Half-Day') && hasAfternoonOverlap) isBooked = true;
    } else {
      if ((slot.includes('07:00 AM') || slot.includes('09:30 AM')) && hasFullMorningBlock) {
        isBooked = true;
      }
      if ((slot.includes('03:30 PM') || slot.includes('05:30 PM')) && hasFullAfternoonBlock) {
        isBooked = true;
      }
    }

    return {
      label: slot,
      isAvailable: !isBooked,
      statusText: isBooked ? 'Already Booked' : 'Available',
    };
  });

  return {
    isDateAvailable: slots.some((s) => s.isAvailable),
    reason: slots.some((s) => s.isAvailable)
      ? ''
      : 'All slots on this date are booked.',
    slots,
  };
};
