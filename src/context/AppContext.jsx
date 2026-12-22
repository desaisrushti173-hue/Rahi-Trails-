import React, { createContext, useContext, useState, useCallback } from 'react';
import { INITIAL_GUIDES } from '../data/guides';
import { INITIAL_BOOKINGS } from '../data/bookings';
import { INITIAL_TOURISTS, INITIAL_REPORTS } from '../data/usersAndReports';
import { INITIAL_SAFETY_TRIP } from '../data/safety';
import { useLocalStorageState } from '../hooks/useLocalStorageState';
import { getDateSlotStatus } from '../utils/availability';
import guideMrunmayee from '../assets/images/guide-mrunmayee.jpg';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [guides, setGuides] = useLocalStorageState('rahi_guides_v2', INITIAL_GUIDES);
  const [bookings, setBookings] = useLocalStorageState('rahi_bookings_v2', INITIAL_BOOKINGS);
  const [tourists, setTourists] = useLocalStorageState('rahi_tourists_v2', INITIAL_TOURISTS);
  const [reports, setReports] = useLocalStorageState('rahi_reports_v2', INITIAL_REPORTS);
  const [safetyTrip, setSafetyTrip] = useLocalStorageState(
    'rahi_safety_trip_v1',
    INITIAL_SAFETY_TRIP
  );
  const [savedGuideIds, setSavedGuideIds] = useLocalStorageState('rahi_saved_guides_v2', [
    'guide-1',
    'guide-2',
  ]);
  const [currentUser, setCurrentUser] = useLocalStorageState('rahi_current_user_v2', null);
  const [toasts, setToasts] = useState([]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  // Auth Actions
  const loginWithRoleDemo = useCallback(
    (role) => {
      if (role === 'tourist') {
        const tourist = tourists[0] || INITIAL_TOURISTS[0];
        setCurrentUser({
          id: tourist.id,
          role: 'tourist',
          name: tourist.fullName,
          email: tourist.email,
          mobile: tourist.mobile,
          preferredLanguage: tourist.preferredLanguage || 'Marathi',
        });
        showToast(`Logged in as Tourist: ${tourist.fullName}`, 'success');
      } else if (role === 'guide') {
        const guide = guides.find((g) => g.id === 'guide-1') || guides[0];
        setCurrentUser({
          id: guide.id,
          role: 'guide',
          name: guide.name,
          email: guide.email,
          mobile: guide.mobile,
        });
        showToast(`Logged in as Local Guide: ${guide.name}`, 'success');
      } else if (role === 'admin') {
        setCurrentUser({
          id: 'admin-1',
          role: 'admin',
          name: 'RAHITrails Admin',
          email: 'admin@rahitrails.in',
        });
        showToast('Logged in to RAHITrails Admin Console', 'success');
      }
    },
    [guides, tourists, setCurrentUser, showToast]
  );

  const loginUser = useCallback(
    ({ email, password, role }) => {
      const trimmedEmail = String(email || '').trim().toLowerCase();
      if (!trimmedEmail || !password) {
        showToast('Please enter both email and password.', 'error');
        return { ok: false, error: 'Email and password are required.' };
      }

      if (role === 'admin') {
        setCurrentUser({
          id: 'admin-1',
          role: 'admin',
          name: 'RAHITrails Admin',
          email: trimmedEmail,
        });
        showToast('Welcome back to the Admin Dashboard.', 'success');
        return { ok: true, redirect: '/dashboard/admin' };
      }

      if (role === 'guide') {
        const matchedGuide = guides.find((g) => g.email.toLowerCase() === trimmedEmail);
        if (matchedGuide) {
          setCurrentUser({
            id: matchedGuide.id,
            role: 'guide',
            name: matchedGuide.name,
            email: matchedGuide.email,
            mobile: matchedGuide.mobile,
          });
          showToast(`Welcome back, ${matchedGuide.name}!`, 'success');
          return { ok: true, redirect: '/dashboard/guide' };
        }
        // Fallback demo match if user logs in with custom email under Guide role
        const firstGuide = guides[0];
        setCurrentUser({
          id: firstGuide.id,
          role: 'guide',
          name: firstGuide.name,
          email: trimmedEmail,
          mobile: firstGuide.mobile,
        });
        showToast(`Signed into Guide workspace (${firstGuide.name}).`, 'success');
        return { ok: true, redirect: '/dashboard/guide' };
      }

      // Tourist login
      const matchedTourist = tourists.find((t) => t.email.toLowerCase() === trimmedEmail);
      if (matchedTourist) {
        if (matchedTourist.status === 'suspended') {
          showToast('This tourist account is currently suspended by Admin.', 'error');
          return { ok: false, error: 'Account suspended. Please contact support.' };
        }
        setCurrentUser({
          id: matchedTourist.id,
          role: 'tourist',
          name: matchedTourist.fullName,
          email: matchedTourist.email,
          mobile: matchedTourist.mobile,
          preferredLanguage: matchedTourist.preferredLanguage || 'English',
        });
        showToast(`Welcome back, ${matchedTourist.fullName}!`, 'success');
        return { ok: true, redirect: '/dashboard/tourist' };
      }

      // Allow seamless demo sign-in for newly entered tourist email
      const newTourist = {
        id: `tourist-${Date.now()}`,
        fullName: trimmedEmail.split('@')[0].replace(/[._]/g, ' '),
        email: trimmedEmail,
        mobile: '9820001122',
        preferredLanguage: 'English',
        status: 'active',
        joinedAt: 'Dec 2026',
      };
      setTourists((prev) => [newTourist, ...prev]);
      setCurrentUser({
        id: newTourist.id,
        role: 'tourist',
        name: newTourist.fullName,
        email: newTourist.email,
        mobile: newTourist.mobile,
        preferredLanguage: newTourist.preferredLanguage,
      });
      showToast('Signed in successfully as a Traveller!', 'success');
      return { ok: true, redirect: '/dashboard/tourist' };
    },
    [guides, tourists, setTourists, setCurrentUser, showToast]
  );

  const registerTourist = useCallback(
    ({ fullName, email, mobile }) => {
      const exists = tourists.some(
        (t) => t.email.toLowerCase() === email.trim().toLowerCase()
      );
      if (exists) {
        showToast('An account with this email already exists.', 'error');
        return { ok: false, error: 'Email already registered. Try logging in instead.' };
      }

      const newTourist = {
        id: `tourist-${Date.now()}`,
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        mobile: mobile.trim(),
        preferredLanguage: 'Marathi',
        status: 'active',
        joinedAt: 'Dec 2026',
      };
      setTourists((prev) => [newTourist, ...prev]);
      setCurrentUser({
        id: newTourist.id,
        role: 'tourist',
        name: newTourist.fullName,
        email: newTourist.email,
        mobile: newTourist.mobile,
        preferredLanguage: newTourist.preferredLanguage,
      });
      showToast('Registration complete! Welcome to RAHITrails.', 'success');
      return { ok: true };
    },
    [tourists, setTourists, setCurrentUser, showToast]
  );

  const registerGuide = useCallback(
    (formData) => {
      const newGuide = {
        id: `guide-${Date.now()}`,
        name: formData.fullName.trim(),
        email: formData.email.trim().toLowerCase(),
        mobile: formData.mobile.trim(),
        age: Number(formData.age),
        address: formData.address.trim(),
        avatar: formData.avatarPreview || guideMrunmayee,
        idDocumentRef: `${formData.idType || 'GOVT-ID'}-${formData.idNumber.trim()}`,
        idDocumentFileName: formData.idFileName || 'Submitted_ID_Document.pdf',
        introVideoId: formData.introVideoId,
        introVideoFileName: formData.introVideoFileName,
        communicationReviewStatus: 'Pending Review',
        communicationReviewNotes: '',
        verificationStatus: 'pending',
        isSampleDemo: false,
        languages: formData.languages,
        areasCovered: formData.destinations,
        experienceYears: Number(formData.experienceYears) || 1,
        hourlyRate: Number(formData.hourlyRate) || 400,
        rating: 5.0,
        reviewCount: 0,
        completedTours: 0,
        shortBio: formData.about.trim(),
        localKnowledge: [
          `Local insights across ${formData.destinations.join(', ')}`,
          `Fluent guiding in ${formData.languages.join(', ')}`,
        ],
        reviews: [],
        availability: {
          days: formData.availableDays?.length
            ? formData.availableDays
            : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          workingHours: {
            start: formData.workingStart || '07:00',
            end: formData.workingEnd || '18:30',
          },
          slots: [
            '07:00 AM - 09:00 AM',
            '09:30 AM - 11:30 AM',
            '03:30 PM - 05:30 PM',
          ],
          blockedDates: [],
        },
        specializations: formData.specializations || [],
      };

      setGuides((prev) => [newGuide, ...prev]);
      setCurrentUser({
        id: newGuide.id,
        role: 'guide',
        name: newGuide.name,
        email: newGuide.email,
        mobile: newGuide.mobile,
      });
      showToast(
        'Guide application submitted! Your profile is pending admin verification.',
        'success'
      );
      return newGuide;
    },
    [setGuides, setCurrentUser, showToast]
  );

  const logout = useCallback(() => {
    setCurrentUser(null);
    showToast('You have been logged out.', 'info');
  }, [setCurrentUser, showToast]);

  const updateTouristProfile = useCallback(
    ({ fullName, mobile, preferredLanguage }) => {
      if (!currentUser || currentUser.role !== 'tourist') return;
      setTourists((prev) =>
        prev.map((t) =>
          t.id === currentUser.id
            ? { ...t, fullName, mobile, preferredLanguage }
            : t
        )
      );
      setCurrentUser((prev) => ({
        ...prev,
        name: fullName,
        mobile,
        preferredLanguage,
      }));
      showToast('Profile settings updated successfully.', 'success');
    },
    [currentUser, setTourists, setCurrentUser, showToast]
  );

  const updateGuideProfile = useCallback(
    (guideId, updates) => {
      setGuides((prev) =>
        prev.map((g) => (g.id === guideId ? { ...g, ...updates } : g))
      );
      if (currentUser?.role === 'guide' && currentUser.id === guideId && updates.name) {
        setCurrentUser((prev) => ({
          ...prev,
          name: updates.name,
          mobile: updates.mobile || prev.mobile,
        }));
      }
      showToast('Guide profile updated successfully.', 'success');
    },
    [currentUser, setGuides, setCurrentUser, showToast]
  );

  // Saved guides toggle
  const toggleSaveGuide = useCallback(
    (guideId) => {
      setSavedGuideIds((prev) => {
        const exists = prev.includes(guideId);
        const next = exists ? prev.filter((id) => id !== guideId) : [...prev, guideId];
        showToast(
          exists ? 'Removed guide from your saved list.' : 'Guide saved to your dashboard!',
          'info'
        );
        return next;
      });
    },
    [setSavedGuideIds, showToast]
  );

  // Booking Actions (with automatic double-booking guard)
  const createBookingRequest = useCallback(
    ({
      guide,
      destination,
      date,
      bookingType,
      hoursCount,
      timeSlot,
      groupSize,
      specialRequests,
      priceBreakdown,
      touristName,
      touristEmail,
    }) => {
      const slotCheck = getDateSlotStatus({
        guide,
        dateStr: date,
        bookings,
        bookingType,
      });
      const chosenSlot = slotCheck.slots.find((s) => s.label === timeSlot);
      if (!chosenSlot || !chosenSlot.isAvailable) {
        showToast('This timeslot is no longer available. Please choose another slot.', 'error');
        return { ok: false, error: 'Slot unavailable' };
      }

      const activeTouristId =
        currentUser?.role === 'tourist' ? currentUser.id : 'tourist-1';

      const newBooking = {
        id: `BK-${Math.floor(1050 + Math.random() * 8900)}`,
        guideId: guide.id,
        guideName: guide.name,
        touristId: activeTouristId,
        touristName: touristName || currentUser?.name || 'Guest Rahi',
        touristEmail: touristEmail || currentUser?.email || 'guest@rahitrails.in',
        destination,
        date,
        bookingType,
        hoursCount,
        timeSlot,
        groupSize: Number(groupSize),
        specialRequests: specialRequests?.trim() || 'No special requests added.',
        priceBreakdown,
        status: 'pending',
        guideNote: '',
        createdAt: new Date().toISOString(),
      };

      setBookings((prev) => [newBooking, ...prev]);
      showToast(
        `Booking request ${newBooking.id} sent to ${guide.name}! Slot is now reserved pending confirmation.`,
        'success'
      );
      return { ok: true, booking: newBooking };
    },
    [bookings, currentUser, setBookings, showToast]
  );

  const updateBookingStatus = useCallback(
    (bookingId, status, note = '') => {
      setBookings((prev) =>
        prev.map((b) =>
          b.id === bookingId
            ? { ...b, status, guideNote: note || b.guideNote }
            : b
        )
      );
      const messages = {
        accepted: 'Booking request accepted! Added to upcoming tours.',
        rejected: 'Booking request declined and timeslot released.',
        cancelled: 'Booking cancelled and timeslot released.',
        completed: 'Tour marked as completed.',
      };
      showToast(messages[status] || 'Booking updated.', status === 'rejected' || status === 'cancelled' ? 'info' : 'success');
    },
    [setBookings, showToast]
  );

  // Guide Availability Update (prevents removing slots that already have accepted/pending bookings)
  const updateGuideAvailability = useCallback(
    (guideId, nextAvailability) => {
      const activeBookings = bookings.filter(
        (b) =>
          b.guideId === guideId &&
          (b.status === 'pending' || b.status === 'accepted')
      );

      const blockedConflict = activeBookings.find((b) =>
        nextAvailability.blockedDates?.includes(b.date)
      );
      if (blockedConflict) {
        showToast(
          `Cannot block ${blockedConflict.date}: active booking ${blockedConflict.id} exists on that date.`,
          'error'
        );
        return false;
      }

      setGuides((prev) =>
        prev.map((g) =>
          g.id === guideId ? { ...g, availability: nextAvailability } : g
        )
      );
      showToast('Availability schedule updated!', 'success');
      return true;
    },
    [bookings, setGuides, showToast]
  );

  // Admin Actions
  const updateGuideVerification = useCallback(
    (guideId, status) => {
      if (status === 'verified') {
        const guide = guides.find((item) => item.id === guideId);
        if (
          guide &&
          !guide.isSampleDemo &&
          (!guide.introVideoId || guide.communicationReviewStatus !== 'Approved')
        ) {
          showToast(
            'Approve the guide introduction video before publishing this guide.',
            'error'
          );
          return false;
        }
      }

      setGuides((prev) =>
        prev.map((g) =>
          g.id === guideId ? { ...g, verificationStatus: status } : g
        )
      );
      showToast(
        status === 'verified'
          ? 'Guide profile verified and published!'
          : 'Guide application rejected.',
        status === 'verified' ? 'success' : 'info'
      );
      return true;
    },
    [guides, setGuides, showToast]
  );

  const updateGuideCommunicationReview = useCallback(
    (guideId, status, notes) => {
      setGuides((prev) =>
        prev.map((guide) =>
          guide.id === guideId
            ? {
                ...guide,
                communicationReviewStatus: status,
                communicationReviewNotes: notes,
              }
            : guide
        )
      );
      showToast('Guide communication review saved.', 'success');
    },
    [setGuides, showToast]
  );

  const startSafetyTrip = useCallback(
    (booking) => {
      setSafetyTrip({
        id: `safety-${booking.id}`,
        bookingId: booking.id,
        guideId: booking.guideId,
        touristId: booking.touristId,
        guideName: booking.guideName,
        touristName: booking.touristName,
        destination: booking.destination,
        status: 'requesting',
        isSampleDemo: false,
        consent: {
          tourist: false,
          guide: false,
          touristEmergency: false,
          guideEmergency: false,
        },
        locations: { tourist: null, guide: null },
        updatedAt: new Date().toISOString(),
      });
      showToast('Safety check-in started for this booking.', 'success');
    },
    [setSafetyTrip, showToast]
  );

  const updateSafetyTripStatus = useCallback(
    (status) => {
      const allowedNextStatus = {
        requesting: 'en_route',
        en_route: 'arrived',
      };
      setSafetyTrip((trip) => {
        if (!trip || allowedNextStatus[trip.status] !== status) return trip;
        return { ...trip, status, updatedAt: new Date().toISOString() };
      });
    },
    [setSafetyTrip]
  );

  const updateSafetyConsent = useCallback(
    (participant, consent) => {
      setSafetyTrip((trip) =>
        trip
          ? {
              ...trip,
              consent: { ...trip.consent, [participant]: consent },
              updatedAt: new Date().toISOString(),
            }
          : trip
      );
    },
    [setSafetyTrip]
  );

  const updateSafetyLocation = useCallback(
    (participant, location) => {
      setSafetyTrip((trip) =>
        trip
          ? {
              ...trip,
              locations: { ...trip.locations, [participant]: location },
              updatedAt: new Date().toISOString(),
            }
          : trip
      );
    },
    [setSafetyTrip]
  );

  const endSafetyTrip = useCallback(() => {
    setSafetyTrip(null);
    showToast('Safety check-in ended.', 'info');
  }, [setSafetyTrip, showToast]);

  const toggleTouristStatus = useCallback(
    (touristId) => {
      setTourists((prev) =>
        prev.map((t) =>
          t.id === touristId
            ? { ...t, status: t.status === 'active' ? 'suspended' : 'active' }
            : t
        )
      );
      showToast('Tourist account status updated.', 'info');
    },
    [setTourists, showToast]
  );

  const submitAccountReport = useCallback(
    ({ targetType, targetId, targetName, reason }) => {
      const newReport = {
        id: `REP-${Math.floor(210 + Math.random() * 780)}`,
        targetType,
        targetId,
        targetName,
        reportedBy: currentUser?.name || 'Traveller',
        reason,
        severity: 'medium',
        status: 'open',
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setReports((prev) => [newReport, ...prev]);
      showToast('Report submitted to RAHITrails Trust & Safety team.', 'info');
    },
    [currentUser, setReports, showToast]
  );

  const resolveReport = useCallback(
    (reportId, resolution) => {
      setReports((prev) =>
        prev.map((r) => (r.id === reportId ? { ...r, status: resolution } : r))
      );
      showToast(`Report marked as ${resolution}.`, 'success');
    },
    [setReports, showToast]
  );

  const resetDemoData = useCallback(() => {
    setGuides(INITIAL_GUIDES);
    setBookings(INITIAL_BOOKINGS);
    setTourists(INITIAL_TOURISTS);
    setReports(INITIAL_REPORTS);
    setSafetyTrip(INITIAL_SAFETY_TRIP);
    setSavedGuideIds(['guide-1', 'guide-2']);
    showToast('Demo data reset to fresh defaults.', 'info');
  }, [setGuides, setBookings, setTourists, setReports, setSafetyTrip, setSavedGuideIds, showToast]);

  return (
    <AppContext.Provider
      value={{
        guides,
        bookings,
        tourists,
        reports,
        safetyTrip,
        savedGuideIds,
        currentUser,
        toasts,
        dismissToast,
        showToast,
        loginWithRoleDemo,
        loginUser,
        registerTourist,
        registerGuide,
        logout,
        updateTouristProfile,
        updateGuideProfile,
        toggleSaveGuide,
        createBookingRequest,
        updateBookingStatus,
        updateGuideAvailability,
        updateGuideVerification,
        updateGuideCommunicationReview,
        startSafetyTrip,
        updateSafetyTripStatus,
        updateSafetyConsent,
        updateSafetyLocation,
        endSafetyTrip,
        toggleTouristStatus,
        submitAccountReport,
        resolveReport,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
