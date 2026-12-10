import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Code2,
  CornerDownLeft,
  ExternalLink,
  FileText,
  FolderGit2,
  GraduationCap,
  Hash,
  Mail,
  Search,
  X,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  keywords: string;
  icon: typeof Hash;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const scrollTo = (id: string) => {
    onClose();
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const items: CommandItem[] = useMemo(() => {
    const list: CommandItem[] = [];

    // Sections
    for (const nav of PORTFOLIO_DATA.navLinks) {
      list.push({
        id: `section-${nav.id}`,
        title: nav.label,
        subtitle: `Jump to ${nav.label} section`,
        category: 'Sections',
        keywords: `${nav.label} section navigate`,
        icon: Hash,
        action: () => scrollTo(nav.id),
      });
    }

    // Projects
    for (const proj of PORTFOLIO_DATA.projects) {
      list.push({
        id: `project-${proj.id}`,
        title: proj.title,
        subtitle: `${proj.category} • ${proj.technologies.join(', ')}`,
        category: 'Projects',
        keywords: `${proj.title} ${proj.category} ${proj.technologies.join(' ')}`,
        icon: FolderGit2,
        action: () => scrollTo('projects'),
      });
    }

    // Skills
    for (const cat of PORTFOLIO_DATA.skills) {
      for (const skill of cat.skills) {
        list.push({
          id: `skill-${cat.id}-${skill}`,
          title: skill,
          subtitle: cat.title,
          category: 'Skills',
          keywords: `${skill} ${cat.title} technical skill`,
          icon: Code2,
          action: () => scrollTo('skills'),
        });
      }
    }

    // Education
    for (const edu of PORTFOLIO_DATA.education) {
      list.push({
        id: `edu-${edu.id}`,
        title: edu.institution,
        subtitle: `${edu.degree} (${edu.scoreLabel}: ${edu.scoreValue})`,
        category: 'Education',
        keywords: `${edu.institution} ${edu.degree} ${edu.scoreValue}`,
        icon: GraduationCap,
        action: () => scrollTo('education'),
      });
    }

    // Certifications
    for (const cert of PORTFOLIO_DATA.certifications) {
      list.push({
        id: `cert-${cert.id}`,
        title: cert.title,
        subtitle: `${cert.issuer} • ${cert.badge}`,
        category: 'Certifications',
        keywords: `${cert.title} ${cert.issuer} devops certificate`,
        icon: Award,
        action: () => scrollTo('achievements'),
      });
    }

    // Contact & Resume
    list.push(
      {
        id: 'contact-email',
        title: `Email: ${PORTFOLIO_DATA.personal.email}`,
        subtitle: 'Open default mail client',
        category: 'Contact',
        keywords: 'email mailto contact dhyey',
        icon: Mail,
        action: () => {
          onClose();
          window.location.href = `mailto:${PORTFOLIO_DATA.personal.email}`;
        },
      },
      {
        id: 'contact-github',
        title: 'GitHub Profile',
        subtitle: PORTFOLIO_DATA.personal.github,
        category: 'Contact',
        keywords: 'github repository code',
        icon: ExternalLink,
        action: () => {
          onClose();
          window.open(PORTFOLIO_DATA.personal.github, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'contact-linkedin',
        title: 'LinkedIn Profile',
        subtitle: PORTFOLIO_DATA.personal.linkedin,
        category: 'Contact',
        keywords: 'linkedin profile network',
        icon: ExternalLink,
        action: () => {
          onClose();
          window.open(PORTFOLIO_DATA.personal.linkedin, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'resume-pdf',
        title: 'View Resume (PDF)',
        subtitle: PORTFOLIO_DATA.personal.resumeFilename,
        category: 'Resume',
        keywords: 'resume cv pdf download view',
        icon: FileText,
        action: () => {
          onClose();
          window.open(PORTFOLIO_DATA.personal.resumePath, '_blank', 'noopener,noreferrer');
        },
      }
    );

    return list;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 14);
    return items
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.keywords.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const timer = setTimeout(() => inputRef.current?.focus(), 40);
    return () => clearTimeout(timer);
  }, [open]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filtered[activeIndex]) {
        filtered[activeIndex].action();
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Global search and command palette"
          className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[12vh]"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            onKeyDown={handleKeyDown}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--accent)]/35 bg-[#111622] shadow-2xl"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--accent)]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections, projects, skills, education, or resume..."
                aria-label="Search portfolio"
                className="w-full bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="rounded-lg border border-white/10 p-1 text-slate-400 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[360px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-400">
                  No results found for &quot;{query}&quot;.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.action}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                        active
                          ? 'bg-[var(--accent)]/15 text-white'
                          : 'text-slate-300 hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                            active
                              ? 'border-[var(--accent)]/40 bg-[var(--accent)]/15 text-[var(--accent)]'
                              : 'border-white/10 bg-[#0B0D12] text-slate-400'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium">{item.title}</div>
                          <div className="truncate text-xs text-slate-400">{item.subtitle}</div>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <span className="rounded-md border border-white/10 bg-[#0B0D12] px-2 py-0.5 font-mono text-[10px] text-slate-400">
                          {item.category}
                        </span>
                        {active && <CornerDownLeft className="h-3.5 w-3.5 text-[var(--accent)]" />}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-white/8 bg-[#0B0D12]/80 px-4 py-2 font-mono text-[11px] text-slate-400">
              <span>Use ↑ ↓ to navigate, Enter to select</span>
              <span>Esc to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
