import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { useToast } from '../context/ToastContext';
import { useTheme } from '../context/ThemeContext';
import { SectionHeader } from './SectionHeader';

export function Contact() {
  const { showToast } = useToast();
  const { theme } = useTheme();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
      setCopiedEmail(true);
      showToast('Email address copied to clipboard');
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      showToast('Unable to copy email automatically');
    }
  };

  return (
    <section id="contact" className="relative mx-auto max-w-[1200px] px-4 py-12 sm:px-6 md:py-16">
      <SectionHeader
        badge="Get in Touch"
        icon={Mail}
        titlePrefix="Let's Build Something"
        titleAccent="Together"
        subtitle="I'm open to software engineering internships, technical collaborations and opportunities to learn and contribute. Feel free to reach out."
      />

      <div className="mx-auto max-w-3xl space-y-4">
        {/* Email Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="card-surface flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--accent)]/30 bg-[var(--accent)]/10 text-[var(--accent)]">
              <Mail className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Email Address
              </div>
              <div className="truncate font-display text-sm font-semibold text-white sm:text-base">
                {PORTFOLIO_DATA.personal.email}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#0B0D12] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-[var(--accent)]/45 hover:text-[var(--accent)]"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <a
              href={`mailto:${PORTFOLIO_DATA.personal.email}`}
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-[#0B0D12] transition-all hover:brightness-110"
              style={{
                backgroundColor: theme.accent,
                boxShadow: `0 0 18px rgba(${theme.accentRgb}, 0.35)`,
              }}
            >
              <Send className="h-3.5 w-3.5" />
              <span>Send Email</span>
            </a>
          </div>
        </motion.div>

        {/* GitHub & LinkedIn Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.05 }}
            className="card-surface flex flex-col justify-between gap-4 rounded-2xl p-5"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent)]/30 bg-[var(--accent)]/10 text-[var(--accent)]">
                <Github className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  GitHub
                </div>
                <div className="break-all text-sm font-semibold text-white">
                  DHYEYDUMASIA24022006
                </div>
              </div>
            </div>
            <a
              href={PORTFOLIO_DATA.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-white/15 bg-[#0B0D12] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-[var(--accent)]/45 hover:text-[var(--accent)]"
            >
              <span>View GitHub</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.1 }}
            className="card-surface flex flex-col justify-between gap-4 rounded-2xl p-5"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent)]/30 bg-[var(--accent)]/10 text-[var(--accent)]">
                <Linkedin className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  LinkedIn
                </div>
                <div className="text-sm font-semibold text-white">
                  Dhyey Dumasia
                </div>
              </div>
            </div>
            <a
              href={PORTFOLIO_DATA.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-white/15 bg-[#0B0D12] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-[var(--accent)]/45 hover:text-[var(--accent)]"
            >
              <span>Connect on LinkedIn</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </motion.div>
        </div>

        {/* Location & Availability */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.12 }}
            className="card-surface flex items-center gap-4 rounded-2xl p-5"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/10 text-indigo-300">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Location
              </div>
              <div className="text-sm font-semibold text-white">
                {PORTFOLIO_DATA.personal.location}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.15 }}
            className="card-surface flex items-center gap-4 rounded-2xl p-5"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Internship Availability
              </div>
              <div className="text-sm font-semibold text-emerald-300">
                {PORTFOLIO_DATA.personal.statusFull} ({PORTFOLIO_DATA.personal.internshipAvailability})
              </div>
            </div>
          </motion.div>
        </div>

        {/* Download Resume Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: 0.18 }}
          className="card-surface flex flex-col items-start justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center"
        >
          <div>
            <div className="font-display text-sm font-semibold text-white">
              Looking for a copy of my resume?
            </div>
            <div className="text-xs text-slate-400">
              Download the latest PDF version directly ({PORTFOLIO_DATA.personal.resumeFilename}).
            </div>
          </div>
          <a
            href={PORTFOLIO_DATA.personal.resumePath}
            download={PORTFOLIO_DATA.personal.resumeFilename}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent)]/12 px-4 py-2 text-xs font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent)]/20"
          >
            <Download className="h-4 w-4" />
            <span>Download Resume</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
