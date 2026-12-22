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
    <footer className="bg-[#075B53] text-white/90 pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo size="md" onDark />
            </Link>
            <p className="text-sm text-white/75 leading-relaxed">
              <strong className="text-[#F0C571]">Rahi</strong> means a traveller. Explore Ratnagiri
              through local eyes — connecting travellers with hometown guides for heritage walks,
              coastal trails, and authentic Konkani storytelling.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {[
                { label: 'Instagram', Icon: Instagram },
                { label: 'Facebook', Icon: Facebook },
                { label: 'X / Twitter', Icon: Twitter },
                { label: 'YouTube', Icon: Youtube },
              ].map(({ label, Icon }) => (
                <a
                  key={label}
                  href={`#${label.toLowerCase()}`}
                  onClick={(e) => e.preventDefault()}
                  aria-label={`RAHITrails ${label}`}
                  className="p-2 rounded-lg bg-white/10 hover:bg-[#E98B36] text-white transition"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Destinations */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#F0C571] mb-4">
              Destinations
            </h3>
            <ul className="space-y-2.5 text-sm">
              {RATNAGIRI_DESTINATIONS.map((dest) => (
                <li key={dest.id}>
                  <Link
                    to={`/explore?destination=${encodeURIComponent(dest.name)}`}
                    className="inline-flex items-center gap-2 text-white/80 hover:text-white transition"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#E98B36] shrink-0" />
                    <span>{dest.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#F0C571] mb-4">
              Platform
            </h3>
            <ul className="space-y-2.5 text-sm">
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
                <Link to="/about" className="text-white/80 hover:text-white transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/80 hover:text-white transition">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-white/80 hover:text-white transition">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-white/80 hover:text-white transition">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Hub */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#F0C571] mb-4">
              Ratnagiri Hub
            </h3>
            <div className="space-y-3 text-sm text-white/80">
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#E98B36] shrink-0 mt-0.5" />
                <span>Maruti Mandir Circle, Ratnagiri, Maharashtra 415612</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#E98B36] shrink-0" />
                <span>hello@rahitrails.in</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#E98B36] shrink-0" />
                <span>+91 2352 224 890 (Demo)</span>
              </p>
              <div className="pt-2">
                <Link
                  to="/become-guide"
                  className="inline-flex items-center rounded-xl bg-[#E98B36] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#D27624] transition"
                >
                  Apply as a Local Guide
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/65">
          <p>© {new Date().getFullYear()} RAHITrails • Explore Ratnagiri Through Local Eyes.</p>
          <p>Hyperlocal tourist guide booking platform — demo preview using browser storage.</p>
        </div>
      </div>
    </footer>
  );
}
