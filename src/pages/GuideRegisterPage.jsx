import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldAlert,
  Upload,
  UserCheck,
  IndianRupee,
  CheckCircle2,
  FileCheck2,
  Video,
} from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import { RATNAGIRI_DESTINATIONS, LANGUAGES_LIST } from '../data/destinations';
import { useApp } from '../context/AppContext';
import { validateGuideRegistration } from '../utils/validators';
import { saveGuideIntroVideo } from '../utils/mediaStorage';

export default function GuideRegisterPage() {
  const { registerGuide } = useApp();
  const navigate = useNavigate();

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
    about: '',
    introVideo: null,
    introVideoFileName: '',
    experienceYears: '2',
    hourlyRate: '450',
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateGuideRegistration(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setIsSubmitting(true);
    try {
      const introVideoId = await saveGuideIntroVideo(form.introVideo);
      registerGuide({ ...form, introVideoId });
      navigate('/dashboard/guide');
    } catch (error) {
      setErrors((prev) => ({
        ...prev,
        introVideo:
          error instanceof Error
            ? error.message
            : 'Could not save your introduction video in this browser.',
      }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="rounded-3xl bg-white border border-[#064B50]/10 p-6 sm:p-10 shadow-elevated space-y-7">
        <div className="text-center space-y-2">
          <BrandLogo size="md" className="mx-auto" />
          <h1 className="font-heading text-3xl font-extrabold text-[#064B50] pt-2">
            Become a Local Guide in Ratnagiri
          </h1>
          <p className="text-sm text-[#183438]/75 max-w-xl mx-auto">
            Share your hometown stories part-time, set your own schedule, and earn fairly guiding
            travellers around Konkan.
          </p>
        </div>

        {/* Mandatory Admin Verification Notice */}
        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-900">
          <ShieldAlert className="h-5 w-5 text-[#F28C28] shrink-0 mt-0.5" />
          <div>
            <strong>Admin Verification Required:</strong> All guide registrations undergo identity,
            introduction-video communication, and local familiarity review by the RAHITrails Admin
            team before your profile appears to tourists.
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Personal Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#064B50] mb-1">Full Name *</label>
              <input
                type="text"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="e.g., Mandar Patwardhan"
                className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] px-3.5 py-2.5 text-sm focus:border-[#0D8585] focus:outline-none"
              />
              {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-[#064B50] mb-1">
                Email Address *
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="mandar@example.com"
                className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] px-3.5 py-2.5 text-sm focus:border-[#0D8585] focus:outline-none"
              />
              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-[#064B50] mb-1">
                Mobile Number *
              </label>
              <input
                type="tel"
                value={form.mobile}
                onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                placeholder="9823012345"
                className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] px-3.5 py-2.5 text-sm focus:border-[#0D8585] focus:outline-none"
              />
              {errors.mobile && <p className="mt-1 text-xs text-red-600">{errors.mobile}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-[#064B50] mb-1">Age (18+) *</label>
              <input
                type="number"
                min={18}
                max={75}
                value={form.age}
                onChange={(e) => setForm({ ...form, age: e.target.value })}
                placeholder="28"
                className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] px-3.5 py-2.5 text-sm focus:border-[#0D8585] focus:outline-none"
              />
              {errors.age && <p className="mt-1 text-xs text-red-600">{errors.age}</p>}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#064B50] mb-1">
              Ratnagiri Local Address *
            </label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="House/Lane, Locality, Ratnagiri, PIN Code"
              className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] px-3.5 py-2.5 text-sm focus:border-[#0D8585] focus:outline-none"
            />
            {errors.address && <p className="mt-1 text-xs text-red-600">{errors.address}</p>}
          </div>

          {/* Profile Picture & Govt ID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#FFF9EF] border border-dashed border-[#064B50]/25 p-4 space-y-2">
              <label className="block text-xs font-bold text-[#064B50]">
                Profile Picture (Optional Demo Upload)
              </label>
              <div className="flex items-center gap-3">
                {form.avatarPreview ? (
                  <img
                    src={form.avatarPreview}
                    alt="Preview"
                    className="h-12 w-12 rounded-xl object-cover"
                  />
                ) : (
                  <div className="h-12 w-12 rounded-xl bg-white border border-[#064B50]/15 flex items-center justify-center text-[#0D8585]">
                    <Upload className="h-5 w-5" />
                  </div>
                )}
                <label className="cursor-pointer rounded-xl bg-white border border-[#064B50]/20 px-3 py-2 text-xs font-semibold text-[#064B50] hover:bg-[#064B50] hover:text-white transition">
                  <span>{form.avatarFileName ? 'Change Photo' : 'Choose Photo'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="hidden"
                  />
                </label>
              </div>
              {form.avatarFileName && (
                <p className="text-[11px] text-[#0D8585] truncate">{form.avatarFileName}</p>
              )}
            </div>

            <div className="rounded-2xl bg-[#FFF9EF] border border-dashed border-[#064B50]/25 p-4 space-y-2.5">
              <label className="block text-xs font-bold text-[#064B50]">
                Government ID Submission (Placeholder) *
              </label>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={form.idType}
                  onChange={(e) => setForm({ ...form, idType: e.target.value })}
                  className="rounded-xl border border-[#064B50]/20 bg-white px-2.5 py-2 text-xs font-medium"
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
                  placeholder="ID Reference #"
                  className="rounded-xl border border-[#064B50]/20 bg-white px-2.5 py-2 text-xs"
                />
              </div>
              <label className="inline-flex items-center gap-1.5 cursor-pointer text-xs font-semibold text-[#0D8585] hover:underline">
                <FileCheck2 className="h-4 w-4" />
                <span>
                  {form.idFileName ? `Attached: ${form.idFileName}` : 'Attach ID scan placeholder'}
                </span>
                <input type="file" onChange={handleIdUpload} className="hidden" />
              </label>
              {errors.idNumber && <p className="text-xs text-red-600">{errors.idNumber}</p>}
            </div>
          </div>

          <div className="rounded-2xl border border-dashed border-[#0D8585]/35 bg-[#FFF9EF] p-4 sm:p-5 space-y-3">
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-[#0D8585]/10 p-2 text-[#0D8585]">
                <Video className="h-5 w-5" />
              </div>
              <div>
                <label htmlFor="guide-intro-video" className="text-sm font-bold text-[#064B50]">
                  Introduction Video (Required)
                </label>
                <p className="mt-1 text-xs leading-relaxed text-[#183438]/70">
                  Upload a short introduction so admins can review your communication clarity,
                  tone, and guiding languages. Video is stored in this browser for this demo.
                </p>
              </div>
            </div>
            <input
              id="guide-intro-video"
              type="file"
              accept="video/*"
              required
              onChange={handleIntroVideoUpload}
              className="block w-full text-xs text-[#183438] file:mr-3 file:rounded-lg file:border-0 file:bg-white file:px-3 file:py-2 file:text-xs file:font-semibold file:text-[#064B50] hover:file:bg-[#0D8585]/10"
            />
            {form.introVideoFileName && (
              <p className="text-xs text-[#0D8585] break-all">{form.introVideoFileName}</p>
            )}
            {introVideoPreview && (
              <video
                src={introVideoPreview}
                controls
                playsInline
                preload="metadata"
                className="aspect-video max-h-80 w-full rounded-xl bg-[#064B50]"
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

          {/* Languages Spoken */}
          <div>
            <label className="block text-xs font-bold text-[#064B50] mb-2">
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
                    className={`rounded-xl px-4 py-2 text-xs font-bold border transition ${
                      selected
                        ? 'bg-[#064B50] text-white border-[#064B50]'
                        : 'bg-[#FFF9EF] text-[#064B50] border-[#064B50]/20 hover:border-[#0D8585]'
                    }`}
                  >
                    {lang}
                  </button>
                );
              })}
            </div>
            {errors.languages && <p className="mt-1 text-xs text-red-600">{errors.languages}</p>}
          </div>

          {/* Destinations Covered */}
          <div>
            <label className="block text-xs font-bold text-[#064B50] mb-2">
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
                    className={`rounded-xl px-4 py-2 text-xs font-bold border transition ${
                      selected
                        ? 'bg-[#0D8585] text-white border-[#0D8585]'
                        : 'bg-[#FFF9EF] text-[#064B50] border-[#064B50]/20 hover:border-[#0D8585]'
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

          {/* About Yourself */}
          <div>
            <label className="block text-xs font-bold text-[#064B50] mb-1">
              About Yourself & Local Stories *
            </label>
            <textarea
              rows={4}
              value={form.about}
              onChange={(e) => setForm({ ...form, about: e.target.value })}
              placeholder="Tell travellers what makes Ratnagiri special to you, your local heritage knowledge, and your guiding style..."
              className="w-full rounded-2xl border border-[#064B50]/20 bg-[#FFF9EF] p-3.5 text-sm focus:border-[#0D8585] focus:outline-none"
            />
            {errors.about && <p className="mt-1 text-xs text-red-600">{errors.about}</p>}
          </div>

          {/* Experience & Hourly Charges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#064B50] mb-1">
                Guiding Experience (Years) *
              </label>
              <input
                type="number"
                min={0}
                max={40}
                value={form.experienceYears}
                onChange={(e) => setForm({ ...form, experienceYears: e.target.value })}
                className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] px-3.5 py-2.5 text-sm focus:border-[#0D8585] focus:outline-none"
              />
              {errors.experienceYears && (
                <p className="mt-1 text-xs text-red-600">{errors.experienceYears}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-[#064B50] mb-1">
                Hourly Charges (₹ INR) *
              </label>
              <div className="relative">
                <IndianRupee className="h-4 w-4 text-[#F28C28] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="number"
                  min={150}
                  max={3000}
                  step={25}
                  value={form.hourlyRate}
                  onChange={(e) => setForm({ ...form, hourlyRate: e.target.value })}
                  className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] pl-10 pr-3.5 py-2.5 text-sm focus:border-[#0D8585] focus:outline-none"
                />
              </div>
              {errors.hourlyRate && (
                <p className="mt-1 text-xs text-red-600">{errors.hourlyRate}</p>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="cta-shimmer hover:after:animate-shimmer w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#F28C28] px-6 py-4 text-base font-bold text-white shadow-glow hover:bg-[#df7b18] transition disabled:cursor-wait disabled:opacity-70"
          >
            <UserCheck className="h-5 w-5" />
            <span>{isSubmitting ? 'Saving Application…' : 'Submit Guide Application for Verification'}</span>
          </button>

          <p className="text-center text-xs text-[#183438]/65 flex items-center justify-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#0D8585]" />
            <span>After submitting, you can manage availability from your Guide Dashboard.</span>
          </p>
        </form>
      </div>
    </div>
  );
}
