import React, { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  Compass,
  LayoutDashboard,
  LogOut,
  UserCheck,
  Shield,
  User,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useApp } from '../context/AppContext';
import { ActivePill } from './MotionPrimitives';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { currentUser, logout, loginWithRoleDemo } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 8);
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  const handleHowItWorksClick = (e) => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      e.preventDefault();
      const el = document.getElementById('how-it-works');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getDashboardPath = () => {
    if (!currentUser) return '/login';
    if (currentUser.role === 'admin') return '/dashboard/admin';
    if (currentUser.role === 'guide') return '/dashboard/guide';
    return '/dashboard/tourist';
  };

  const getRoleIcon = () => {
    if (currentUser?.role === 'admin') return <Shield className="h-4 w-4 text-[#F28C28]" />;
    if (currentUser?.role === 'guide') return <UserCheck className="h-4 w-4 text-[#0D8585]" />;
    return <User className="h-4 w-4 text-[#064B50]" />;
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-semibold transition-colors px-2 py-1 rounded-lg ${
      isActive
        ? 'text-[#064B50] bg-[#064B50]/10'
        : 'text-[#183438]/80 hover:text-[#064B50] hover:bg-[#064B50]/5'
    }`;

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
        isScrolled
          ? 'bg-cream/80 backdrop-blur-md border-deep-teal/10 shadow-sm'
          : 'border-[#064B50]/10 bg-[#FFF9EF]/95 backdrop-blur-md'
      }`}
    >
      {/* Subtle Demo Role Switcher Strip for effortless evaluation */}
      <div className="bg-[#064B50] text-white/90 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-white/85">
            <Compass className="h-3.5 w-3.5 text-[#F4C76B]" />
            <span>Ratnagiri Hyperlocal Preview • Switch Role Demo:</span>
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                loginWithRoleDemo('tourist');
                navigate('/dashboard/tourist');
              }}
              className={`relative px-2.5 py-0.5 rounded-full font-medium transition ${
                currentUser?.role === 'tourist'
                  ? 'text-white'
                  : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              {currentUser?.role === 'tourist' && (
                <ActivePill layoutId="demo-role-switcher" className="rounded-full bg-[#F28C28]" />
              )}
              <span className="relative z-10">Tourist View</span>
            </button>
            <button
              type="button"
              onClick={() => {
                loginWithRoleDemo('guide');
                navigate('/dashboard/guide');
              }}
              className={`relative px-2.5 py-0.5 rounded-full font-medium transition ${
                currentUser?.role === 'guide'
                  ? 'text-white'
                  : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              {currentUser?.role === 'guide' && (
                <ActivePill layoutId="demo-role-switcher" className="rounded-full bg-[#F28C28]" />
              )}
              <span className="relative z-10">Local Guide View</span>
            </button>
            <button
              type="button"
              onClick={() => {
                loginWithRoleDemo('admin');
                navigate('/dashboard/admin');
              }}
              className={`relative px-2.5 py-0.5 rounded-full font-medium transition ${
                currentUser?.role === 'admin'
                  ? 'text-white'
                  : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              {currentUser?.role === 'admin' && (
                <ActivePill layoutId="demo-role-switcher" className="rounded-full bg-[#F28C28]" />
              )}
              <span className="relative z-10">Admin View</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center shrink-0 focus:outline-none"
            aria-label="RAHITrails Home"
          >
            <BrandLogo size="md" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/explore" className={navLinkClass}>
              Explore Guides
            </NavLink>
            <Link
              to="/#how-it-works"
              onClick={handleHowItWorksClick}
              className="text-sm font-semibold text-[#183438]/80 hover:text-[#064B50] hover:bg-[#064B50]/5 px-2 py-1 rounded-lg transition-colors"
            >
              How It Works
            </Link>
            <NavLink to="/about" className={navLinkClass}>
              About Us
            </NavLink>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {currentUser ? (
              <>
                <Link
                  to={getDashboardPath()}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#064B50]/20 bg-white px-3.5 py-2 text-sm font-semibold text-[#064B50] shadow-sm hover:border-[#0D8585] hover:bg-[#0D8585]/5 transition"
                >
                  {getRoleIcon()}
                  <span className="max-w-[130px] truncate">{currentUser.name}</span>
                  <LayoutDashboard className="h-4 w-4 text-[#0D8585]" />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold text-[#183438]/75 hover:text-red-600 hover:bg-red-50 transition"
                  title="Logout"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-3.5 py-2 text-sm font-semibold text-[#064B50] hover:text-[#0D8585] transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-semibold rounded-xl border border-[#064B50]/25 text-[#064B50] bg-white hover:bg-[#064B50]/5 transition"
                >
                  Sign Up
                </Link>
              </>
            )}

            <Link
              to="/become-guide"
              className="cta-shimmer hover:after:animate-shimmer inline-flex items-center gap-1.5 rounded-xl bg-[#F28C28] px-4 py-2.5 text-sm font-semibold text-white shadow-glow hover:bg-[#df7b18] active:scale-[0.99] transition"
            >
              Become a Guide
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center rounded-xl p-2 text-[#064B50] hover:bg-[#064B50]/10 transition"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#064B50]/10 bg-[#FFF9EF] px-4 py-4 space-y-2 shadow-lg">
          <NavLink
            to="/"
            end
            onClick={() => setMobileOpen(false)}
            className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-[#064B50] hover:bg-[#064B50]/5"
          >
            Home
          </NavLink>
          <NavLink
            to="/explore"
            onClick={() => setMobileOpen(false)}
            className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-[#064B50] hover:bg-[#064B50]/5"
          >
            Explore Guides
          </NavLink>
          <Link
            to="/#how-it-works"
            onClick={handleHowItWorksClick}
            className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-[#064B50] hover:bg-[#064B50]/5"
          >
            How It Works
          </Link>
          <NavLink
            to="/about"
            onClick={() => setMobileOpen(false)}
            className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-[#064B50] hover:bg-[#064B50]/5"
          >
            About Us
          </NavLink>

          <div className="pt-3 border-t border-[#064B50]/10 flex flex-col gap-2">
            {currentUser ? (
              <>
                <Link
                  to={getDashboardPath()}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#064B50]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#064B50]"
                >
                  <LayoutDashboard className="h-4 w-4 text-[#0D8585]" />
                  <span>Go to Dashboard ({currentUser.role})</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                    navigate('/');
                  }}
                  className="flex items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="text-center rounded-xl border border-[#064B50]/25 bg-white px-4 py-2.5 text-sm font-semibold text-[#064B50]"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="text-center rounded-xl bg-[#064B50] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  Sign Up
                </Link>
              </div>
            )}

            <Link
              to="/become-guide"
              onClick={() => setMobileOpen(false)}
              className="cta-shimmer hover:after:animate-shimmer text-center rounded-xl bg-[#F28C28] px-4 py-3 text-sm font-semibold text-white shadow-glow"
            >
              Become a Guide
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
