import { useCallback, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import CommandPalette from './components/CommandPalette';
import GoalsSection from './components/GoalsSection';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import OptimizationSimulator from './components/OptimizationSimulator';
import OverclockTelemetryBar from './components/OverclockTelemetryBar';
import ProjectsSection from './components/ProjectsSection';
import SkillsContactSection from './components/SkillsContactSection';
import TimelineSection from './components/TimelineSection';
import { PROFILE } from './data/portfolioData';

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [isOverclock, setIsOverclock] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  // Sync overclock class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isOverclock) {
      root.classList.add('overclock');
    } else {
      root.classList.remove('overclock');
    }
  }, [isOverclock]);

  // Global Ctrl+K / Cmd+K listener
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setEmailCopied(true);
    window.setTimeout(() => {
      setEmailCopied(false);
    }, 2600);
  }, []);

  return (
    <div className="min-h-screen text-[var(--text-primary)]">
      {isOverclock && <OverclockTelemetryBar />}

      <Header
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        isOverclock={isOverclock}
        onToggleOverclock={() => setIsOverclock((prev) => !prev)}
        onOpenPalette={() => setIsPaletteOpen(true)}
        onCopyEmail={handleCopyEmail}
      />

      <main className="mx-auto max-w-5xl px-5 sm:px-8">
        <HeroSection />
        <OptimizationSimulator
          isOverclock={isOverclock}
          onEnableOverclock={() => setIsOverclock(true)}
        />
        <ProjectsSection />
        <TimelineSection />
        <GoalsSection />
        <SkillsContactSection copied={emailCopied} onCopyEmail={handleCopyEmail} />
      </main>

      <footer className="border-t border-[var(--border-subtle)] py-6">
        <div className="mx-auto max-w-5xl space-y-2.5 px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-2 text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center">
            <span>{PROFILE.name}</span>
            <span className="font-mono">{PROFILE.location} • 2026</span>
          </div>
          <p className="text-[11px] leading-relaxed text-[var(--text-secondary)]/80">
            {PROFILE.footerNote}
          </p>
        </div>
      </footer>

      {isPaletteOpen && (
        <CommandPalette
          onClose={() => setIsPaletteOpen(false)}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          isOverclock={isOverclock}
          onToggleOverclock={() => setIsOverclock((prev) => !prev)}
          onCopyEmail={handleCopyEmail}
        />
      )}

      {emailCopied && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2 rounded-lg border border-[var(--status-ok)] bg-[var(--bg-card)] px-3.5 py-2.5 font-mono text-xs text-[var(--status-ok)] shadow-lg"
        >
          <Check className="h-3.5 w-3.5" />
          <span>{PROFILE.email} kopyalandı</span>
        </div>
      )}
    </div>
  );
}
