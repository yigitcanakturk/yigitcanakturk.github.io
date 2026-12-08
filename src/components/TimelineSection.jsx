import { useState } from 'react';
import { TIMELINE } from '../data/portfolioData';

export default function TimelineSection() {
  const [activeId, setActiveId] = useState(TIMELINE[0].id);

  const handleSelectYear = (id) => {
    setActiveId(id);
    const el = document.getElementById(`timeline-item-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <section
      id="experience"
      className="border-t border-[var(--border-subtle)] py-14 sm:py-16"
    >
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            Akademi ve Deneyim
          </p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
            Zaman Çizelgesi ve Deneyim
          </h2>
        </div>

        {/* Interactive Year/Milestone Quick Selector */}
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Yıllara göre deneyim">
          {TIMELINE.map((item) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectYear(item.id)}
                className={`tactile-btn cursor-pointer rounded-md border px-2.5 py-1 font-mono text-xs ${
                  isActive
                    ? 'border-[var(--accent)] bg-[var(--accent)]/12 text-[var(--accent)] font-medium'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.yearTag}
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative space-y-3 pl-5 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-[var(--border-strong)]">
        {TIMELINE.map((item) => {
          const isActive = item.id === activeId;
          return (
            <div
              key={item.id}
              id={`timeline-item-${item.id}`}
              onClick={() => setActiveId(item.id)}
              className={`relative cursor-pointer rounded-xl border p-4 sm:p-5 transition-colors duration-150 ${
                isActive
                  ? 'border-[var(--accent)]/60 bg-[var(--bg-card)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-card)]/70 hover:border-[var(--border-strong)] hover:bg-[var(--bg-card)]'
              }`}
            >
              {/* Timeline node */}
              <span
                className={`absolute top-6 -left-[21px] h-2.5 w-2.5 rounded-full border-2 border-[var(--bg-main)] transition-colors duration-150 ${
                  isActive ? 'bg-[var(--accent)]' : 'bg-[var(--border-strong)]'
                }`}
                aria-hidden="true"
              />

              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                    {item.role}
                  </h3>
                  <div className="text-xs font-medium text-[var(--text-secondary)]">
                    {item.org}
                  </div>
                </div>
                <span className="font-mono text-xs text-[var(--accent)] shrink-0">
                  {item.period}
                </span>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {item.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-[var(--bg-main)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
