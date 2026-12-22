import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldAlert,
  Upload,
  UserCheck,
  IndianRupee,
  CheckCircle2,
  FileCheck2,
  Video,
  ArrowRight,
  ArrowLeft,
  Check,
} from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import { RATNAGIRI_DESTINATIONS, LANGUAGES_LIST } from '../data/destinations';
import { useApp } from '../context/AppContext';
import { isValidEmail, isValidIndianMobile, validateGuideRegistration } from '../utils/validators';
import { saveGuideIntroVideo } from '../utils/mediaStorage';
import { formatINR } from '../utils/formatters';

const STEPS = [
  { id: 1, title: 'Personal', desc: 'Contact & photo' },
  { id: 2, title: 'Expertise', desc: 'Languages & areas' },
  { id: 3, title: 'Schedule', desc: 'Pricing & days' },
  { id: 4, title: 'Verify', desc: 'ID & intro video' },
];

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const SPECIALIZATIONS = [
  'Sea Forts & History',
  'Coastal & Beach Walks',
  'Temple & Spiritual Heritage',
  'Photography Viewpoints',
  'Village & Folklore Trails',
  'Family-Friendly Pacing',
];

export default function GuideRegisterPage() {
  const { registerGuide } = useApp();

  const [step, setStep] = useState(1);
  const [submittedGuide, setSubmittedGuide] = useState(null);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    mobile: '',
    age: '',
    address: '',
    avatarPreview: '',
    avatarFileName: '',
    idType: 'Aadhaar Card',
    idNumber: '',
    idFileName: '',
    languages: ['Marathi'],
    destinations: ['Ganpatipule'],
    specializations: ['Sea Forts & History'],
    about: '',
    introVideo: null,
    introVideoFileName: '',
    experienceYears: '2',
    hourlyRate: '450',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    workingStart: '07:00',
    workingEnd: '18:30',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [introVideoPreview, setIntroVideoPreview] = useState('');

  useEffect(() => {
    if (!form.introVideo) {
      setIntroVideoPreview('');
      return undefined;
    }
    const previewUrl = URL.createObjectURL(form.introVideo);
    setIntroVideoPreview(previewUrl);
    return () => URL.revokeObjectURL(previewUrl);
  }, [form.introVideo]);

  const toggleMulti = (field, value) => {
    setForm((prev) => {
      const exists = prev[field].includes(value);
      const next = exists
        ? prev[field].filter((v) => v !== value)
        : [...prev[field], value];
      return { ...prev, [field]: next };
    });
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({
        ...prev,
        avatarPreview: reader.result,
        avatarFileName: file.name,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleIdUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setForm((prev) => ({ ...prev, idFileName: file.name }));
  };

  const handleIntroVideoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setForm((prev) => ({
      ...prev,
      introVideo: file,
      introVideoFileName: file.name,
    }));
    setErrors((prev) => ({ ...prev, introVideo: '' }));
  };

  const validateCurrentStep = (currentStep) => {
    const stepErrors = {};
    if (currentStep === 1) {
      if (!form.fullName?.trim() || form.fullName.trim().length < 3) {
        stepErrors.fullName = 'Full name is required (at least 3 characters).';
      }
      if (!isValidEmail(form.email)) stepErrors.email = 'Enter a valid email address.';
      if (!isValidIndianMobile(form.mobile))
        stepErrors.mobile = 'Enter a valid 10-digit Indian mobile number.';
      const age = Number(form.age);
      if (!age || age < 18 || age > 75)
        stepErrors.age = 'Guides must be between 18 and 75 years old.';
      if (!form.address?.trim() || form.address.trim().length < 8)
        stepErrors.address = 'Enter your Ratnagiri local residential address.';
    } else if (currentStep === 2) {
      if (!form.languages?.length)
        stepErrors.languages = 'Select at least one language you can guide in.';
      if (!form.destinations?.length)
        stepErrors.destinations = 'Select at least one Ratnagiri destination.';
      if (form.experienceYears === '' || Number(form.experienceYears) < 0)
        stepErrors.experienceYears = 'Specify your guiding experience in years.';
      if (!form.about?.trim() || form.about.trim().length < 30)
        stepErrors.about = 'Write a short introduction (at least 30 characters).';
    } else if (currentStep === 3) {
      const rate = Number(form.hourlyRate);
      if (!rate || rate < 150 || rate > 3000)
        stepErrors.hourlyRate = 'Hourly charges must be between ₹150 and ₹3,000.';
      if (!form.availableDays?.length)
        stepErrors.availableDays = 'Select at least one available day.';
    }
    return stepErrors;
  };

  const handleNext = () => {
    const stepErrors = validateCurrentStep(step);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    setStep((prev) => Math.min(4, prev + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateGuideRegistration(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      // Jump to the first step that contains an error
      if (
        validationErrors.fullName ||
        validationErrors.email ||
        validationErrors.mobile ||
        validationErrors.age ||
        validationErrors.address
      ) {
        setStep(1);
      } else if (
        validationErrors.languages ||
        validationErrors.destinations ||
        validationErrors.about ||
        validationErrors.experienceYears
      ) {
        setStep(2);
      } else if (validationErrors.hourlyRate) {
        setStep(3);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setIsSubmitting(true);
    try {
      const introVideoId = await saveGuideIntroVideo(form.introVideo);
      const created = registerGuide({ ...form, introVideoId });
      setSubmittedGuide(created);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      setErrors((prev) => ({
        ...prev,
        introVideo:
          error instanceof Error
            ? error.message
            : 'Could not save your introduction video in this browser.',
      }));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submittedGuide) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-14">
        <div className="rounded-3xl bg-white border border-[#075B53]/15 p-8 sm:p-10 shadow-elevated text-center space-y-5">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <span className="inline-block rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-semibold text-amber-800">
            Application Status: Pending Verification
          </span>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#1F2933]">
            Thank you, {submittedGuide.name}!
          </h1>
          <p className="text-sm text-[#52606D] leading-relaxed">
            Your local guide application and introduction video have been saved for Admin review.
            Once your ID and communication review are approved, your profile will be published on
            Explore Guides.
          </p>

          <div className="rounded-2xl bg-[#FAF5EC] border border-[#075B53]/10 p-4 text-left text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-[#52606D]">Destinations</span>
              <strong className="text-[#1F2933]">{submittedGuide.areasCovered.join(', ')}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-[#52606D]">Languages</span>
              <strong className="text-[#1F2933]">{submittedGuide.languages.join(', ')}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-[#52606D]">Hourly Rate</span>
              <strong className="text-[#075B53]">{formatINR(submittedGuide.hourlyRate)}/hr</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-[#52606D]">Communication Review</span>
              <strong className="text-amber-800">{submittedGuide.communicationReviewStatus}</strong>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link to="/dashboard/guide" className="btn-teal">
              Open Guide Dashboard
            </Link>
            <Link to="/" className="btn-outline">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const halfDayEstimate = Math.round((Number(form.hourlyRate) || 0) * 4 * 0.9);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="rounded-3xl bg-white border border-[#075B53]/10 p-6 sm:p-10 shadow-elevated space-y-7">
        {/* Heading */}
        <div className="text-center space-y-2">
          <BrandLogo size="md" className="mx-auto" />
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#1F2933] pt-1">
            Become a Local Guide in Ratnagiri
          </h1>
          <p className="text-sm text-[#52606D] max-w-lg mx-auto">
            Complete the four short steps below to apply. Profiles go live after Admin review.
          </p>
        </div>

        {/* Progress Indicator */}
        <ol className="grid grid-cols-4 gap-2 sm:gap-3" aria-label="Registration progress">
          {STEPS.map((s) => {
            const done = step > s.id;
            const active = step === s.id;
            return (
              <li key={s.id} className="space-y-1.5">
                <button
                  type="button"
                  onClick={() => {
                    if (s.id < step) setStep(s.id);
                  }}
                  disabled={s.id > step}
                  className="w-full text-left group disabled:cursor-default"
                >
                  <div
                    className={`h-1.5 w-full rounded-full transition-colors ${
                      done || active ? 'bg-[#075B53]' : 'bg-[#F5EBDD]'
                    }`}
                  />
                  <div className="flex items-center gap-1.5 pt-2">
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                        done
                          ? 'bg-emerald-600 text-white'
                          : active
                          ? 'bg-[#E98B36] text-white'
                          : 'bg-[#F5EBDD] text-[#52606D]'
                      }`}
                    >
                      {done ? <Check className="h-3 w-3" /> : s.id}
                    </span>
                    <div className="min-w-0 hidden sm:block">
                      <p
                        className={`text-xs font-semibold truncate ${
                          active ? 'text-[#075B53]' : 'text-[#52606D]'
                        }`}
                      >
                        {s.title}
                      </p>
                    </div>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* STEP 1: PERSONAL & CONTACT */}
          {step === 1 && (
            <div className="space-y-5">
              <div className="border-b border-[#075B53]/10 pb-3">
                <h2 className="font-heading text-lg font-bold text-[#1F2933]">
                  Step 1: Personal & Contact Details
                </h2>
                <p className="text-xs text-[#52606D]">
                  Tell us who you are and where in Ratnagiri you are based.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1F2933] mb-1">Full Name *</label>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="e.g., Mandar Patwardhan"
                    className="input-field"
                  />
                  {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1F2933] mb-1">Email Address *</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="mandar@example.com"
                    className="input-field"
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1F2933] mb-1">Mobile Number *</label>
                  <input
                    type="tel"
                    value={form.mobile}
                    onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                    placeholder="9823012345"
                    className="input-field"
                  />
                  {errors.mobile && <p className="mt-1 text-xs text-red-600">{errors.mobile}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1F2933] mb-1">Age (18+) *</label>
                  <input
                    type="number"
                    min={18}
                    max={75}
                    value={form.age}
                    onChange={(e) => setForm({ ...form, age: e.target.value })}
                    placeholder="26"
                    className="input-field"
                  />
                  {errors.age && <p className="mt-1 text-xs text-red-600">{errors.age}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F2933] mb-1">
                  Ratnagiri Local Address *
                </label>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="House/Lane, Locality, Ratnagiri, PIN Code"
                  className="input-field"
                />
                {errors.address && <p className="mt-1 text-xs text-red-600">{errors.address}</p>}
              </div>

              <div className="rounded-2xl bg-[#FAF5EC] border border-dashed border-[#075B53]/25 p-4 space-y-2">
                <label className="block text-xs font-semibold text-[#1F2933]">
                  Profile Photograph (Optional Demo Upload)
                </label>
                <div className="flex items-center gap-3.5">
                  {form.avatarPreview ? (
                    <img
                      src={form.avatarPreview}
                      alt="Profile preview"
                      className="h-14 w-14 rounded-xl object-cover object-top"
                    />
                  ) : (
                    <div className="h-14 w-14 rounded-xl bg-white border border-[#075B53]/15 flex items-center justify-center text-[#075B53]">
                      <Upload className="h-5 w-5" />
                    </div>
                  )}
                  <label className="cursor-pointer rounded-xl bg-white border border-[#075B53]/20 px-4 py-2 text-xs font-semibold text-[#075B53] hover:bg-[#075B53] hover:text-white transition">
                    <span>{form.avatarFileName ? 'Change Photo' : 'Upload Photo'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                {form.avatarFileName && (
                  <p className="text-[11px] text-[#075B53] truncate">{form.avatarFileName}</p>
                )}
              </div>
            </div>
          )}

          {/* STEP 2: EXPERTISE & LANGUAGES */}
          {step === 2 && (
            <div className="space-y-5">
              <div className="border-b border-[#075B53]/10 pb-3">
                <h2 className="font-heading text-lg font-bold text-[#1F2933]">
                  Step 2: Languages, Areas & Storytelling
                </h2>
                <p className="text-xs text-[#52606D]">
                  Help tourists discover your strengths and Ratnagiri coverage.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F2933] mb-2">
                  Languages Spoken *
                </label>
                <div className="flex flex-wrap gap-2">
                  {LANGUAGES_LIST.map((lang) => {
                    const selected = form.languages.includes(lang);
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => toggleMulti('languages', lang)}
                        className={`rounded-xl px-4 py-2 text-xs font-semibold border transition ${
                          selected
                            ? 'bg-[#075B53] text-white border-[#075B53]'
                            : 'bg-[#FAF5EC] text-[#1F2933] border-[#075B53]/15 hover:border-[#075B53]'
                        }`}
                      >
                        {lang}
                      </button>
                    );
                  })}
                </div>
                {errors.languages && <p className="mt-1 text-xs text-red-600">{errors.languages}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F2933] mb-2">
                  Ratnagiri Destinations Covered *
                </label>
                <div className="flex flex-wrap gap-2">
                  {RATNAGIRI_DESTINATIONS.map((dest) => {
                    const selected = form.destinations.includes(dest.name);
                    return (
                      <button
                        key={dest.id}
                        type="button"
                        onClick={() => toggleMulti('destinations', dest.name)}
                        className={`rounded-xl px-4 py-2 text-xs font-semibold border transition ${
                          selected
                            ? 'bg-[#E98B36] text-white border-[#E98B36]'
                            : 'bg-[#FAF5EC] text-[#1F2933] border-[#075B53]/15 hover:border-[#E98B36]'
                        }`}
                      >
                        {dest.name}
                      </button>
                    );
                  })}
                </div>
                {errors.destinations && (
                  <p className="mt-1 text-xs text-red-600">{errors.destinations}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F2933] mb-2">
                  Specializations (Optional)
                </label>
                <div className="flex flex-wrap gap-2">
                  {SPECIALIZATIONS.map((spec) => {
                    const selected = form.specializations.includes(spec);
                    return (
                      <button
                        key={spec}
                        type="button"
                        onClick={() => toggleMulti('specializations', spec)}
                        className={`rounded-xl px-3.5 py-1.5 text-xs font-medium border transition ${
                          selected
                            ? 'bg-[#075B53]/10 text-[#075B53] border-[#075B53]'
                            : 'bg-white text-[#52606D] border-[#075B53]/15 hover:border-[#075B53]/40'
                        }`}
                      >
                        {spec}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="max-w-xs">
                <label className="block text-xs font-semibold text-[#1F2933] mb-1">
                  Guiding Experience (Years) *
                </label>
                <input
                  type="number"
                  min={0}
                  max={40}
                  value={form.experienceYears}
                  onChange={(e) => setForm({ ...form, experienceYears: e.target.value })}
                  className="input-field"
                />
                {errors.experienceYears && (
                  <p className="mt-1 text-xs text-red-600">{errors.experienceYears}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F2933] mb-1">
                  Introduction & Local Knowledge *
                </label>
                <textarea
                  rows={4}
                  value={form.about}
                  onChange={(e) => setForm({ ...form, about: e.target.value })}
                  placeholder="Share what makes Ratnagiri special to you, your local stories, and your guiding style..."
                  className="input-field"
                />
                <p className="mt-1 text-[11px] text-[#52606D]">
                  Minimum 30 characters ({form.about.trim().length}/30)
                </p>
                {errors.about && <p className="mt-1 text-xs text-red-600">{errors.about}</p>}
              </div>
            </div>
          )}

          {/* STEP 3: PRICING & AVAILABILITY */}
          {step === 3 && (
            <div className="space-y-5">
              <div className="border-b border-[#075B53]/10 pb-3">
                <h2 className="font-heading text-lg font-bold text-[#1F2933]">
                  Step 3: Expected Charges & Availability
                </h2>
                <p className="text-xs text-[#52606D]">
                  You can update days, hours, and blocked dates anytime in your Guide Dashboard.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                <div>
                  <label className="block text-xs font-semibold text-[#1F2933] mb-1">
                    Hourly Charges (₹ INR) *
                  </label>
                  <div className="relative">
                    <IndianRupee className="h-4 w-4 text-[#E98B36] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="number"
                      min={150}
                      max={3000}
                      step={25}
                      value={form.hourlyRate}
                      onChange={(e) => setForm({ ...form, hourlyRate: e.target.value })}
                      className="input-field pl-10 tabular-nums"
                    />
                  </div>
                  {errors.hourlyRate && (
                    <p className="mt-1 text-xs text-red-600">{errors.hourlyRate}</p>
                  )}
                </div>

                <div className="rounded-2xl bg-[#FAF5EC] border border-[#075B53]/10 p-4 text-xs space-y-1">
                  <p className="font-semibold text-[#075B53]">Suggested Half-Day Rate (4 hrs)</p>
                  <p className="font-heading text-2xl font-bold text-[#1F2933] tabular-nums">
                    {formatINR(halfDayEstimate)}
                  </p>
                  <p className="text-[#52606D]">Includes automatic 10% half-day bundle discount.</p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F2933] mb-2">
                  Available Days *
                </label>
                <div className="flex flex-wrap gap-2">
                  {WEEKDAYS.map((day) => {
                    const active = form.availableDays.includes(day);
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => toggleMulti('availableDays', day)}
                        className={`rounded-xl px-4 py-2 text-xs font-semibold border transition ${
                          active
                            ? 'bg-[#075B53] text-white border-[#075B53]'
                            : 'bg-[#FAF5EC] text-[#52606D] border-[#075B53]/15'
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
                {errors.availableDays && (
                  <p className="mt-1 text-xs text-red-600">{errors.availableDays}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4 max-w-sm">
                <div>
                  <label className="block text-xs font-semibold text-[#1F2933] mb-1">
                    Working Hours Start
                  </label>
                  <input
                    type="time"
                    value={form.workingStart}
                    onChange={(e) => setForm({ ...form, workingStart: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1F2933] mb-1">
                    Working Hours End
                  </label>
                  <input
                    type="time"
                    value={form.workingEnd}
                    onChange={(e) => setForm({ ...form, workingEnd: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: VERIFICATION & INTRO VIDEO */}
          {step === 4 && (
            <div className="space-y-5">
              <div className="border-b border-[#075B53]/10 pb-3">
                <h2 className="font-heading text-lg font-bold text-[#1F2933]">
                  Step 4: Verification & Introduction Video
                </h2>
                <p className="text-xs text-[#52606D]">
                  Admins review your ID reference and intro video before approving your profile.
                </p>
              </div>

              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 flex items-start gap-2.5 text-xs text-amber-900">
                <ShieldAlert className="h-4 w-4 text-[#E98B36] shrink-0 mt-0.5" />
                <span>
                  Application status starts as <strong>Pending Review</strong>. It only appears in
                  public search after Admin approves your communication video and details.
                </span>
              </div>

              <div className="rounded-2xl bg-[#FAF5EC] border border-dashed border-[#075B53]/25 p-4 space-y-3">
                <label className="block text-xs font-semibold text-[#1F2933]">
                  Government ID Reference (Placeholder) *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <select
                    value={form.idType}
                    onChange={(e) => setForm({ ...form, idType: e.target.value })}
                    className="input-field bg-white"
                  >
                    <option>Aadhaar Card</option>
                    <option>PAN Card</option>
                    <option>Voter ID</option>
                    <option>Driving Licence</option>
                  </select>
                  <input
                    type="text"
                    value={form.idNumber}
                    onChange={(e) => setForm({ ...form, idNumber: e.target.value })}
                    placeholder="ID Reference # (min 6 chars)"
                    className="input-field bg-white"
                  />
                </div>
                <label className="inline-flex items-center gap-1.5 cursor-pointer text-xs font-semibold text-[#075B53] hover:underline">
                  <FileCheck2 className="h-4 w-4" />
                  <span>
                    {form.idFileName ? `Attached: ${form.idFileName}` : 'Attach ID scan placeholder'}
                  </span>
                  <input type="file" onChange={handleIdUpload} className="hidden" />
                </label>
                {errors.idNumber && <p className="text-xs text-red-600">{errors.idNumber}</p>}
              </div>

              <div className="rounded-2xl border border-dashed border-[#075B53]/30 bg-[#FAF5EC] p-4 sm:p-5 space-y-3">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-white border border-[#075B53]/10 p-2 text-[#075B53]">
                    <Video className="h-5 w-5" />
                  </div>
                  <div>
                    <label
                      htmlFor="guide-intro-video"
                      className="text-sm font-bold text-[#1F2933]"
                    >
                      Introduction Video (Required) *
                    </label>
                    <p className="mt-1 text-xs leading-relaxed text-[#52606D]">
                      Upload a short introduction (up to 50 MB) so admins can review communication
                      clarity and language fluency. Stored locally in this browser for the demo.
                    </p>
                  </div>
                </div>
                <input
                  id="guide-intro-video"
                  type="file"
                  accept="video/*"
                  onChange={handleIntroVideoUpload}
                  className="block w-full text-xs text-[#1F2933] file:mr-3 file:rounded-lg file:border-0 file:bg-white file:px-3 file:py-2 file:text-xs file:font-semibold file:text-[#075B53] hover:file:bg-[#075B53]/10"
                />
                {form.introVideoFileName && (
                  <p className="text-xs font-medium text-[#075B53] break-all">
                    Selected: {form.introVideoFileName}
                  </p>
                )}
                {introVideoPreview && (
                  <video
                    src={introVideoPreview}
                    controls
                    playsInline
                    preload="metadata"
                    className="aspect-video max-h-72 w-full rounded-xl bg-[#075B53]"
                    aria-label="Introduction video preview"
                  >
                    Your browser does not support video playback.
                  </video>
                )}
                {errors.introVideo && (
                  <p className="text-xs text-red-600" role="alert">
                    {errors.introVideo}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="pt-4 border-t border-[#075B53]/10 flex items-center justify-between gap-3">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((prev) => prev - 1)}
                className="btn-outline"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </button>
            ) : (
              <Link to="/login" className="text-xs font-semibold text-[#52606D] hover:text-[#075B53]">
                Already registered? Login
              </Link>
            )}

            {step < 4 ? (
              <button type="button" onClick={handleNext} className="btn-teal">
                <span>Continue</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button type="submit" disabled={isSubmitting} className="btn-primary px-6 py-3">
                <UserCheck className="h-4 w-4" />
                <span>{isSubmitting ? 'Submitting…' : 'Submit Application'}</span>
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
