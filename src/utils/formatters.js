export const formatINR = (amount) => {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
};

export const formatDateDisplay = (dateStr) => {
  if (!dateStr) return '—';
  const date = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

export const getDayOfWeek = (dateStr) => {
  if (!dateStr) return null;
  const date = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(date.getTime())) return null;
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return days[date.getDay()];
};

export const getTodayISO = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const addDaysISO = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const calculateBookingPrice = ({ hourlyRate, bookingType, hoursCount = 2, groupSize = 2 }) => {
  const rate = Number(hourlyRate) || 0;
  // Half-day is 4 hours with a 10% local-bundle discount; hourly is per hour
  const baseFee =
    bookingType === 'half-day'
      ? Math.round(rate * 4 * 0.9)
      : Math.round(rate * Math.max(1, Number(hoursCount) || 1));

  // Small-group clarity: up to 4 travellers included in base fee; +15% per extra traveller above 4 (max 10)
  const size = Math.max(1, Number(groupSize) || 1);
  const extraGuests = Math.max(0, size - 4);
  const groupAddon = extraGuests > 0 ? Math.round(baseFee * 0.15 * extraGuests) : 0;

  // Transparent platform facilitation fee (5%, capped at ₹120)
  const subtotal = baseFee + groupAddon;
  const platformFee = Math.min(120, Math.round(subtotal * 0.05));
  const total = subtotal + platformFee;

  return {
    baseFee,
    groupAddon,
    extraGuests,
    platformFee,
    total,
    hoursDuration: bookingType === 'half-day' ? 4 : Math.max(1, Number(hoursCount) || 1),
  };
};
