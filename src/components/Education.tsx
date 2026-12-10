import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function Education() {
  return (
    <section id="education" className="relative mx-auto max-w-[1200px] px-4 py-12 sm:px-6 md:py-16">
      <SectionHeader
        badge="Academic Background"
        icon={GraduationCap}
        titlePrefix="Education & Academic"
        titleAccent="Journey"
        subtitle="Academic foundations, coursework, and milestones across undergraduate and school education."
      />

      <div className="relative mx-auto max-w-3xl pl-8 sm:pl-10">
        {/* Vertical Glowing Line */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="absolute bottom-2 left-3 top-2 w-[2px] origin-top sm:left-4"
          style={{
            background:
              'linear-gradient(180deg, var(--accent) 0%, var(--accent-secondary) 75%, rgba(255,255,255,0.08) 100%)',
            boxShadow: '0 0 12px rgba(var(--accent-rgb), 0.35)',
          }}
        />

        <div className="space-y-6">
          {PORTFOLIO_DATA.education.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Timeline Node */}
              <span
                aria-hidden="true"
                className="absolute -left-[25px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[#0B0D12] sm:-left-[29px]"
                style={{ boxShadow: '0 0 12px rgba(var(--accent-rgb), 0.65)' }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              </span>

              <div className="card-surface rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-[var(--accent)]">
                    {item.level}
                  </span>
                  {item.duration && (
                    <span className="rounded-full border border-white/10 bg-[#0B0D12] px-3 py-0.5 font-mono text-[11px] text-slate-300">
                      {item.duration}
                    </span>
                  )}
                </div>

                <h3 className="mt-2 font-display text-lg font-bold text-white sm:text-xl">
                  {item.institution}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-slate-300">{item.degree}</p>

                <div className="mt-2 inline-flex items-center gap-2 rounded-lg border border-[var(--accent)]/25 bg-[var(--accent)]/10 px-3 py-1 font-mono text-xs font-semibold text-[var(--accent)]">
                  <span>{item.scoreLabel}:</span>
                  <span>{item.scoreValue}</span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {item.details}
                </p>

                {item.coursework && (
                  <div className="mt-4">
                    <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Relevant Coursework
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {item.coursework.map((course) => (
                        <span
                          key={course}
                          className="rounded-md border border-[var(--accent)]/25 bg-[#0B0D12] px-2.5 py-1 font-mono text-xs text-slate-200"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
