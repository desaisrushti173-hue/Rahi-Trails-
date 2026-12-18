import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { Compass } from 'lucide-react';

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], [data-cursor="explore"]';

export default function TravelCursor() {
  const shouldReduceMotion = useReducedMotion();
  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);
  const x = useSpring(pointerX, { stiffness: 420, damping: 36, mass: 0.35 });
  const y = useSpring(pointerY, { stiffness: 420, damping: 36, mass: 0.35 });
  const [isEnabled, setIsEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine) and (min-width: 768px)');
    const updateEnabled = () => {
      const enabled = mediaQuery.matches && !shouldReduceMotion;
      setIsEnabled(enabled);
      if (!enabled) {
        setIsVisible(false);
        setIsInteractive(false);
      }
    };

    updateEnabled();
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', updateEnabled);
    } else {
      mediaQuery.addListener(updateEnabled);
    }
    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', updateEnabled);
      } else {
        mediaQuery.removeListener(updateEnabled);
      }
    };
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (!isEnabled) return undefined;

    const handlePointerMove = (event) => {
      pointerX.set(event.clientX - 14);
      pointerY.set(event.clientY - 14);
      setIsVisible(true);
    };
    const handlePointerOver = (event) => {
      setIsInteractive(
        event.target instanceof Element && Boolean(event.target.closest(INTERACTIVE_SELECTOR))
      );
    };
    const handlePointerOut = (event) => {
      const nextTarget = event.relatedTarget;
      setIsInteractive(
        nextTarget instanceof Element && Boolean(nextTarget.closest(INTERACTIVE_SELECTOR))
      );
    };

    document.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerover', handlePointerOver, { passive: true });
    document.addEventListener('pointerout', handlePointerOut, { passive: true });
    return () => {
      document.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerover', handlePointerOver);
      document.removeEventListener('pointerout', handlePointerOut);
    };
  }, [isEnabled, pointerX, pointerY]);

  if (!isEnabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[80] flex h-7 w-7 items-center justify-center rounded-full border bg-[#FFF9EF]/80 shadow-sm backdrop-blur-sm"
      style={{
        x,
        y,
        borderColor: isInteractive ? '#F28C28' : '#0D8585',
        color: isInteractive ? '#F28C28' : '#0D8585',
        willChange: 'transform',
      }}
      initial={{ opacity: 0 }}
      animate={{
        opacity: isVisible ? 0.9 : 0,
        scale: isInteractive ? 1.28 : 1,
        rotate: isInteractive ? 16 : 0,
      }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
    >
      <Compass className="h-4 w-4" strokeWidth={1.8} />
    </motion.div>
  );
}
