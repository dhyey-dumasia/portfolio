import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Layers, Network, User } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

type TabKey = keyof typeof PORTFOLIO_DATA.about.terminalTabs;

interface TerminalEntry {
  command: string;
  output: string;
}

const EXPERTISE_ICONS = {
  Code2,
  Cpu,
  Layers,
  Network,
};

function getCommandOutput(rawCmd: string): string | 'CLEAR' {
  const cmd = rawCmd.trim().toLowerCase();
  if (!cmd) return '';

  switch (cmd) {
    case 'help':
      return [
        'Available commands:',
        '  help          Show this command reference',
        '  whoami        Display developer identity & academic status',
        '  skills        List core technical skills',
        '  projects      Summarize featured engineering projects',
        '  education     Show academic timeline & CGPA',
        '  achievements  List certifications & academic milestones',
        '  contact       Show email, GitHub & LinkedIn',
        '  resume        Open resume PDF in a new tab',
        '  clear         Clear terminal command output',
      ].join('\n');

    case 'whoami':
      return `${PORTFOLIO_DATA.personal.fullName}\n${PORTFOLIO_DATA.personal.role}\n${PORTFOLIO_DATA.personal.university} (${PORTFOLIO_DATA.personal.duration})\nStatus: ${PORTFOLIO_DATA.personal.statusFull} (${PORTFOLIO_DATA.personal.internshipAvailability})`;

    case 'skills':
      return PORTFOLIO_DATA.skills
        .map((cat) => `${cat.title}: ${cat.skills.join(', ')}`)
        .join('\n');

    case 'projects':
      return PORTFOLIO_DATA.projects
        .map(
          (p, i) =>
            `${i + 1}. ${p.title} [${p.technologies.join(', ')}]\n   ${p.description}`
        )
        .join('\n\n');

    case 'education':
      return PORTFOLIO_DATA.education
        .map(
          (e) =>
            `• ${e.degree} — ${e.institution} (${e.scoreLabel}: ${e.scoreValue})`
        )
        .join('\n');

    case 'achievements':
      return [
        '• IBM DevOps Professional Training (Proctored Certification Exam)',
        ...PORTFOLIO_DATA.achievements.map((a) => `• ${a.title} — ${a.description}`),
      ].join('\n');

    case 'contact':
      return [
        `Email:        ${PORTFOLIO_DATA.personal.email}`,
        `GitHub:       ${PORTFOLIO_DATA.personal.github}`,
        `LinkedIn:     ${PORTFOLIO_DATA.personal.linkedin}`,
        `Location:     ${PORTFOLIO_DATA.personal.location}`,
        `Availability: ${PORTFOLIO_DATA.personal.internshipAvailability}`,
      ].join('\n');

    case 'resume':
      window.open(PORTFOLIO_DATA.personal.resumePath, '_blank', 'noopener,noreferrer');
      return `Opening ${PORTFOLIO_DATA.personal.resumeFilename} in a new tab...`;

    case 'clear':
      return 'CLEAR';

    default:
      return `Command not found: "${rawCmd.trim()}". Type "help" to see available commands.`;
  }
}

export function About() {
  const [activeTab, setActiveTab] = useState<TabKey>('profile.json');
  const [input, setInput] = useState('');
  const [entries, setEntries] = useState<TerminalEntry[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const terminalBodyRef = useRef<HTMLDivElement | null>(null);

  const tabs = Object.keys(PORTFOLIO_DATA.about.terminalTabs) as TabKey[];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const result = getCommandOutput(trimmed);
    setHistory((prev) => [trimmed, ...prev]);
    setHistoryIndex(-1);
    setInput('');

    if (result === 'CLEAR') {
      setEntries([]);
      return;
    }

    setEntries((prev) => [...prev, { command: trimmed, output: result }]);
    requestAnimationFrame(() => {
      if (terminalBodyRef.current) {
        terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
      }
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx]);
      }
    }
  };

  return (
    <section id="about" className="relative mx-auto max-w-[1200px] px-4 py-12 sm:px-6 md:py-16">
      <SectionHeader
        badge="Profile"
        icon={User}
        titlePrefix="Beyond the"
        titleAccent="Code"
        subtitle={PORTFOLIO_DATA.about.description}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Interactive Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="card-surface flex flex-col overflow-hidden rounded-2xl lg:col-span-6"
          onClick={() => inputRef.current?.focus()}
        >
          {/* Terminal Title Bar */}
          <div className="flex items-center justify-between border-b border-white/8 bg-[#0E131D] px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/85" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/85" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/85" />
            </div>
            <div className="font-mono text-xs text-slate-400">dhyey@portfolio: ~</div>
            <div className="font-mono text-[11px] text-slate-500">zsh</div>
          </div>

          {/* Terminal Tabs */}
          <div
            role="tablist"
            aria-label="Developer profile files"
            className="flex border-b border-white/8 bg-[#0B0E16] px-3 pt-2"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveTab(tab);
                  }}
                  className={`border-b-2 px-3 py-1.5 font-mono text-xs transition-colors ${
                    isActive
                      ? 'border-[var(--accent)] text-[var(--accent)]'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Terminal Content + Interactive Output */}
          <div
            ref={terminalBodyRef}
            className="flex-1 space-y-4 overflow-y-auto bg-[#080A0F] p-4 font-mono text-xs leading-relaxed text-slate-300 max-h-[340px]"
          >
            <pre className="whitespace-pre-wrap break-words text-slate-300">
              {PORTFOLIO_DATA.about.terminalTabs[activeTab]}
            </pre>

            {entries.map((entry, idx) => (
              <div key={idx} className="border-t border-white/6 pt-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="text-[var(--accent)]">dhyey:~$</span>
                  <span className="text-white">{entry.command}</span>
                </div>
                <pre className="mt-1 whitespace-pre-wrap break-words text-slate-300">
                  {entry.output}
                </pre>
              </div>
            ))}
          </div>

          {/* Command Prompt Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-white/8 bg-[#0B0E16] px-4 py-2.5 font-mono text-xs"
          >
            <span className="shrink-0 font-semibold text-[var(--accent)]">dhyey:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type 'help', 'skills', 'projects', 'contact'..."
              aria-label="Interactive portfolio terminal command input"
              className="w-full bg-transparent text-slate-100 placeholder:text-slate-500 focus:outline-none"
            />
            <span
              aria-hidden="true"
              className="h-4 w-2 shrink-0 animate-pulse bg-[var(--accent)]/80"
            />
          </form>
        </motion.div>

        {/* Right: Four Expertise Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
          {PORTFOLIO_DATA.about.expertiseCards.map((card, idx) => {
            const Icon = EXPERTISE_ICONS[card.iconName];
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="card-surface flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent)]/30 bg-[var(--accent)]/10 text-[var(--accent)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {card.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
