import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Clock } from 'lucide-react';

export default function DestinationCard({ destination }) {
  return (
    <article className="group h-full rounded-2xl bg-white border border-[#075B53]/10 shadow-card hover:shadow-elevated hover:-translate-y-0.5 transition-all duration-300 overflow-hidden flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F5EBDD]">
        <img
          src={destination.image}
          alt={destination.name}
          className="h-full w-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1F2933]/75 via-[#1F2933]/10 to-transparent" />
        <div className="absolute bottom-3.5 left-4 right-4">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-[#075B53] mb-1.5 shadow-sm">
            <MapPin className="h-3 w-3 text-[#E98B36]" />
            {destination.distance}
          </span>
          <h3 className="font-heading text-xl font-bold text-white drop-shadow-sm">
            {destination.name}
          </h3>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#075B53] mb-1.5">
            {destination.tagline}
          </p>
          <p className="text-sm text-[#52606D] leading-relaxed">
            {destination.shortDescription}
          </p>
        </div>

        <div className="pt-4 border-t border-[#075B53]/10 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs text-[#52606D] min-w-0">
            <Clock className="h-3.5 w-3.5 text-[#075B53] shrink-0" />
            <span className="truncate">{destination.bestTime}</span>
          </span>

          <Link
            to={`/explore?destination=${encodeURIComponent(destination.name)}`}
            className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-[#FAF5EC] border border-[#075B53]/15 px-3.5 py-2 text-xs font-semibold text-[#075B53] hover:bg-[#075B53] hover:text-white hover:border-[#075B53] transition"
          >
            <span>Explore Guides</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
