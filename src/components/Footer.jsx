import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  Mail,
  Phone,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import { RATNAGIRI_DESTINATIONS } from '../data/destinations';

export default function Footer() {
  return (
    <footer className="bg-[#064B50] text-white/90 pt-14 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo size="md" onDark />
            </Link>
            <p className="text-sm text-white/80 leading-relaxed">
              <strong className="text-[#F4C76B]">Rahi</strong> means a traveller. RAHITrails connects
              curious travellers with verified Ratnagiri locals for authentic heritage walks,
              hidden coastal trails, and Konkani cultural insights.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                aria-label="RAHITrails Instagram"
                className="p-2 rounded-full bg-white/10 hover:bg-[#F28C28] text-white transition"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#facebook"
                onClick={(e) => e.preventDefault()}
                aria-label="RAHITrails Facebook"
                className="p-2 rounded-full bg-white/10 hover:bg-[#F28C28] text-white transition"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#twitter"
                onClick={(e) => e.preventDefault()}
                aria-label="RAHITrails X Twitter"
                className="p-2 rounded-full bg-white/10 hover:bg-[#F28C28] text-white transition"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="#youtube"
                onClick={(e) => e.preventDefault()}
                aria-label="RAHITrails YouTube"
                className="p-2 rounded-full bg-white/10 hover:bg-[#F28C28] text-white transition"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Explore Destinations */}
          <div>
            <h3 className="font-heading text-base font-bold text-[#F4C76B] mb-4">
              Explore Destinations
            </h3>
            <ul className="space-y-2.5 text-sm">
              {RATNAGIRI_DESTINATIONS.map((dest) => (
                <li key={dest.id}>
                  <Link
                    to={`/explore?destination=${encodeURIComponent(dest.name)}`}
                    className="inline-flex items-center gap-1.5 text-white/80 hover:text-[#F4C76B] transition"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#F28C28]" />
                    <span>{dest.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="font-heading text-base font-bold text-[#F4C76B] mb-4">
              Platform
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="text-white/80 hover:text-white transition">
                  About RAHITrails
                </Link>
              </li>
              <li>
                <Link to="/explore" className="text-white/80 hover:text-white transition">
                  Explore Local Guides
                </Link>
              </li>
              <li>
                <Link to="/become-guide" className="text-white/80 hover:text-white transition">
                  Become a Guide
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/80 hover:text-white transition">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-white/80 hover:text-white transition">
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-white/80 hover:text-white transition">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Ratnagiri Hub */}
          <div>
            <h3 className="font-heading text-base font-bold text-[#F4C76B] mb-4">
              Ratnagiri Local Hub
            </h3>
            <div className="space-y-3 text-sm text-white/80">
              <p className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-[#F28C28] shrink-0 mt-0.5" />
                <span>Maruti Mandir Circle, Ratnagiri, Maharashtra 415612</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#F28C28] shrink-0" />
                <span>hello@rahitrails.in</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#F28C28] shrink-0" />
                <span>+91 2352 224 890 (Demo Support)</span>
              </p>
              <div className="pt-2">
                <Link
                  to="/become-guide"
                  className="cta-shimmer hover:after:animate-shimmer inline-block rounded-xl bg-[#F28C28] px-4 py-2 text-xs font-semibold text-white shadow-glow hover:bg-[#df7b18] transition"
                >
                  Apply as a Ratnagiri Guide
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/65">
          <p>© {new Date().getFullYear()} RAHITrails • Hyperlocal Tourist Guide Booking Platform, Ratnagiri.</p>
          <p>Focused exclusively on verified local guide experiences — no third-party bookings.</p>
        </div>
      </div>
    </footer>
  );
}
