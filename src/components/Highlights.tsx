import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolio';

function AnimatedCounter({
  value,
  decimals,
  suffix,
  inView,
}: {
  value: number;
  decimals: number;
  suffix: string;
  inView: boolean;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setDisplay(value);
      return;
    }

    const duration = 900;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  const formatted = decimals > 0 ? display.toFixed(decimals) : Math.round(display).toString();

  return (
    <span>
      {formatted}
      {suffix}
    </span>
  );
}

export function Highlights() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <section
      aria-label="Developer highlights"
      ref={ref}
      className="relative mx-auto max-w-[1200px] px-4 pb-10 sm:px-6"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PORTFOLIO_DATA.highlights.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.35, delay: idx * 0.06 }}
            className="card-surface flex h-full min-h-[144px] flex-col items-center justify-center rounded-2xl p-6 text-center backdrop-blur-sm"
          >
            <div className="font-display text-2xl font-bold tracking-tight text-[var(--accent)] sm:text-3xl">
              {'numericValue' in item && item.numericValue !== undefined ? (
                <AnimatedCounter
                  value={item.numericValue}
                  decimals={item.decimals ?? 0}
                  suffix={item.suffix ?? ''}
                  inView={inView}
                />
              ) : (
                <span>{item.textValue}</span>
              )}
            </div>
            <div className="mt-2 font-display text-sm font-semibold text-slate-100">
              {item.label}
            </div>
            <div className="mt-1 text-xs leading-relaxed text-slate-400">
              {item.sublabel}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
