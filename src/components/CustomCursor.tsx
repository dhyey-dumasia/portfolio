import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { damping: 28, stiffness: 360, mass: 0.4 });
  const springY = useSpring(cursorY, { damping: 28, stiffness: 360, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const onMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button, input, textarea, [role="button"]')) {
        setIsInteractive(true);
      } else {
        setIsInteractive(false);
      }
    };

    const onMouseLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [cursorX, cursorY]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height,border-color] duration-150"
      style={{
        x: springX,
        y: springY,
        width: isInteractive ? 36 : 22,
        height: isInteractive ? 36 : 22,
        border: '1.5px solid rgba(var(--accent-rgb), 0.75)',
        backgroundColor: isInteractive
          ? 'rgba(var(--accent-rgb), 0.12)'
          : 'rgba(var(--accent-rgb), 0.05)',
        boxShadow: '0 0 18px rgba(var(--accent-rgb), 0.35)',
      }}
    />
  );
}
