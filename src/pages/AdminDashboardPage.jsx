import React, { useState } from 'react';
import {
  Users,
  UserCheck,
  Clock,
  CalendarCheck,
  CheckCircle2,
  Ban,
  Shield,
  Eye,
  X,
  RotateCcw,
  AlertTriangle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import StatusBadge from '../components/StatusBadge';
import { formatDateDisplay, formatINR } from '../utils/formatters';
import GuideIntroVideo from '../components/GuideIntroVideo';
import SafetyTracker from '../components/SafetyTracker';
import { ActivePill } from '../components/MotionPrimitives';

export default function AdminDashboardPage() {
  const {
    guides,
    tourists,
    bookings,
    reports,
    updateGuideVerification,
    updateGuideCommunicationReview,
    toggleTouristStatus,
    resolveReport,
    resetDemoData,
  } = useApp();

  const [activeTab, setActiveTab] = useState('guides');
  const [selectedGuide, setSelectedGuide] = useState(null);
  const [communicationStatus, setCommunicationStatus] = useState('Pending Review');
  const [communicationNotes, setCommunicationNotes] = useState('');
  const [bookingFilter, setBookingFilter] = useState('all');

  const pendingGuidesCount = guides.filter(
    (g) => g.verificationStatus === 'pending'
  ).length;
  const activeBookingsCount = bookings.filter(
    (b) => b.status === 'pending' || b.status === 'accepted'
  ).length;
  const completedBookingsCount = bookings.filter((b) => b.status === 'completed').length;
  const cancelledBookingsCount = bookings.filter(
    (b) => b.status === 'cancelled' || b.status === 'rejected'
  ).length;

  const filteredBookings =
    bookingFilter === 'all'
      ? bookings
      : bookings.filter((b) => b.status === bookingFilter);

  const openGuideReview = (guide) => {
    setSelectedGuide(guide);
    setCommunicationStatus(guide.communicationReviewStatus || 'Pending Review');
    setCommunicationNotes(guide.communicationReviewNotes || '');
  };

  const saveCommunicationReview = () => {
    if (!selectedGuide) return;
    updateGuideCommunicationReview(
      selectedGuide.id,
      communicationStatus,
      communicationNotes.trim()
    );
    setSelectedGuide((guide) => ({
      ...guide,
      communicationReviewStatus: communicationStatus,
      communicationReviewNotes: communicationNotes.trim(),
    }));
  };

  const stats = [
    { label: 'Total Tourists', value: tourists.length, icon: Users, color: 'text-[#064B50]' },
    { label: 'Registered Guides', value: guides.length, icon: UserCheck, color: 'text-[#0D8585]' },
    { label: 'Total Bookings', value: bookings.length, icon: CalendarCheck, color: 'text-[#064B50]' },
    {
      label: 'Pending Verifications',
      value: pendingGuidesCount,
      icon: Clock,
      color: 'text-[#F28C28]',
    },
    {
      label: 'Active Bookings',
      value: activeBookingsCount,
      icon: CalendarCheck,
      color: 'text-[#0D8585]',
    },
    {
      label: 'Completed Bookings',
      value: completedBookingsCount,
      icon: CheckCircle2,
      color: 'text-emerald-600',
    },
    {
      label: 'Cancelled Bookings',
      value: cancelledBookingsCount,
      icon: Ban,
      color: 'text-slate-500',
    },
  ];

  const bookingStatusOverview = [
    {
      label: 'Pending',
      count: bookings.filter((booking) => booking.status === 'pending').length,
      barClass: 'bg-amber-500',
    },
    {
      label: 'Accepted',
      count: bookings.filter((booking) => booking.status === 'accepted').length,
      barClass: 'bg-[#0D8585]',
    },
    {
      label: 'Completed',
      count: completedBookingsCount,
      barClass: 'bg-emerald-600',
    },
    {
      label: 'Cancelled or rejected',
      count: cancelledBookingsCount,
      barClass: 'bg-slate-400',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="rounded-3xl bg-[#064B50] text-white p-6 sm:p-8 shadow-elevated flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-2xl bg-[#F28C28] flex items-center justify-center shrink-0">
            <Shield className="h-7 w-7 text-white" />
          </div>
          <div>
            <span className="text-xs uppercase tracking-widest text-[#F4C76B] font-bold">
              Platform Administration
            </span>
            <h1 className="font-heading text-2xl sm:text-3xl font-extrabold">
              RAHITrails Admin Console
            </h1>
            <p className="text-xs sm:text-sm text-white/75">
              Verify Ratnagiri guides, monitor bookings, manage tourists, and review reports.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={resetDemoData}
          className="inline-flex items-center gap-2 rounded-xl bg-white/15 hover:bg-white/25 px-4 py-2.5 text-xs font-bold text-white transition shrink-0"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Reset Demo Data</span>
        </button>
      </div>

      {/* Platform metrics */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className="rounded-2xl bg-white border border-[#064B50]/10 p-4 shadow-card space-y-2"
            >
              <Icon className={`h-5 w-5 ${s.color}`} />
              <p className="font-heading text-2xl font-extrabold text-[#064B50]">{s.value}</p>
              <p className="text-xs font-medium text-[#183438]/70">{s.label}</p>
            </div>
          );
        })}
      </div>

      <section
        aria-labelledby="booking-overview-heading"
        className="rounded-3xl border border-[#064B50]/10 bg-white p-5 shadow-card sm:p-6"
      >
        <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#0D8585]">
              Platform activity
            </p>
            <h2
              id="booking-overview-heading"
              className="mt-1 font-heading text-lg font-bold text-[#064B50]"
            >
              Booking status overview
            </h2>
          </div>
          <span className="text-xs text-[#183438]/65">Current bookings</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {bookingStatusOverview.map((item) => (
            <div key={item.label}>
              <div className="mb-1.5 flex items-center justify-between gap-3 text-xs">
                <span className="font-medium text-[#183438]">{item.label}</span>
                <span className="tabular-nums font-semibold text-[#064B50]">{item.count}</span>
              </div>
              <div
                className="h-2 overflow-hidden rounded-full bg-[#F5EBDD]"
                role="img"
                aria-label={`${item.label}: ${item.count} bookings`}
              >
                <div
                  className={`h-full rounded-full ${item.barClass}`}
                  style={{
                    width: `${bookings.length ? (item.count / bookings.length) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <SafetyTracker role="admin" />

      {/* Admin Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'guides', label: `Guide Verifications (${pendingGuidesCount} pending)` },
          { id: 'tourists', label: `Manage Tourists (${tourists.length})` },
          { id: 'bookings', label: `Monitor Bookings (${bookings.length})` },
          {
            id: 'reports',
            label: `Reported Accounts (${reports.filter((r) => r.status === 'open').length} open)`,
          },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id)}
            className={`relative rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-bold border transition ${
              activeTab === t.id
                ? 'text-white border-[#064B50]'
                : 'bg-white text-[#064B50] border-[#064B50]/15 hover:border-[#0D8585]'
            }`}
          >
            {activeTab === t.id && (
              <ActivePill layoutId="admin-dashboard-tab" className="rounded-2xl bg-[#064B50]" />
            )}
            <span className="relative z-10">{t.label}</span>
          </button>
        ))}
      </div>

      {/* GUIDE VERIFICATIONS & DIRECTORY */}
      {activeTab === 'guides' && (
        <div className="space-y-4">
          {guides.map((g) => (
            <div
              key={g.id}
              className="rounded-3xl bg-white border border-[#064B50]/10 p-5 sm:p-6 shadow-card flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="flex items-start sm:items-center gap-4">
                <img
                  src={g.avatar}
                  alt={g.name}
                  className="h-14 w-14 rounded-2xl object-cover object-top shrink-0"
                />
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-heading text-base font-bold text-[#064B50]">{g.name}</h3>
                    <StatusBadge status={g.verificationStatus} />
                  </div>
                  <p className="text-xs text-[#183438]/75">
                    {g.email} • {g.mobile} • {formatINR(g.hourlyRate)}/hr
                  </p>
                  <p className="text-xs text-[#0D8585] font-medium">
                    Covers: {g.areasCovered.join(', ')} • Speaks: {g.languages.join(', ')}
                  </p>
                  <p className="text-xs text-[#183438]/70">
                    Communication review:{' '}
                    <strong className="text-[#064B50]">
                      {g.communicationReviewStatus || 'Pending Review'}
                    </strong>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => openGuideReview(g)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] px-3.5 py-2 text-xs font-bold text-[#064B50] hover:bg-[#064B50] hover:text-white transition"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>View Profile</span>
                </button>

                {g.verificationStatus !== 'verified' && (
                  <button
                    type="button"
                    onClick={() => updateGuideVerification(g.id, 'verified')}
                    disabled={
                      !g.isSampleDemo &&
                      (!g.introVideoId || g.communicationReviewStatus !== 'Approved')
                    }
                    title="Approve the introduction video review before publishing."
                    className="rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700 transition disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Approve Guide
                  </button>
                )}

                {g.verificationStatus !== 'rejected' && (
                  <button
                    type="button"
                    onClick={() => updateGuideVerification(g.id, 'rejected')}
                    className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-bold text-red-600 hover:bg-red-100 transition"
                  >
                    Reject
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MANAGE TOURISTS */}
      {activeTab === 'tourists' && (
        <div className="rounded-3xl bg-white border border-[#064B50]/10 shadow-card overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FFF9EF] border-b border-[#064B50]/10 text-xs uppercase text-[#064B50]">
              <tr>
                <th className="px-5 py-3.5">Traveller</th>
                <th className="px-5 py-3.5">Contact</th>
                <th className="px-5 py-3.5">Language</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#064B50]/10">
              {tourists.map((t) => (
                <tr key={t.id} className="hover:bg-[#FFF9EF]/50">
                  <td className="px-5 py-4 font-semibold text-[#064B50]">
                    {t.fullName}
                    <p className="text-xs font-normal text-[#183438]/60">Joined {t.joinedAt}</p>
                  </td>
                  <td className="px-5 py-4 text-xs text-[#183438]/80">
                    <div>{t.email}</div>
                    <div>{t.mobile}</div>
                  </td>
                  <td className="px-5 py-4 text-xs font-medium">{t.preferredLanguage}</td>
                  <td className="px-5 py-4">
                    <StatusBadge status={t.status} />
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => toggleTouristStatus(t.id)}
                      className={`rounded-xl px-3.5 py-1.5 text-xs font-bold border transition ${
                        t.status === 'active'
                          ? 'border-red-200 bg-red-50 text-red-600 hover:bg-red-100'
                          : 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                      }`}
                    >
                      {t.status === 'active' ? 'Suspend' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* MONITOR BOOKINGS */}
      {activeTab === 'bookings' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {['all', 'pending', 'accepted', 'completed', 'cancelled', 'rejected'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setBookingFilter(st)}
                className={`relative rounded-xl px-3.5 py-1.5 text-xs font-bold capitalize border transition ${
                  bookingFilter === st
                    ? 'text-white border-[#0D8585]'
                    : 'bg-white text-[#064B50] border-[#064B50]/15'
                }`}
              >
                {bookingFilter === st && (
                  <ActivePill layoutId="admin-booking-filter" className="rounded-xl bg-[#0D8585]" />
                )}
                <span className="relative z-10">{st}</span>
              </button>
            ))}
          </div>

          <div className="rounded-3xl bg-white border border-[#064B50]/10 shadow-card overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#FFF9EF] border-b border-[#064B50]/10 text-xs uppercase text-[#064B50]">
                <tr>
                  <th className="px-5 py-3.5">ID</th>
                  <th className="px-5 py-3.5">Tourist & Guide</th>
                  <th className="px-5 py-3.5">Trail & Schedule</th>
                  <th className="px-5 py-3.5">Amount</th>
                  <th className="px-5 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#064B50]/10">
                {filteredBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-[#FFF9EF]/50">
                    <td className="px-5 py-4 text-xs font-bold text-[#0D8585]">{b.id}</td>
                    <td className="px-5 py-4 text-xs">
                      <div className="font-bold text-[#064B50]">{b.touristName}</div>
                      <div className="text-[#183438]/70">Guide: {b.guideName}</div>
                    </td>
                    <td className="px-5 py-4 text-xs">
                      <div className="font-semibold text-[#064B50]">{b.destination}</div>
                      <div className="text-[#183438]/70">
                        {formatDateDisplay(b.date)} • {b.timeSlot}
                      </div>
                    </td>
                    <td className="px-5 py-4 font-bold text-[#064B50]">
                      {formatINR(b.priceBreakdown?.total)}
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={b.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* REPORTED ACCOUNTS */}
      {activeTab === 'reports' && (
        <div className="space-y-4">
          {reports.map((rep) => (
            <div
              key={rep.id}
              className="rounded-3xl bg-white border border-[#064B50]/10 p-6 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#F28C28]">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    {rep.id}
                  </span>
                  <StatusBadge status={rep.status} />
                  <span className="text-xs text-[#183438]/60">
                    Reported on {rep.createdAt}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-base text-[#064B50]">
                  {rep.targetType === 'guide' ? 'Guide' : 'Tourist'}: {rep.targetName}
                </h3>
                <p className="text-xs text-[#183438]/80">{rep.reason}</p>
                <p className="text-[11px] text-[#183438]/60">Reported by: {rep.reportedBy}</p>
              </div>

              {rep.status === 'open' && (
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => resolveReport(rep.id, 'resolved')}
                    className="rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700 transition"
                  >
                    Mark Resolved
                  </button>
                  <button
                    type="button"
                    onClick={() => resolveReport(rep.id, 'dismissed')}
                    className="rounded-xl border border-[#064B50]/20 px-3.5 py-2 text-xs font-bold text-[#064B50] hover:bg-[#FFF9EF] transition"
                  >
                    Dismiss
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* GUIDE DETAIL INSPECTION MODAL */}
      {selectedGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#064B50]/55 backdrop-blur-sm p-4">
          <div className="max-w-lg w-full rounded-3xl bg-white p-6 sm:p-7 shadow-elevated space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-heading text-lg font-bold text-[#064B50]">
                Guide Application Inspection
              </h3>
              <button
                type="button"
                onClick={() => setSelectedGuide(null)}
                className="p-1.5 rounded-xl hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center gap-4">
              <img
                src={selectedGuide.avatar}
                alt={selectedGuide.name}
                className="h-16 w-16 rounded-2xl object-cover object-top"
              />
              <div>
                <h4 className="font-heading font-bold text-lg text-[#064B50]">
                  {selectedGuide.name}
                </h4>
                <p className="text-xs text-[#183438]/75">
                  Age {selectedGuide.age} • {selectedGuide.address}
                </p>
                <StatusBadge status={selectedGuide.verificationStatus} />
              </div>
            </div>

            <div className="rounded-2xl bg-[#FFF9EF] border border-[#064B50]/10 p-4 text-xs space-y-2">
              <p>
                <strong>Government ID Ref:</strong>{' '}
                {selectedGuide.idDocumentRef || 'Verified Local Document on File'}
              </p>
              <p>
                <strong>Languages:</strong> {selectedGuide.languages.join(', ')}
              </p>
              <p>
                <strong>Destinations:</strong> {selectedGuide.areasCovered.join(', ')}
              </p>
              <p>
                <strong>Experience & Rate:</strong> {selectedGuide.experienceYears} years •{' '}
                {formatINR(selectedGuide.hourlyRate)}/hr
              </p>
              <p className="leading-relaxed">
                <strong>Bio:</strong> {selectedGuide.shortBio}
              </p>
            </div>

            <GuideIntroVideo guide={selectedGuide} />

            <div className="rounded-2xl border border-[#064B50]/10 p-4 space-y-3">
              <div>
                <label
                  htmlFor="communication-review-status"
                  className="block text-xs font-bold text-[#064B50]"
                >
                  Communication review status
                </label>
                <select
                  id="communication-review-status"
                  value={communicationStatus}
                  onChange={(event) => setCommunicationStatus(event.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] px-3 py-2 text-sm text-[#183438]"
                >
                  <option>Pending Review</option>
                  <option>Approved</option>
                  <option>Needs Revision</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="communication-review-notes"
                  className="block text-xs font-bold text-[#064B50]"
                >
                  Communication review notes
                </label>
                <textarea
                  id="communication-review-notes"
                  rows={3}
                  value={communicationNotes}
                  onChange={(event) => setCommunicationNotes(event.target.value)}
                  placeholder="Notes on clarity, tone, and guiding languages…"
                  className="mt-1.5 w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] p-3 text-sm text-[#183438]"
                />
              </div>
              <button
                type="button"
                onClick={saveCommunicationReview}
                className="rounded-xl bg-[#0D8585] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#064B50]"
              >
                Save communication review
              </button>
            </div>

            <div className="flex flex-wrap justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  updateGuideVerification(selectedGuide.id, 'rejected');
                  setSelectedGuide(null);
                }}
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-xs font-bold text-red-600"
              >
                Reject
              </button>
              <button
                type="button"
                onClick={() => {
                  updateGuideVerification(selectedGuide.id, 'verified');
                }}
                disabled={
                  !selectedGuide.isSampleDemo &&
                  (!selectedGuide.introVideoId ||
                    selectedGuide.communicationReviewStatus !== 'Approved')
                }
                className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                Approve & Publish Guide
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
