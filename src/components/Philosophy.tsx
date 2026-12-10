import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function Philosophy() {
  return (
    <section
      id="philosophy"
      aria-label="Working principles"
      className="relative mx-auto max-w-[1200px] px-4 py-10 sm:px-6 md:py-14"
    >
      <SectionHeader
        badge="Working Principles"
        icon={Compass}
        titlePrefix="Engineering"
        titleAccent="Philosophy"
        subtitle="Core habits and principles guiding how I learn, collaborate, and deliver software."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PORTFOLIO_DATA.philosophy.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            className="card-surface rounded-2xl p-5"
          >
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                0{idx + 1}
              </span>
              <h3 className="font-display text-sm font-semibold text-white">
                {item.title}
              </h3>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
