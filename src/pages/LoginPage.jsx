import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight, User, UserCheck, Shield } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import { useApp } from '../context/AppContext';
import { isValidEmail } from '../utils/validators';
import { ActivePill } from '../components/MotionPrimitives';

export default function LoginPage() {
  const { loginUser, loginWithRoleDemo } = useApp();
  const navigate = useNavigate();

  const [role, setRole] = useState('tourist');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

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
    <div className="min-h-[calc(100vh-140px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full rounded-3xl bg-white border border-[#064B50]/10 p-7 sm:p-9 shadow-elevated space-y-6">
        <div className="text-center space-y-2">
          <Link to="/" className="inline-block">
            <BrandLogo size="lg" />
          </Link>
          <h1 className="font-heading text-2xl font-extrabold text-[#064B50] pt-2">
            Welcome Back, Rahi
          </h1>
          <p className="text-sm text-[#183438]/70">
            Sign in to manage your Ratnagiri guide bookings or local host schedule.
          </p>
        </div>

        {/* Role Selector */}
        <div className="grid grid-cols-3 gap-2 rounded-2xl bg-[#FFF9EF] p-1.5 border border-[#064B50]/10">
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
                className={`relative flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition ${
                  active
                    ? 'text-white shadow-sm'
                    : 'text-[#064B50]/75 hover:bg-white'
                }`}
              >
                {active && <ActivePill layoutId="login-role-pill" className="rounded-xl bg-[#064B50]" />}
                <Icon className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        {error && (
          <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#064B50] mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="h-4 w-4 text-[#0D8585] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] pl-10 pr-3.5 py-3 text-sm focus:border-[#0D8585] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#064B50] mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="h-4 w-4 text-[#0D8585] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] pl-10 pr-3.5 py-3 text-sm focus:border-[#0D8585] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="cta-shimmer hover:after:animate-shimmer w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#F28C28] px-5 py-3.5 text-sm font-bold text-white shadow-glow hover:bg-[#df7b18] transition"
          >
            <span>Sign In as {role === 'guide' ? 'Local Guide' : role === 'admin' ? 'Admin' : 'Tourist'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        {/* Quick 1-click demo access */}
        <div className="pt-4 border-t border-[#064B50]/10 space-y-2.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-center text-[#183438]/60">
            Quick Demo Access
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleDemoClick('tourist', '/dashboard/tourist')}
              className="rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] py-2 text-xs font-semibold text-[#064B50] hover:bg-[#064B50] hover:text-white transition"
            >
              Demo Tourist
            </button>
            <button
              type="button"
              onClick={() => handleDemoClick('guide', '/dashboard/guide')}
              className="rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] py-2 text-xs font-semibold text-[#064B50] hover:bg-[#064B50] hover:text-white transition"
            >
              Demo Guide
            </button>
            <button
              type="button"
              onClick={() => handleDemoClick('admin', '/dashboard/admin')}
              className="rounded-xl border border-[#064B50]/20 bg-[#FFF9EF] py-2 text-xs font-semibold text-[#064B50] hover:bg-[#064B50] hover:text-white transition"
            >
              Demo Admin
            </button>
          </div>
        </div>

        <div className="text-center text-xs text-[#183438]/75 space-y-1.5">
          <p>
            New traveller to Ratnagiri?{' '}
            <Link to="/register" className="font-bold text-[#0D8585] hover:underline">
              Create Tourist Account
            </Link>
          </p>
          <p>
            Want to guide travellers?{' '}
            <Link to="/become-guide" className="font-bold text-[#F28C28] hover:underline">
              Register as a Local Guide
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
