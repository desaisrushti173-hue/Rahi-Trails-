import React from 'react';
import logoImg from '../assets/rahitrails-logo.png';

/**
 * Renders the official RAHITrails logo preserving its original proportions,
 * typography, and transparent background without cropping or stretching.
 */
export default function BrandLogo({
  size = 'md',
  onDark = false,
  className = '',
}) {
  const sizeClasses = {
    sm: 'h-10 w-auto',
    md: 'h-12 sm:h-14 w-auto',
    lg: 'h-16 sm:h-20 w-auto',
    xl: 'h-20 sm:h-24 w-auto',
  };

  const imgEl = (
    <img
      src={logoImg}
      alt="RAHITrails — Every Rahi Needs a Local."
      className={`${sizeClasses[size] || sizeClasses.md} max-w-full object-contain select-none`}
    />
  );

  if (onDark) {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-2xl bg-[#FFF9EF] px-4 py-2.5 shadow-sm ${className}`}
      >
        {imgEl}
      </div>
    );
  }

  return <div className={`inline-flex items-center ${className}`}>{imgEl}</div>;
}
