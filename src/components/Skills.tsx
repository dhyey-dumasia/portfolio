import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Globe, Sparkles, Terminal, Wrench } from 'lucide-react';
import { PORTFOLIO_DATA, SkillCategory } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const ICON_MAP: Record<SkillCategory['iconName'], typeof Code2> = {
  Code2,
  Globe,
  Database,
  Wrench,
  Cpu,
  Sparkles,
};

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? PORTFOLIO_DATA.skills
      : PORTFOLIO_DATA.skills.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative mx-auto max-w-[1200px] px-4 py-12 sm:px-6 md:py-16">
      <SectionHeader
        badge="Technical Skills"
        icon={Terminal}
        titlePrefix="Technical"
        titleAccent="Arsenal"
        subtitle="Programming languages, web frameworks, databases, DevOps tooling, core computer science, and specialized technologies."
      />

      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter technical skills by category"
        className="mb-8 flex flex-wrap items-center justify-center gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'all'}
          onClick={() => setSelectedCategory('all')}
          className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all ${
            selectedCategory === 'all'
              ? 'border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent)]'
              : 'border-white/10 bg-[#111622] text-slate-300 hover:border-white/25 hover:text-white'
          }`}
        >
          All Categories
        </button>
        {PORTFOLIO_DATA.skills.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all ${
                active
                  ? 'border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent)]'
                  : 'border-white/10 bg-[#111622] text-slate-300 hover:border-white/25 hover:text-white'
              }`}
            >
              {cat.title}
            </button>
          );
        })}
      </div>

      {/* Skill Category Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleCategories.map((category, idx) => {
          const Icon = ICON_MAP[category.iconName];
          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              whileHover={{ y: -3 }}
              className="card-surface flex flex-col rounded-2xl p-6"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent)]/30 bg-[var(--accent)]/10 text-[var(--accent)]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    {category.title}
                  </h3>
                  <p className="text-xs text-slate-400">{category.skills.length} skills</p>
                </div>
              </div>

              <p className="mb-4 text-xs leading-relaxed text-slate-400">
                {category.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/10 bg-[#0B0D12]/80 px-3 py-1.5 font-mono text-xs text-slate-200 transition-colors hover:border-[var(--accent)]/45 hover:text-[var(--accent)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
