import { useEffect, useState } from 'react';
import { ExternalLink, Menu, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PORTFOLIO_DATA, THEME_PRESETS, ThemeKey } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

export function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const { themeKey, setThemeKey, theme } = useTheme();
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sectionIds = PORTFOLIO_DATA.navLinks.map((n) => n.id);
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-3 z-40 mx-auto w-full max-w-[1200px] px-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="relative flex items-center justify-between gap-3 rounded-2xl border bg-[#0E131D]/85 px-3.5 py-2.5 backdrop-blur-xl transition-all duration-300"
        style={{
          borderColor: `rgba(${theme.accentRgb}, 0.28)`,
          boxShadow: `0 8px 32px rgba(0, 0, 0, 0.45), 0 0 24px -6px rgba(${theme.accentRgb}, 0.22)`,
        }}
      >
        {/* Left: Monogram + Identity */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-none"
        >
          <div
            className="relative flex h-9 w-9 items-center justify-center rounded-xl border bg-[#111622] font-display text-sm font-bold tracking-tight transition-all"
            style={{
              borderColor: `rgba(${theme.accentRgb}, 0.45)`,
              color: theme.accent,
              boxShadow: `0 0 14px rgba(${theme.accentRgb}, 0.18)`,
            }}
          >
            {PORTFOLIO_DATA.personal.monogram}
            <span
              className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#0E131D] bg-emerald-400"
              title="Open for Internships"
            />
          </div>
          <div className="hidden sm:block">
            <div className="font-display text-sm font-semibold leading-tight text-white">
              {PORTFOLIO_DATA.personal.displayName}
            </div>
            <div className="font-mono text-[10px] tracking-[0.14em] text-slate-400">
              {PORTFOLIO_DATA.personal.navbarSubtitle}
            </div>
          </div>
        </a>

        {/* Middle: Navigation Links (Desktop) */}
        <div className="hidden items-center gap-1 rounded-xl border border-white/8 bg-[#0B0D12]/65 p-1 xl:flex">
          {PORTFOLIO_DATA.navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'text-[var(--accent)]'
                    : 'text-slate-300 hover:text-white'
                }`}
                style={
                  isActive
                    ? {
                        backgroundColor: `rgba(${theme.accentRgb}, 0.12)`,
                        boxShadow: `inset 0 0 0 1px rgba(${theme.accentRgb}, 0.32)`,
                      }
                    : undefined
                }
              >
                {link.label}
              </a>
            );
          })}
          <a
            href={PORTFOLIO_DATA.personal.resumeViewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-0.5 flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--accent)]"
          >
            <span>Resume</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        {/* Right: Theme Switcher + Command Palette + Mobile Toggle */}
        <div className="flex items-center gap-2">
          {/* 4 Accent Color Selectors */}
          <div
            role="group"
            aria-label="Accent color theme"
            className="flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0B0D12]/70 px-2 py-1.5"
          >
            {(Object.keys(THEME_PRESETS) as ThemeKey[]).map((key) => {
              const preset = THEME_PRESETS[key];
              const selected = themeKey === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setThemeKey(key)}
                  aria-label={`Switch theme to ${preset.label}`}
                  aria-pressed={selected}
                  title={preset.label}
                  className={`h-3.5 w-3.5 rounded-full transition-transform ${
                    selected ? 'scale-115 ring-2 ring-white/90 ring-offset-1 ring-offset-[#0B0D12]' : 'opacity-75 hover:opacity-100 hover:scale-110'
                  }`}
                  style={{ backgroundColor: preset.accent }}
                />
              );
            })}
          </div>

          {/* Search Button (Ctrl+K) */}
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open search and command palette"
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#0B0D12]/70 px-2.5 py-1.5 text-xs text-slate-300 transition-colors hover:border-[var(--accent)]/45 hover:text-white"
          >
            <Search className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-400 md:inline">
              Ctrl+K
            </kbd>
          </button>

          {/* Mobile & Tablet/Laptop Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#0B0D12]/70 text-slate-200 transition-colors hover:border-[var(--accent)]/45 xl:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Collapsible Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="mt-2 rounded-2xl border border-white/10 bg-[#0E131D]/95 p-3 shadow-2xl backdrop-blur-xl xl:hidden"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {PORTFOLIO_DATA.navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                    className={`rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[var(--accent)]/15 text-[var(--accent)]'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <a
                href={PORTFOLIO_DATA.personal.resumeViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-3 py-2 text-sm font-medium text-[var(--accent)]"
              >
                <span>Resume</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
