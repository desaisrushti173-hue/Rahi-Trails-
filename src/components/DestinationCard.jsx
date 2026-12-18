import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Clock } from 'lucide-react';

export default function DestinationCard({ destination }) {
  return (
    <div data-cursor="explore" className="group h-full rounded-3xl bg-white border border-[#064B50]/10 shadow-card hover:shadow-elevated hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
      <div className="relative h-56 overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#064B50]/80 via-[#064B50]/15 to-transparent" />
        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/90 backdrop-blur-sm px-2.5 py-0.5 text-[11px] font-semibold text-[#064B50] mb-1.5">
              <MapPin className="h-3 w-3 text-[#F28C28]" />
              {destination.distance}
            </span>
            <h3 className="font-heading text-xl font-bold text-white drop-shadow-sm">
              {destination.name}
            </h3>
          </div>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0D8585] mb-1.5">
            {destination.tagline}
          </p>
          <p className="text-sm text-[#183438]/80 leading-relaxed">
            {destination.shortDescription}
          </p>
        </div>

        <div className="mt-4 pt-4 border-t border-[#064B50]/10 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1 text-xs text-[#183438]/65">
            <Clock className="h-3.5 w-3.5 text-[#0D8585]" />
            <span className="truncate max-w-[140px]">{destination.bestTime}</span>
          </span>

          <Link
            to={`/explore?destination=${encodeURIComponent(destination.name)}`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#FFF9EF] border border-[#F28C28]/40 px-3.5 py-2 text-xs font-bold text-[#064B50] hover:bg-[#F28C28] hover:text-white hover:border-[#F28C28] transition"
          >
            <span>Explore Guides</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
