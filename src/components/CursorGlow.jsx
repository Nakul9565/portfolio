import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function CursorGlow() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const springX = useSpring(mouseX, { stiffness: 60, damping: 26, mass: 0.8 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 26, mass: 0.8 });

  useEffect(() => {
    if (prefersReduced) {
      setEnabled(false);
      return undefined;
    }

    const pointerQuery = window.matchMedia('(pointer: fine)');
    if (!pointerQuery.matches) {
      setEnabled(false);
      return undefined;
    }

    setEnabled(true);

    const handleMove = (event) => {
      mouseX.set(event.clientX - 220);
      mouseY.set(event.clientY - 220);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [prefersReduced, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <motion.div
        style={{
          x: springX,
          y: springY,
          background:
            'radial-gradient(circle, var(--blob-color) 0%, transparent 70%)',
        }}
        className="h-[440px] w-[440px] rounded-full will-change-transform"
      />
    </div>
  );
}

