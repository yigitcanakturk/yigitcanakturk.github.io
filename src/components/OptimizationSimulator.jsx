import { useState } from 'react';
import { ArrowRight, Cpu, Gauge, HardDrive, Target, Zap } from 'lucide-react';
import { SIMULATOR_MODES } from '../data/portfolioData';

export default function OptimizationSimulator({ isOverclock, onEnableOverclock }) {
  const [modeIndex, setModeIndex] = useState(2);

  const visibleModes = isOverclock
    ? SIMULATOR_MODES
    : SIMULATOR_MODES.filter((m) => !m.overclockOnly);

  const safeIndex = Math.min(modeIndex, visibleModes.length - 1);
  const current = visibleModes[safeIndex];

  const latencyBarWidth = Math.max(4, Math.round((current.latencyValue / 145) * 100));
  const memoryBarWidth = current.memoryValue;
  const accuracyBarWidth = current.accuracyValue;
  const isHighLoad = current.memoryValue >= 50;

  const handleForceRtl = () => {
    onEnableOverclock();
    setModeIndex(3);
  };

  return (
    <section
      id="simulator"
      className="border-t border-[var(--border-subtle)] py-14 sm:py-16"
    >
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            Etkileşimli Karşılaştırma
          </p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
            Neden Donanım Odaklı Optimizasyon?
          </h2>
        </div>
        <span className="inline-flex w-fit items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]">
          <Cpu className="h-3.5 w-3.5 text-[var(--accent)]" />
          <span>{current.shortLabel}</span>
        </span>
      </div>

      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-7">
        {/* Slider & Mode Selector */}
        <div className="space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <label
              htmlFor="optimization-slider"
              className="text-sm font-medium text-[var(--text-primary)]"
            >
              Çalışma Mimarisini Seçin
            </label>

            <div className="flex flex-wrap items-center gap-2">
              {!isOverclock && safeIndex === 2 && (
                <button
                  type="button"
                  onClick={handleForceRtl}
                  className="tactile-btn inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--amber)]/50 bg-[var(--amber)]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--amber)] hover:border-[var(--amber)] hover:bg-[var(--amber)]/15"
                >
                  <Zap className="h-3 w-3" />
                  <span>Donanım limitlerini zorla</span>
                  <ArrowRight className="h-3 w-3" />
                  <span>4-bit RTL</span>
                </button>
              )}

              <span
                className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-xs font-medium ${
                  current.statusType === 'emerald'
                    ? 'bg-[var(--status-ok)]/15 text-[var(--status-ok)]'
                    : current.statusType === 'amber'
                      ? 'bg-[#F59E0B]/15 text-[#F59E0B]'
                      : current.statusType === 'accent'
                        ? 'bg-[var(--accent)]/15 text-[var(--accent)]'
                        : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    current.statusType === 'emerald'
                      ? 'bg-[var(--status-ok)]'
                      : current.statusType === 'amber'
                        ? 'bg-[#F59E0B]'
                        : current.statusType === 'accent'
                          ? 'bg-[var(--accent)]'
                          : 'bg-[var(--text-secondary)]'
                  }`}
                />
                {current.statusLabel}
              </span>
            </div>
          </div>

          <input
            id="optimization-slider"
            type="range"
            min={0}
            max={visibleModes.length - 1}
            step={1}
            value={safeIndex}
            onChange={(e) => setModeIndex(Number(e.target.value))}
            className="sim-slider"
            aria-label="Optimizasyon seviyesi kaydırıcısı"
          />

          <div
            className={`grid grid-cols-1 gap-2 ${
              isOverclock ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3'
            }`}
          >
            {visibleModes.map((mode) => {
              const active = mode.index === safeIndex;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setModeIndex(mode.index)}
                  className={`tactile-btn cursor-pointer rounded-md border px-3 py-2 text-left text-xs ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--text-primary)] font-medium'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-main)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Live Indicators */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {/* Metric 1: Tepki Süresi */}
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-main)] p-4">
            <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <Gauge className="h-3.5 w-3.5 text-[var(--accent)]" />
                Tepki Süresi
              </span>
              <span className="font-mono text-[11px]">ms</span>
            </div>
            <div className="mt-2 font-mono text-2xl font-semibold text-[var(--accent)] transition-all duration-150">
              {current.latency}
            </div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border-subtle)]">
              <div
                className="h-full rounded-full bg-[var(--accent)] transition-all duration-150"
                style={{ width: `${latencyBarWidth}%` }}
              />
            </div>
          </div>

          {/* Metric 2: Donanım ve Bellek İhtiyacı */}
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-main)] p-4">
            <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <HardDrive
                  className={`h-3.5 w-3.5 ${
                    isHighLoad ? 'text-[var(--amber)]' : 'text-[var(--accent)]'
                  }`}
                />
                Donanım ve Bellek İhtiyacı
              </span>
              <span className="font-mono text-[11px]">yük</span>
            </div>
            <div
              className={`mt-2 font-mono text-2xl font-semibold transition-all duration-150 ${
                isHighLoad ? 'text-[var(--amber)]' : 'text-[var(--accent)]'
              }`}
            >
              {current.memory}
            </div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border-subtle)]">
              <div
                className={`h-full rounded-full transition-all duration-150 ${
                  isHighLoad ? 'bg-[var(--amber)]' : 'bg-[var(--accent)]'
                }`}
                style={{ width: `${memoryBarWidth}%` }}
              />
            </div>
          </div>

          {/* Metric 3: Karar Doğruluğu */}
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-main)] p-4">
            <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <Target className="h-3.5 w-3.5 text-[var(--status-ok)]" />
                Karar Doğruluğu
              </span>
              <span className="font-mono text-[11px]">skor</span>
            </div>
            <div className="mt-2 font-mono text-2xl font-semibold text-[var(--status-ok)] transition-all duration-150">
              {current.accuracy}
            </div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border-subtle)]">
              <div
                className="h-full rounded-full bg-[var(--status-ok)] transition-all duration-150"
                style={{ width: `${accuracyBarWidth}%` }}
              />
            </div>
          </div>
        </div>

        {/* Dynamic Plain-Language Explanation */}
        <div
          className={`mt-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-main)] p-4 border-l-2 transition-colors duration-150 ${
            current.statusType === 'emerald'
              ? 'border-l-[var(--status-ok)]'
              : current.statusType === 'amber'
                ? 'border-l-[#F59E0B]'
                : 'border-l-[var(--accent)]'
          }`}
        >
          <p className="text-sm leading-relaxed text-[var(--text-primary)]">
            {current.explanation}
          </p>
        </div>
      </div>
    </section>
  );
}
