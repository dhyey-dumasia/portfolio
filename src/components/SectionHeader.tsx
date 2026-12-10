import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface SectionHeaderProps {
  badge: string;
  icon: LucideIcon;
  titlePrefix: string;
  titleAccent: string;
  subtitle: string;
}

export function SectionHeader({
  badge,
  icon: Icon,
  titlePrefix,
  titleAccent,
  subtitle,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45 }}
      className="mx-auto mb-9 max-w-2xl text-center"
    >
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--accent)]">
        <Icon className="h-3.5 w-3.5" />
        <span>{badge}</span>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {titlePrefix}{' '}
        <span className="accent-gradient-text">{titleAccent}</span>
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
        {subtitle}
      </p>
    </motion.div>
  );
}
