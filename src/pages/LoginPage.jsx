import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Mail,
  Lock,
  ArrowRight,
  User,
  UserCheck,
  Shield,
  Eye,
  EyeOff,
  MapPin,
  X,
} from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import { useApp } from '../context/AppContext';
import { isValidEmail } from '../utils/validators';
import { ActivePill } from '../components/MotionPrimitives';
import heroRatnagiri from '../assets/images/hero-ratnagiri.jpg';

export default function LoginPage() {
  const { loginUser, loginWithRoleDemo } = useApp();
  const navigate = useNavigate();

  const [role, setRole] = useState('tourist');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [forgotOpen, setForgotOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!password || password.length < 4) {
      setError('Please enter your password (at least 4 characters).');
      return;
    }

    const res = loginUser({ email, password, role });
    if (res.ok) {
      navigate(res.redirect);
    } else {
      setError(res.error || 'Could not log in.');
    }
  };

  const handleDemoClick = (demoRole, path) => {
    loginWithRoleDemo(demoRole);
    navigate(path);
  };

  return (
    <div className="min-h-[calc(100vh-120px)] flex items-center justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl w-full rounded-3xl bg-white border border-[#075B53]/10 shadow-elevated overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Visual Panel */}
        <div className="hidden lg:flex lg:col-span-5 relative flex-col justify-between p-10 text-white bg-[#075B53]">
          <img
            src={heroRatnagiri}
            alt="Ratnagiri coastline"
            className="absolute inset-0 h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#075B53] via-[#075B53]/75 to-[#075B53]/45" />

          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-[#F0C571]">
              <MapPin className="h-3.5 w-3.5 text-[#E98B36]" />
              Ratnagiri, Konkan Coast
            </span>
          </div>

          <div className="relative z-10 space-y-3">
            <h2 className="font-heading text-3xl font-bold leading-tight">
              Welcome back to local Konkan trails.
            </h2>
            <p className="text-sm text-white/85 leading-relaxed">
              Sign in as a tourist, local guide, or administrator to manage bookings, schedules,
              and guide verification workflows.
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
              Sign in to RAHITrails
            </h1>
            <p className="text-sm text-[#52606D]">
              Choose your role below to continue.
            </p>
          </div>

          {/* Role Selector */}
          <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#FAF5EC] p-1 border border-[#075B53]/10">
            {[
              { id: 'tourist', label: 'Tourist', icon: User },
              { id: 'guide', label: 'Local Guide', icon: UserCheck },
              { id: 'admin', label: 'Admin', icon: Shield },
            ].map((item) => {
              const Icon = item.icon;
              const active = role === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setRole(item.id)}
                  className={`relative flex items-center justify-center gap-1.5 rounded-lg py-2.5 text-xs font-semibold transition ${
                    active ? 'text-white' : 'text-[#52606D] hover:text-[#075B53]'
                  }`}
                >
                  {active && (
                    <ActivePill layoutId="login-role-pill" className="rounded-lg bg-[#075B53]" />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-red-700"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="login-email" className="block text-xs font-semibold text-[#1F2933] mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="h-4 w-4 text-[#075B53] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="input-field pl-10"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="login-password" className="block text-xs font-semibold text-[#1F2933]">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setForgotOpen(true)}
                  className="text-xs font-medium text-[#075B53] hover:text-[#E98B36] transition"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="h-4 w-4 text-[#075B53] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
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
            </div>

            <button type="submit" className="btn-primary w-full py-3">
              <span>
                Sign In as {role === 'guide' ? 'Local Guide' : role === 'admin' ? 'Admin' : 'Tourist'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Quick Demo Access */}
          <div className="pt-4 border-t border-[#075B53]/10 space-y-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-center text-[#52606D]">
              Quick Demo Access
            </p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleDemoClick('tourist', '/dashboard/tourist')}
                className="rounded-xl border border-[#075B53]/15 bg-[#FAF5EC] py-2 text-xs font-semibold text-[#075B53] hover:bg-[#075B53] hover:text-white transition"
              >
                Tourist
              </button>
              <button
                type="button"
                onClick={() => handleDemoClick('guide', '/dashboard/guide')}
                className="rounded-xl border border-[#075B53]/15 bg-[#FAF5EC] py-2 text-xs font-semibold text-[#075B53] hover:bg-[#075B53] hover:text-white transition"
              >
                Local Guide
              </button>
              <button
                type="button"
                onClick={() => handleDemoClick('admin', '/dashboard/admin')}
                className="rounded-xl border border-[#075B53]/15 bg-[#FAF5EC] py-2 text-xs font-semibold text-[#075B53] hover:bg-[#075B53] hover:text-white transition"
              >
                Admin
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#52606D] pt-1">
            <p>
              New traveller?{' '}
              <Link to="/register" className="font-semibold text-[#075B53] hover:underline">
                Create account
              </Link>
            </p>
            <p>
              Want to guide?{' '}
              <Link to="/become-guide" className="font-semibold text-[#E98B36] hover:underline">
                Apply as a guide
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Honest Forgot Password Modal */}
      {forgotOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F2933]/50 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-elevated space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-base font-bold text-[#1F2933]">
                Password Reset
              </h3>
              <button
                type="button"
                onClick={() => setForgotOpen(false)}
                className="p-1 rounded-lg hover:bg-[#FAF5EC]"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-sm text-[#52606D] leading-relaxed">
              This frontend demo uses browser storage without a backend email server, so password
              reset emails are not connected. You can use the <strong>Quick Demo Access</strong>{' '}
              buttons or register a new tourist account anytime.
            </p>
            <button
              type="button"
              onClick={() => setForgotOpen(false)}
              className="btn-teal w-full py-2.5 text-xs"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
