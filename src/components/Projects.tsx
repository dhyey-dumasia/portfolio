import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, FolderGit2, Github } from 'lucide-react';
import { PORTFOLIO_DATA, ProjectItem } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { ProjectIllustration } from './ProjectIllustrations';
import { ProjectModal } from './ProjectModal';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="relative mx-auto max-w-[1200px] px-4 py-12 sm:px-6 md:py-16">
      <SectionHeader
        badge="Featured Work"
        icon={FolderGit2}
        titlePrefix="Engineering in"
        titleAccent="Action"
        subtitle="Selected projects across GPU-accelerated systems, full-stack web simulation, and wireless federated learning."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {PORTFOLIO_DATA.projects.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="card-surface flex flex-col rounded-2xl p-5"
          >
            {/* Custom Technical SVG Illustration */}
            <ProjectIllustration type={project.illustrationType} />

            {/* Category & Year */}
            <div className="mt-4 flex items-center justify-between gap-2">
              <span className="inline-flex rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-3 py-0.5 font-mono text-[11px] font-medium text-[var(--accent)]">
                {project.category}
              </span>
              <span className="font-mono text-xs text-slate-500">{project.year}</span>
            </div>

            {/* Title & Description */}
            <h3 className="mt-3 font-display text-lg font-bold leading-snug text-white">
              {project.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              {project.description}
            </p>

            {/* Key Highlights */}
            <ul className="mt-4 space-y-1.5 text-xs text-slate-300">
              {project.highlights.slice(0, 4).map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            {project.disclaimer && (
              <p className="mt-3 rounded-lg border border-white/8 bg-[#0B0D12]/70 px-3 py-2 text-[11px] leading-relaxed text-slate-400">
                {project.disclaimer}
              </p>
            )}

            {/* Bottom Stack + Action Buttons aligned across all cards */}
            <div className="mt-auto pt-4">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/10 bg-[#0B0D12] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-4">
                <div className="flex items-center gap-1.5">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.shortTitle} GitHub repository`}
                      className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-white/12 bg-white/[0.03] px-2.5 py-1.5 text-[11.5px] font-medium text-slate-200 transition-colors hover:border-[var(--accent)]/45 hover:text-[var(--accent)]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.shortTitle} live demo`}
                      className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-2.5 py-1.5 text-[11.5px] font-medium text-[var(--accent)] transition-colors hover:bg-[var(--accent)]/20"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="group inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-[var(--accent)] transition-colors hover:underline"
                >
                  <span>View Details</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
