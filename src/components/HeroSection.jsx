import { ArrowDownRight } from 'lucide-react';
import { PROFILE, PROOF_CARDS } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';

export default function HeroSection() {
  return (
    <section id="top" className="pt-12 pb-14 sm:pt-16 sm:pb-18">
      <div className="space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 text-xs text-[var(--text-secondary)]">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[var(--status-ok)]"
            aria-hidden="true"
          />
          <span>Edge AI &amp; DevSecOps Mühendislik Portfolyosu</span>
        </div>

        <h1 className="max-w-4xl text-2xl font-semibold leading-[1.22] tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.55rem]">
          {PROFILE.headline}
        </h1>

        <p className="max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.0625rem]">
          {PROFILE.subheadline}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href="#projects"
            className="tactile-btn inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white hover:opacity-90"
          >
            <span>Projeleri İncele</span>
            <ArrowDownRight className="h-4 w-4" />
          </a>
          <a
            href="#simulator"
            className="tactile-btn inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)]"
          >
            Optimizasyon Simülatörü
          </a>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {PROOF_CARDS.map((card) => (
          <SpotlightCard
            key={card.id}
            className="rounded-lg p-4 hover:border-[var(--border-strong)]"
          >
            <div
              className={`font-mono text-lg font-semibold tracking-tight ${
                card.highlight ? 'text-[var(--accent)]' : 'text-[var(--text-primary)]'
              }`}
            >
              {card.metric}
            </div>
            <div className="mt-1 text-xs leading-snug text-[var(--text-secondary)]">
              {card.label}
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
