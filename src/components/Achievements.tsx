import { motion } from 'framer-motion';
import { Award, CheckCircle2, ExternalLink, ShieldCheck } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function Achievements() {
  return (
    <section id="achievements" className="relative mx-auto max-w-[1200px] px-4 py-12 sm:px-6 md:py-16">
      <SectionHeader
        badge="Recognition"
        icon={Award}
        titlePrefix="Milestones &"
        titleAccent="Recognition"
        subtitle="Verified professional training, proctored certification, and academic distinctions."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Certification Card */}
        <div className="lg:col-span-6">
          {PORTFOLIO_DATA.certifications.map((cert) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              className="card-surface flex h-full flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-3 py-1 font-mono text-[11px] font-medium text-[var(--accent)]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>{cert.badge}</span>
                  </div>
                  <span className="font-mono text-xs text-slate-400">{cert.issuer}</span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-white">
                  {cert.title}
                </h3>

                <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                  {cert.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {cert.certificateUrl && (
                <div className="mt-6 border-t border-white/8 pt-4">
                  <a
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-4 py-2 text-xs font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent)]/20"
                  >
                    <span>View Certificate</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Academic Achievements */}
        <div className="flex flex-col gap-4 lg:col-span-6">
          {PORTFOLIO_DATA.achievements.map((ach, idx) => (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="card-surface flex items-start gap-4 rounded-2xl p-5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent)]/30 bg-[var(--accent)]/10 text-[var(--accent)]">
                <Award className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-white">
                    {ach.title}
                  </h3>
                  <span className="rounded-full border border-white/10 bg-[#0B0D12] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-300">
                    {ach.badge}
                  </span>
                </div>
                <p className="mt-0.5 font-mono text-xs text-[var(--accent)]">
                  {ach.subtitle}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  {ach.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
