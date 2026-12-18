import React, { useEffect, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, Clock3, MapPin, Navigation, Phone, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getNearestPoliceStation, getSimulatedLocation } from '../data/safety';

const STAGES = [
  { id: 'requesting', label: 'Requesting Guide' },
  { id: 'en_route', label: 'Guide Accepted & En Route' },
  { id: 'arrived', label: 'Arrived at Destination' },
];

function formatCoordinates(location) {
  return `${location.lat.toFixed(5)}, ${location.lon.toFixed(5)}`;
}

export default function SafetyTracker({
  role,
  participantId,
  guideId,
  bookingOptions = [],
}) {
  const {
    safetyTrip,
    startSafetyTrip,
    updateSafetyTripStatus,
    updateSafetyConsent,
    updateSafetyLocation,
    endSafetyTrip,
  } = useApp();
  const [selectedBookingId, setSelectedBookingId] = useState('');
  const [locationNotice, setLocationNotice] = useState('');
  const [isWatching, setIsWatching] = useState(false);
  const watchId = useRef(null);
  const isAdmin = role === 'admin';
  const participant = role === 'guide' ? 'guide' : 'tourist';
  const viewerId = role === 'guide' ? guideId : participantId;

  const canViewTrip =
    isAdmin ||
    (safetyTrip &&
      ((role === 'tourist' && safetyTrip.touristId === viewerId) ||
        (role === 'guide' && safetyTrip.guideId === viewerId)));
  const visibleTrip = canViewTrip ? safetyTrip : null;
  const selectedBooking =
    bookingOptions.find((booking) => booking.id === selectedBookingId) || bookingOptions[0];
  const sharingConsent = Boolean(visibleTrip?.consent?.[participant]);
  const participantLocations = visibleTrip
    ? ['tourist', 'guide']
        .map((key) => ({
          key,
          name: key === 'tourist' ? visibleTrip.touristName : visibleTrip.guideName,
          consent: Boolean(visibleTrip.consent?.[key]),
          location: visibleTrip.locations?.[key],
        }))
        .filter((entry) => entry.location)
    : [];
  const emergencyShareLocations = participantLocations.filter(
    (entry) =>
      entry.consent && Boolean(visibleTrip.consent?.[`${entry.key}Emergency`])
  );
  const stationLocations = participantLocations.map((entry) => ({
    ...entry,
    station: getNearestPoliceStation(entry.location),
  }));
  const focusLocation =
    participantLocations.find((entry) => entry.consent)?.location ||
    (visibleTrip ? getSimulatedLocation(visibleTrip.destination, participant) : null);
  const nearestStation = focusLocation ? getNearestPoliceStation(focusLocation) : null;
  const hasConsentedLocation = participantLocations.some((entry) => entry.consent);

  const stopLocationWatch = () => {
    if (watchId.current !== null && navigator.geolocation) {
      navigator.geolocation.clearWatch(watchId.current);
      watchId.current = null;
    }
    setIsWatching(false);
  };

  useEffect(() => {
    setIsWatching(false);
    return () => {
      if (watchId.current !== null && navigator.geolocation) {
        navigator.geolocation.clearWatch(watchId.current);
        watchId.current = null;
      }
    };
  }, [visibleTrip?.id]);

  const enableLocationSharing = () => {
    if (!visibleTrip || !sharingConsent) {
      setLocationNotice('Please give consent before enabling location sharing.');
      return;
    }

    if (!navigator.geolocation) {
      updateSafetyLocation(
        participant,
        getSimulatedLocation(visibleTrip.destination, participant)
      );
      setLocationNotice('GPS is unavailable. A clearly marked demo location is being used.');
      return;
    }

    const useDemoFallback = () => {
      stopLocationWatch();
      updateSafetyLocation(
        participant,
        getSimulatedLocation(visibleTrip.destination, participant)
      );
      setLocationNotice('GPS permission was unavailable. A clearly marked demo location is being used.');
    };

    try {
      watchId.current = navigator.geolocation.watchPosition(
        ({ coords }) => {
          updateSafetyLocation(participant, {
            lat: coords.latitude,
            lon: coords.longitude,
            source: 'live',
            updatedAt: new Date().toISOString(),
          });
          setLocationNotice('Live GPS position updated in this browser.');
        },
        useDemoFallback,
        { enableHighAccuracy: true, maximumAge: 10000, timeout: 15000 }
      );
      setIsWatching(true);
      setLocationNotice('Waiting for a browser location fix…');
    } catch {
      useDemoFallback();
    }
  };

  const shareCoordinates = async () => {
    if (!visibleTrip || !nearestStation) return;
    const coordinateLines = emergencyShareLocations
      .map(
        (entry) =>
          `${entry.name}: ${formatCoordinates(entry.location)} (${entry.location.source === 'live' ? 'live GPS' : 'demo location'})`
      );
    if (coordinateLines.length === 0) {
      setLocationNotice('No participant has consented to include coordinates in an SOS message.');
      return;
    }
    const shareStation = getNearestPoliceStation(emergencyShareLocations[0].location);

    const message = [
      `Safety check-in for ${visibleTrip.destination}, Ratnagiri.`,
      `Nearest mapped station: ${shareStation.name} (about ${shareStation.distanceKm.toFixed(1)} km from the shared map pin).`,
      ...coordinateLines,
      `Emergency number: 112.`,
    ].join('\n');

    try {
      if (navigator.share) {
        await navigator.share({ title: 'RAHITrails safety check-in', text: message });
        setLocationNotice('Share sheet opened. Choose a recipient to send the details.');
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(message);
        setLocationNotice('Safety details copied. Choose a recipient; nothing was sent automatically.');
      } else {
        setLocationNotice('This browser cannot open a share sheet or copy text. Call 112 in an emergency.');
      }
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        setLocationNotice('Sharing cancelled. No safety details were sent.');
      } else {
        setLocationNotice('Could not open sharing. Call 112 in an emergency.');
      }
    }
  };

  const handleStartTracking = () => {
    if (selectedBooking) startSafetyTrip(selectedBooking);
  };

  const handleEndTracking = () => {
    stopLocationWatch();
    endSafetyTrip();
    setLocationNotice('');
  };

  const handleStageAdvance = (status) => {
    updateSafetyTripStatus(status);
  };

  return (
    <section className="rounded-3xl border border-[#0D8585]/20 bg-white p-5 shadow-card sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-[#064B50]">
            <ShieldCheck className="h-5 w-5 text-[#0D8585]" />
            <h2 className="font-heading text-lg font-bold">Travel safety check-in</h2>
          </div>
          <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#183438]/70">
            Opt-in location updates for the tourist and guide during the trip. This demo stores
            coordinates only in this browser; it does not transmit them to police or another device.
          </p>
        </div>
        {visibleTrip?.isSampleDemo && (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#F4C76B]/30 px-3 py-1 text-[11px] font-semibold text-[#064B50]">
            <Clock3 className="h-3.5 w-3.5" />
            Sample trip
          </span>
        )}
      </div>

      {safetyTrip && !visibleTrip && !isAdmin && (
        <p className="mt-4 rounded-xl bg-[#FFF9EF] p-3 text-xs text-[#183438]/70">
          A safety check-in is active for another demo booking. Switch to its Tourist or Local Guide
          View to see participant details.
        </p>
      )}

      {!safetyTrip && !isAdmin && (
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          {bookingOptions.length > 1 && (
            <label className="sr-only" htmlFor="safety-booking">
              Booking to track
            </label>
          )}
          {bookingOptions.length > 0 ? (
            <>
              {bookingOptions.length > 1 && (
                <select
                  id="safety-booking"
                  value={selectedBookingId || bookingOptions[0].id}
                  onChange={(event) => setSelectedBookingId(event.target.value)}
                  className="min-w-0 flex-1 rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] px-3.5 py-2.5 text-sm text-[#183438]"
                >
                  {bookingOptions.map((booking) => (
                    <option key={booking.id} value={booking.id}>
                      {booking.destination} · {booking.id}
                    </option>
                  ))}
                </select>
              )}
              <button
                type="button"
                onClick={handleStartTracking}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#064B50] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#0D8585]"
              >
                <ShieldCheck className="h-4 w-4" />
                Start safety check-in
              </button>
            </>
          ) : (
            <p className="mt-4 text-xs text-[#183438]/65">
              An eligible pending or accepted booking is needed to start a check-in.
            </p>
          )}
        </div>
      )}

      {visibleTrip && (
        <div className="mt-5 space-y-5">
          <div className="rounded-2xl bg-[#FFF9EF] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0D8585]">
                  {visibleTrip.bookingId} · {visibleTrip.destination}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#064B50]">
                  {visibleTrip.touristName} <span className="text-[#0D8585]">with</span>{' '}
                  {visibleTrip.guideName}
                </p>
              </div>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#064B50]">
                {STAGES.find((stage) => stage.id === visibleTrip.status)?.label || 'Check-in active'}
              </span>
            </div>

            <ol className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {STAGES.map((stage, index) => {
                const stageIndex = STAGES.findIndex((item) => item.id === visibleTrip.status);
                const complete = index <= stageIndex;
                return (
                  <li
                    key={stage.id}
                    className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs ${
                      complete
                        ? 'bg-[#0D8585]/10 font-semibold text-[#064B50]'
                        : 'bg-white text-[#183438]/55'
                    }`}
                  >
                    <CheckCircle2 className={`h-4 w-4 shrink-0 ${complete ? 'text-[#0D8585]' : 'text-[#183438]/25'}`} />
                    <span>{stage.label}</span>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {['tourist', 'guide'].map((key) => {
              const location = visibleTrip.locations?.[key];
              const hasConsent = Boolean(visibleTrip.consent?.[key]);
              const participantName =
                key === 'tourist' ? visibleTrip.touristName : visibleTrip.guideName;
              return (
                <div key={key} className="rounded-2xl border border-[#064B50]/10 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-[#064B50]">{participantName}</p>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                        hasConsent
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-800'
                      }`}
                    >
                      {hasConsent ? 'Sharing consent on' : 'Consent not given'}
                    </span>
                  </div>
                  {location ? (
                    <p className="mt-2 flex items-center gap-1.5 break-all text-xs text-[#183438]/75">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0D8585]" />
                      {formatCoordinates(location)}
                      <span className="text-[#183438]/55">
                        · {location.source === 'live' ? 'Live GPS' : 'Simulated'}
                      </span>
                    </p>
                  ) : (
                    <p className="mt-2 text-xs text-[#183438]/60">No coordinates shared.</p>
                  )}
                  {key === participant && !isAdmin && (
                    <label className="mt-3 flex cursor-pointer items-start gap-2 text-xs leading-relaxed text-[#183438]/75">
                      <input
                        type="checkbox"
                        checked={hasConsent}
                        onChange={(event) => {
                          const nextConsent = event.target.checked;
                          updateSafetyConsent(participant, nextConsent);
                          if (!nextConsent) {
                            stopLocationWatch();
                            updateSafetyConsent(`${participant}Emergency`, false);
                            updateSafetyLocation(participant, null);
                            setLocationNotice('Location sharing stopped and your coordinates were removed from this demo session.');
                          }
                        }}
                        className="mt-0.5 accent-[#0D8585]"
                      />
                      <span>
                        I consent to show my location to my trip partner and Admin View in this demo
                        browser.
                      </span>
                    </label>
                  )}
                  {key === participant && !isAdmin && hasConsent && (
                    <>
                      <label className="mt-3 flex cursor-pointer items-start gap-2 text-xs leading-relaxed text-[#183438]/75">
                        <input
                          type="checkbox"
                          checked={Boolean(visibleTrip.consent?.[`${participant}Emergency`])}
                          onChange={(event) =>
                            updateSafetyConsent(
                              `${participant}Emergency`,
                              event.target.checked
                            )
                          }
                          className="mt-0.5 accent-[#F28C28]"
                        />
                        <span>
                          I consent to include my coordinates if someone opens the device share
                          sheet for an SOS.
                        </span>
                      </label>
                      <button
                        type="button"
                        onClick={isWatching ? stopLocationWatch : enableLocationSharing}
                        className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[#0D8585]/30 px-3 py-2 text-xs font-semibold text-[#064B50] transition hover:bg-[#0D8585]/5"
                      >
                        <Navigation className="h-3.5 w-3.5" />
                        {isWatching ? 'Stop live updates' : 'Enable live location'}
                      </button>
                    </>
                  )}
                </div>
              );
            })}
          </div>

          <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
            <div className="rounded-2xl border border-[#F28C28]/25 bg-[#F4C76B]/15 p-4">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F28C28]" />
                <div>
                  <h3 className="text-sm font-bold text-[#064B50]">
                    Nearest mapped police facility
                  </h3>
                  {nearestStation && (
                    <>
                      <p className="mt-1 text-sm text-[#183438]">{nearestStation.name}</p>
                      <p className="mt-1 text-xs text-[#183438]/70">
                        About {nearestStation.distanceKm.toFixed(1)} km from{' '}
                        {hasConsentedLocation
                          ? 'the consenting participant’s map pin'
                          : 'a simulated Ratnagiri map pin'}
                        . Distance is approximate.
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs font-semibold">
                        <a
                          href={nearestStation.mapUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[#0D8585] underline underline-offset-2"
                        >
                          View mapped location
                        </a>
                        <a
                          href="tel:112"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#064B50] px-3 py-2 text-white"
                        >
                          <Phone className="h-3.5 w-3.5" />
                          Call emergency 112
                        </a>
                      </div>
                    </>
                  )}
                  <p className="mt-3 text-[11px] leading-relaxed text-[#183438]/60">
                    Station listing is based on OpenStreetMap data and may be incomplete. 112 is
                    India’s emergency number, not a direct station line. Confirm local details.
                  </p>
                </div>
              </div>
            </div>

            {!isAdmin && (
              <div className="flex flex-col justify-center gap-2">
                {visibleTrip.status === 'requesting' && role === 'guide' && (
                  <button
                    type="button"
                    onClick={() => handleStageAdvance('en_route')}
                    className="rounded-xl bg-[#0D8585] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#064B50]"
                  >
                    Accept &amp; mark en route
                  </button>
                )}
                {visibleTrip.status === 'en_route' && (
                  <button
                    type="button"
                    onClick={() => handleStageAdvance('arrived')}
                    className="rounded-xl bg-[#0D8585] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#064B50]"
                  >
                    Mark arrived
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleEndTracking}
                  className="rounded-xl border border-[#064B50]/15 px-4 py-2 text-xs font-semibold text-[#064B50] transition hover:bg-[#FFF9EF]"
                >
                  End check-in
                </button>
              </div>
            )}
          </div>

          {isAdmin && stationLocations.length > 0 && (
            <div className="rounded-xl bg-[#FFF9EF] p-3 text-xs text-[#183438]/70">
              {stationLocations.map((entry) => (
                <p key={entry.key} className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0D8585]" />
                  {entry.name}: approximately {entry.station.distanceKm.toFixed(1)} km from the
                  nearest mapped station.
                </p>
              ))}
            </div>
          )}

          <div className="flex flex-col gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              <p className="text-xs leading-relaxed text-red-900">
                Share opens your device share sheet (or copies text); it does not alert police
                automatically. For immediate danger, call 112.
              </p>
            </div>
            <button
              type="button"
              onClick={shareCoordinates}
              disabled={emergencyShareLocations.length === 0}
              className="shrink-0 rounded-xl bg-[#F28C28] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#df7b18] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Share coordinates / prepare SOS
            </button>
          </div>
          {locationNotice && (
            <p className="text-xs text-[#064B50]" role="status" aria-live="polite">
              {locationNotice}
            </p>
          )}
        </div>
      )}

      <p className="mt-4 text-[11px] leading-relaxed text-[#183438]/55">
        OpenStreetMap contributors · Frontend demo only. Real cross-device tracking or police
        dispatch requires a secure backend and an emergency-service integration.
      </p>
    </section>
  );
}
