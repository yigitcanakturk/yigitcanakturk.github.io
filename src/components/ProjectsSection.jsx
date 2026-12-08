import { useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, Layers } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';

export default function ProjectsSection() {
  const [expandedIds, setExpandedIds] = useState({});

  const toggleProject = (id) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="projects"
      className="border-t border-[var(--border-subtle)] py-14 sm:py-16"
    >
      <div className="mb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
          Üretim ve Mühendislik
        </p>
        <h2 className="mt-1 text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
          Seçilmiş Mühendislik Projeleri
        </h2>
      </div>

      <div className="space-y-4">
        {PROJECTS.map((project) => {
          const isOpen = Boolean(expandedIds[project.id]);
          return (
            <SpotlightCard
              as="article"
              key={project.id}
              className="rounded-xl p-5 sm:p-6 hover:border-[var(--border-strong)]"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-base font-semibold text-[var(--text-primary)] sm:text-lg">
                      {project.title}
                    </h3>
                    <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-main)] px-2 py-0.5 font-mono text-xs text-[var(--text-secondary)]">
                      {project.year}
                    </span>
                  </div>
                </div>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-md border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-2.5 py-1 font-mono text-xs font-medium text-[var(--accent)] hover:bg-[var(--accent)]/15 transition-colors duration-150"
                  >
                    <span>{project.liveLabel}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.summary}
              </p>

              {/* Key Numerical/Technical Outcomes */}
              <div className="mt-4 flex flex-wrap gap-2">
                {project.metrics.map((metric) => (
                  <span
                    key={metric}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[var(--bg-main)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)] border border-[var(--border-subtle)]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--status-ok)]" />
                    {metric}
                  </span>
                ))}
              </div>

              {/* Tech Tags & Expand Button */}
              <div className="mt-5 flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)] bg-[var(--bg-elevated)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => toggleProject(project.id)}
                  aria-expanded={isOpen}
                  className="tactile-btn inline-flex w-fit shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-main)] px-3 py-1.5 text-xs font-medium text-[var(--accent)] hover:border-[var(--accent)]"
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>{isOpen ? 'Mimari Detayları Gizle' : 'Mimari Detayları Gör'}</span>
                  {isOpen ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* Expandable Architecture Details */}
              {isOpen && (
                <div className="mt-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-main)] p-4">
                  <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                    Teknik Mimari Ayrıntıları
                  </div>
                  <ul className="space-y-2">
                    {project.architectureDetails.map((detail, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-primary)]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </SpotlightCard>
          );
        })}
      </div>
    </section>
  );
}
