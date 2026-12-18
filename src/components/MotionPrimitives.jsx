import React from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

export function ActivePill({ layoutId, className = '' }) {
  return (
    <motion.span
      aria-hidden="true"
      layoutId={layoutId}
      transition={{ type: 'spring', stiffness: 360, damping: 34 }}
      className={`pointer-events-none absolute inset-0 ${className}`}
    />
  );
}

export function ScrollTrail() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: 0.25 });

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px]"
      style={{
        scaleX,
        transformOrigin: '0% 50%',
        background: 'linear-gradient(90deg, #F28C28 0%, #0D8585 100%)',
        willChange: 'transform',
      }}
    />
  );
}

export function Reveal({ children, className = '', delay = 0, ...props }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGrid({ children, className = '', ...props }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: shouldReduceMotion ? 0 : 0.09,
          },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '', ...props }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: shouldReduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function AmbientGlow({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <span className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#F4C76B]/20 blur-3xl animate-pulse-soft" />
      <span className="absolute -bottom-28 -left-16 h-80 w-80 rounded-full bg-[#0D8585]/10 blur-3xl animate-float" />
    </div>
  );
}
