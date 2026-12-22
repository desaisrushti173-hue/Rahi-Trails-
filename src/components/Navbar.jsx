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

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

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
    if (currentUser?.role === 'admin') return <Shield className="h-4 w-4 text-[#E98B36]" />;
    if (currentUser?.role === 'guide') return <UserCheck className="h-4 w-4 text-[#075B53]" />;
    return <User className="h-4 w-4 text-[#075B53]" />;
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors px-3 py-1.5 rounded-lg ${
      isActive
        ? 'text-[#075B53] bg-[#075B53]/8 font-semibold'
        : 'text-[#52606D] hover:text-[#075B53] hover:bg-[#FAF5EC]'
    }`;

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#075B53]/12 shadow-sm'
          : 'bg-white border-b border-[#075B53]/8'
      }`}
    >
      {/* Discreet Demo Role Switcher Strip */}
      <div className="bg-[#075B53] text-white/90 text-[11px] sm:text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-white/85">
            <Compass className="h-3.5 w-3.5 text-[#F0C571] shrink-0" />
            <span className="hidden sm:inline">Ratnagiri Demo Mode —</span>
            <span>Switch Role:</span>
          </span>
          <div className="flex items-center gap-1.5">
            {[
              { id: 'tourist', label: 'Tourist', path: '/dashboard/tourist' },
              { id: 'guide', label: 'Local Guide', path: '/dashboard/guide' },
              { id: 'admin', label: 'Admin', path: '/dashboard/admin' },
            ].map((role) => {
              const active = currentUser?.role === role.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => {
                    loginWithRoleDemo(role.id);
                    navigate(role.path);
                  }}
                  className={`relative px-2.5 py-0.5 rounded-full font-medium transition ${
                    active
                      ? 'text-white'
                      : 'bg-white/10 hover:bg-white/20 text-white/90'
                  }`}
                >
                  {active && (
                    <ActivePill
                      layoutId="demo-role-switcher"
                      className="rounded-full bg-[#E98B36]"
                    />
                  )}
                  <span className="relative z-10">{role.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[74px]">
          <Link
            to="/"
            className="flex items-center shrink-0 focus:outline-none"
            aria-label="RAHITrails Home"
          >
            <BrandLogo size="md" />
          </Link>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-1.5" aria-label="Primary navigation">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/explore" className={navLinkClass}>
              Explore Guides
            </NavLink>
            <Link
              to="/#how-it-works"
              onClick={handleHowItWorksClick}
              className="text-sm font-medium text-[#52606D] hover:text-[#075B53] hover:bg-[#FAF5EC] px-3 py-1.5 rounded-lg transition-colors"
            >
              How It Works
            </Link>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2.5">
            {currentUser ? (
              <>
                <Link
                  to={getDashboardPath()}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#075B53]/18 bg-[#FAF5EC] px-3.5 py-2 text-sm font-semibold text-[#075B53] hover:border-[#075B53]/40 hover:bg-[#F5EBDD] transition"
                >
                  {getRoleIcon()}
                  <span className="max-w-[130px] truncate">{currentUser.name}</span>
                  <LayoutDashboard className="h-4 w-4 text-[#075B53]/75" />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium text-[#52606D] hover:text-red-600 hover:bg-red-50 transition"
                  aria-label="Logout"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-3.5 py-2 text-sm font-semibold text-[#075B53] hover:text-[#054640] transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-semibold rounded-xl border border-[#075B53]/20 text-[#075B53] bg-white hover:bg-[#FAF5EC] transition"
                >
                  Sign Up
                </Link>
              </>
            )}

            <Link
              to="/become-guide"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#E98B36] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#D27624] transition"
            >
              Become a Guide
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center rounded-xl p-2.5 text-[#075B53] hover:bg-[#FAF5EC] transition"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#075B53]/10 bg-white px-4 py-4 space-y-1.5 shadow-elevated">
          {[
            { to: '/', label: 'Home', end: true },
            { to: '/explore', label: 'Explore Guides' },
            { to: '/about', label: 'About Us' },
            { to: '/contact', label: 'Contact' },
          ].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-[#075B53]/8 text-[#075B53]'
                    : 'text-[#1F2933] hover:bg-[#FAF5EC]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/#how-it-works"
            onClick={handleHowItWorksClick}
            className="block rounded-xl px-4 py-3 text-sm font-semibold text-[#1F2933] hover:bg-[#FAF5EC]"
          >
            How It Works
          </Link>

          <div className="pt-3 mt-2 border-t border-[#075B53]/10 flex flex-col gap-2.5">
            {currentUser ? (
              <>
                <Link
                  to={getDashboardPath()}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#075B53]/20 bg-[#FAF5EC] px-4 py-3 text-sm font-semibold text-[#075B53]"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  <span>Dashboard ({currentUser.role})</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                    navigate('/');
                  }}
                  className="flex items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="text-center rounded-xl border border-[#075B53]/20 bg-white px-4 py-3 text-sm font-semibold text-[#075B53]"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="text-center rounded-xl bg-[#075B53] px-4 py-3 text-sm font-semibold text-white"
                >
                  Sign Up
                </Link>
              </div>
            )}

            <Link
              to="/become-guide"
              onClick={() => setMobileOpen(false)}
              className="text-center rounded-xl bg-[#E98B36] px-4 py-3 text-sm font-semibold text-white shadow-sm"
            >
              Become a Guide
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
