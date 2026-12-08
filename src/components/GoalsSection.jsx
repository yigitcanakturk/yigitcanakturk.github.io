import { ENGINEERING_FOCUS, GOALS } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';

export default function GoalsSection() {
  return (
    <section
      id="goals"
      className="border-t border-[var(--border-subtle)] py-14 sm:py-16"
    >
      <div className="mb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
          Yaklaşım ve Yönelim
        </p>
        <h2 className="mt-1 text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
          Hedeflerim ve Çalışma Düzenim
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {GOALS.map((goal) => (
          <SpotlightCard
            key={goal.id}
            className="flex flex-col justify-between rounded-xl p-5 sm:p-6 hover:border-[var(--border-strong)]"
          >
            <div>
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                {goal.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {goal.body}
              </p>
            </div>
          </SpotlightCard>
        ))}
      </div>

      <SpotlightCard className="mt-4 rounded-xl border-l-2 border-l-[var(--accent)] p-5 sm:p-6 hover:border-[var(--border-strong)]">
        <h3 className="text-base font-semibold text-[var(--text-primary)]">
          {ENGINEERING_FOCUS.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          {ENGINEERING_FOCUS.body}
        </p>
      </SpotlightCard>
    </section>
  );
}
