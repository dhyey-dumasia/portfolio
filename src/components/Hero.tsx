import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  Terminal,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';

const DEVELOPER_CODE_TEXT = `const developer = {
  name: "Dhyey Dumasia",
  university: "VIT Vellore",
  degree: "B.Tech CSE",
  cgpa: 9.52,
  graduation: 2028,
  interests: [
    "Software Engineering",
    "Full-Stack Development",
    "GPU Computing",
    "AI & Machine Learning"
  ],
  status: "Open for Internships"
};`;

export function Hero() {
  const { theme } = useTheme();
  const { showToast } = useToast();
  const [roleIndex, setRoleIndex] = useState(0);
  const [copiedCode, setCopiedCode] = useState(false);

  const roles = PORTFOLIO_DATA.hero.roles;

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [roles.length]);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(DEVELOPER_CODE_TEXT);
      setCopiedCode(true);
      showToast('Developer profile object copied to clipboard');
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      showToast('Unable to copy automatically');
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative mx-auto max-w-[1200px] px-4 pb-12 pt-14 sm:px-6 md:pb-16 md:pt-20"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7"
        >
          {/* Availability Pill */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{PORTFOLIO_DATA.personal.status}</span>
          </div>

          {/* Main Headline */}
          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
            Hi, I&apos;m{' '}
            <span className="accent-gradient-text">{PORTFOLIO_DATA.personal.displayName}</span>
          </h1>

          {/* Animated Role Subtitle */}
          <div className="mt-3 flex min-h-[2.25rem] items-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={roles[roleIndex]}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.18 }}
                className="font-display text-lg font-medium text-slate-300 sm:text-xl"
              >
                {roles[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Professional Intro */}
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400">
            {PORTFOLIO_DATA.hero.intro}
          </p>

          {/* Primary CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-[#0B0D12] transition-all hover:brightness-110"
              style={{
                backgroundColor: theme.accent,
                boxShadow: `0 0 24px rgba(${theme.accentRgb}, 0.42)`,
              }}
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111622] px-5 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--accent)]"
            >
              <Mail className="h-4 w-4" />
              <span>Contact Me</span>
            </button>

            <a
              href={PORTFOLIO_DATA.personal.resumeViewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111622] px-5 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--accent)]"
            >
              <FileText className="h-4 w-4" />
              <span>View Resume</span>
            </a>
          </div>

          {/* Social & Email Quick Links */}
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <a
              href={PORTFOLIO_DATA.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#111622]/75 px-3.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-[var(--accent)]/45 hover:text-white"
            >
              <Github className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>GitHub</span>
            </a>

            <a
              href={PORTFOLIO_DATA.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#111622]/75 px-3.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-[var(--accent)]/45 hover:text-white"
            >
              <Linkedin className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${PORTFOLIO_DATA.personal.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#111622]/75 px-3.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-[var(--accent)]/45 hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>{PORTFOLIO_DATA.personal.email}</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Interactive Code Editor Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div
            className="card-surface overflow-hidden rounded-2xl p-5 backdrop-blur-xl"
            style={{
              borderColor: `rgba(${theme.accentRgb}, 0.25)`,
              boxShadow: `0 20px 50px -15px rgba(0, 0, 0, 0.7), 0 0 32px -12px rgba(${theme.accentRgb}, 0.2)`,
            }}
          >
            {/* Card Header */}
            <div className="flex items-start justify-between gap-3 border-b border-white/8 pb-3.5">
              <div>
                <div className="font-display text-sm font-semibold text-white">
                  {PORTFOLIO_DATA.personal.displayName}
                </div>
                <div className="text-xs text-[var(--accent)]">
                  {PORTFOLIO_DATA.personal.universityShort} • {PORTFOLIO_DATA.personal.degreeShort}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                  AVAILABLE
                </span>
              </div>
            </div>

            {/* Code Editor Window */}
            <div className="mt-4 overflow-hidden rounded-xl border border-white/8 bg-[#090B10]">
              <div className="flex items-center justify-between border-b border-white/8 bg-[#0E121B] px-3.5 py-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 font-mono text-[11px] text-slate-400">
                    developer.ts
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  aria-label="Copy developer profile code"
                  className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--accent)]"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-relaxed text-slate-300 sm:text-[12.5px]">
                <code>
                  <span className="text-fuchsia-400">const</span>{' '}
                  <span className="text-sky-300">developer</span>{' '}
                  <span className="text-slate-400">=</span>{' '}
                  <span className="text-slate-400">{'{'}</span>
                  {'\n'}
                  {'  '}
                  <span className="text-slate-200">name</span>:{' '}
                  <span className="text-emerald-300">&quot;Dhyey Dumasia&quot;</span>,
                  {'\n'}
                  {'  '}
                  <span className="text-slate-200">university</span>:{' '}
                  <span className="text-emerald-300">&quot;VIT Vellore&quot;</span>,
                  {'\n'}
                  {'  '}
                  <span className="text-slate-200">degree</span>:{' '}
                  <span className="text-emerald-300">&quot;B.Tech CSE&quot;</span>,
                  {'\n'}
                  {'  '}
                  <span className="text-slate-200">cgpa</span>:{' '}
                  <span className="text-amber-300">9.52</span>,
                  {'\n'}
                  {'  '}
                  <span className="text-slate-200">graduation</span>:{' '}
                  <span className="text-amber-300">2028</span>,
                  {'\n'}
                  {'  '}
                  <span className="text-slate-200">interests</span>:{' '}
                  <span className="text-slate-400">[</span>
                  {'\n'}
                  {'    '}
                  <span className="text-emerald-300">&quot;Software Engineering&quot;</span>,
                  {'\n'}
                  {'    '}
                  <span className="text-emerald-300">&quot;Full-Stack Development&quot;</span>,
                  {'\n'}
                  {'    '}
                  <span className="text-emerald-300">&quot;GPU Computing&quot;</span>,
                  {'\n'}
                  {'    '}
                  <span className="text-emerald-300">&quot;AI &amp; Machine Learning&quot;</span>
                  {'\n'}
                  {'  '}
                  <span className="text-slate-400">]</span>,
                  {'\n'}
                  {'  '}
                  <span className="text-slate-200">status</span>:{' '}
                  <span className="text-emerald-300">&quot;Open for Internships&quot;</span>
                  {'\n'}
                  <span className="text-slate-400">{'};'}</span>
                </code>
              </pre>
            </div>

            {/* Tech Badges Below Editor */}
            <div className="mt-4">
              <div className="mb-2 flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                <Terminal className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>Core Stack &amp; Focus:</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {PORTFOLIO_DATA.hero.editorBadges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--accent)]"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
