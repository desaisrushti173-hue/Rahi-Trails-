import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Phone, Lock, ArrowRight, Eye, EyeOff, MapPin } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import { useApp } from '../context/AppContext';
import { validateTouristRegistration } from '../utils/validators';
import destGanpatipule from '../assets/images/dest-ganpatipule.jpg';

export default function RegisterPage() {
  const { registerTourist } = useApp();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateTouristRegistration(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const res = registerTourist(form);
    if (res.ok) {
      navigate('/dashboard/tourist');
    } else if (res.error) {
      setErrors({ email: res.error });
    }
  };

  return (
    <div className="min-h-[calc(100vh-120px)] flex items-center justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl w-full rounded-3xl bg-white border border-[#075B53]/10 shadow-elevated overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Visual Panel */}
        <div className="hidden lg:flex lg:col-span-5 relative flex-col justify-between p-10 text-white bg-[#075B53]">
          <img
            src={destGanpatipule}
            alt="Ganpatipule coastal temple and beach"
            className="absolute inset-0 h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#075B53] via-[#075B53]/70 to-[#075B53]/40" />

          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-[#F0C571]">
              <MapPin className="h-3.5 w-3.5 text-[#E98B36]" />
              Traveller Registration
            </span>
          </div>

          <div className="relative z-10 space-y-3">
            <h2 className="font-heading text-3xl font-bold leading-tight">
              Start exploring Ratnagiri with locals.
            </h2>
            <p className="text-sm text-white/85 leading-relaxed">
              Save favourite guides, check open timeslots, request custom walks, and track every
              booking from one clean dashboard.
            </p>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-7 p-6 sm:p-10 space-y-6">
          <div className="text-center lg:text-left space-y-2">
            <Link to="/" className="inline-block">
              <BrandLogo size="md" />
            </Link>
            <h1 className="font-heading text-2xl font-bold text-[#1F2933] pt-1">
              Create Your Tourist Account
            </h1>
            <p className="text-sm text-[#52606D]">
              Register as a traveller to book local guides across Ratnagiri.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="reg-name" className="block text-xs font-semibold text-[#1F2933] mb-1">
                Full Name *
              </label>
              <div className="relative">
                <User className="h-4 w-4 text-[#075B53] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="reg-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  placeholder="e.g., Tanvi Deshmukh"
                  className="input-field pl-10"
                />
              </div>
              {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="reg-email" className="block text-xs font-semibold text-[#1F2933] mb-1">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="h-4 w-4 text-[#075B53] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="reg-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="tanvi@example.com"
                    className="input-field pl-10"
                  />
                </div>
                {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="reg-mobile" className="block text-xs font-semibold text-[#1F2933] mb-1">
                  Mobile Number *
                </label>
                <div className="relative">
                  <Phone className="h-4 w-4 text-[#075B53] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="reg-mobile"
                    type="tel"
                    value={form.mobile}
                    onChange={(e) => updateField('mobile', e.target.value)}
                    placeholder="9820112233"
                    className="input-field pl-10"
                  />
                </div>
                {errors.mobile && <p className="mt-1 text-xs text-red-600">{errors.mobile}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="reg-password" className="block text-xs font-semibold text-[#1F2933] mb-1">
                  Password *
                </label>
                <div className="relative">
                  <Lock className="h-4 w-4 text-[#075B53] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    value={form.password}
                    onChange={(e) => updateField('password', e.target.value)}
                    placeholder="Min. 6 characters"
                    className="input-field pl-10 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#52606D] hover:text-[#075B53]"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
              </div>

              <div>
                <label htmlFor="reg-confirm" className="block text-xs font-semibold text-[#1F2933] mb-1">
                  Confirm Password *
                </label>
                <div className="relative">
                  <Lock className="h-4 w-4 text-[#075B53] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="reg-confirm"
                    type={showConfirm ? 'text' : 'password'}
                    value={form.confirmPassword}
                    onChange={(e) => updateField('confirmPassword', e.target.value)}
                    placeholder="Re-enter password"
                    className="input-field pl-10 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#52606D] hover:text-[#075B53]"
                    aria-label={showConfirm ? 'Hide password' : 'Show password'}
                  >
                    {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="mt-1 text-xs text-red-600">{errors.confirmPassword}</p>
                )}
              </div>
            </div>

            <button type="submit" className="btn-teal w-full py-3">
              <span>Create Tourist Account</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="pt-4 border-t border-[#075B53]/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#52606D]">
            <p>
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-[#075B53] hover:underline">
                Sign In
              </Link>
            </p>
            <p>
              Local guide?{' '}
              <Link to="/become-guide" className="font-semibold text-[#E98B36] hover:underline">
                Register as a Guide
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
