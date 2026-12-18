import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Phone, Lock, ArrowRight } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import { useApp } from '../context/AppContext';
import { validateTouristRegistration } from '../utils/validators';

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
    <div className="min-h-[calc(100vh-140px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-lg w-full rounded-3xl bg-white border border-[#064B50]/10 p-7 sm:p-9 shadow-elevated space-y-6">
        <div className="text-center space-y-2">
          <Link to="/" className="inline-block">
            <BrandLogo size="lg" />
          </Link>
          <h1 className="font-heading text-2xl font-extrabold text-[#064B50] pt-2">
            Create Your Tourist Account
          </h1>
          <p className="text-sm text-[#183438]/70">
            Save favourite Ratnagiri guides, request custom slots, and track upcoming trails.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#064B50] mb-1">Full Name *</label>
            <div className="relative">
              <User className="h-4 w-4 text-[#0D8585] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={form.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                placeholder="e.g., Tanvi Deshmukh"
                className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] pl-10 pr-3.5 py-2.5 text-sm focus:border-[#0D8585] focus:outline-none"
              />
            </div>
            {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#064B50] mb-1">Email Address *</label>
              <div className="relative">
                <Mail className="h-4 w-4 text-[#0D8585] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="tanvi@example.com"
                  className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] pl-10 pr-3.5 py-2.5 text-sm focus:border-[#0D8585] focus:outline-none"
                />
              </div>
              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-[#064B50] mb-1">
                Mobile Number *
              </label>
              <div className="relative">
                <Phone className="h-4 w-4 text-[#0D8585] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  value={form.mobile}
                  onChange={(e) => updateField('mobile', e.target.value)}
                  placeholder="9820112233"
                  className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] pl-10 pr-3.5 py-2.5 text-sm focus:border-[#0D8585] focus:outline-none"
                />
              </div>
              {errors.mobile && <p className="mt-1 text-xs text-red-600">{errors.mobile}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#064B50] mb-1">Password *</label>
              <div className="relative">
                <Lock className="h-4 w-4 text-[#0D8585] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) => updateField('password', e.target.value)}
                  placeholder="Min. 6 characters"
                  className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] pl-10 pr-3.5 py-2.5 text-sm focus:border-[#0D8585] focus:outline-none"
                />
              </div>
              {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-[#064B50] mb-1">
                Confirm Password *
              </label>
              <div className="relative">
                <Lock className="h-4 w-4 text-[#0D8585] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={form.confirmPassword}
                  onChange={(e) => updateField('confirmPassword', e.target.value)}
                  placeholder="Re-enter password"
                  className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] pl-10 pr-3.5 py-2.5 text-sm focus:border-[#0D8585] focus:outline-none"
                />
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-red-600">{errors.confirmPassword}</p>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#064B50] px-5 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#0D8585] transition"
          >
            <span>Register as Traveller</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="pt-4 border-t border-[#064B50]/10 text-center text-xs text-[#183438]/75 space-y-1.5">
          <p>
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-[#0D8585] hover:underline">
              Sign In
            </Link>
          </p>
          <p>
            Are you a Ratnagiri local wanting to guide?{' '}
            <Link to="/become-guide" className="font-bold text-[#F28C28] hover:underline">
              Register as a Guide
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
