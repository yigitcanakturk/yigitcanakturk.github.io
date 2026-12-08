import { Command, Mail, Moon, Sun } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export default function Header({
  isDark,
  onToggleTheme,
  isOverclock,
  onToggleOverclock,
  onOpenPalette,
  onCopyEmail,
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-main)]/90 backdrop-blur-sm transition-colors duration-150">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <a
            href="#top"
            className="truncate text-sm font-semibold tracking-tight text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors duration-150"
          >
            {PROFILE.name}
          </a>
          <span className="hidden text-[var(--border-strong)] sm:inline">|</span>
          <span className="hidden items-center gap-2 rounded border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)] sm:inline-flex">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[var(--status-ok)] animate-pulse"
              aria-hidden="true"
            />
            <span>SYS: ACTIVE // ISPARTA</span>
          </span>
        </div>

        <nav className="flex items-center gap-1.5 sm:gap-2" aria-label="Üst Bağlantılar">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--text-primary)]"
            title={PROFILE.githubLabel}
          >
            <GithubIcon className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">GitHub</span>
          </a>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--text-primary)]"
            title={PROFILE.linkedinLabel}
          >
            <LinkedinIcon className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">LinkedIn</span>
          </a>

          <button
            type="button"
            onClick={onCopyEmail}
            className="tactile-btn inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--text-primary)]"
            title={`E-postayı kopyala: ${PROFILE.email}`}
          >
            <Mail className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">E-posta</span>
          </button>

          <div className="mx-0.5 h-4 w-px bg-[var(--border-subtle)]" aria-hidden="true" />

          <button
            type="button"
            onClick={onToggleOverclock}
            aria-pressed={isOverclock}
            className={`tactile-btn inline-flex cursor-pointer items-center rounded-md border px-2 py-1.5 font-mono text-[11px] font-medium ${
              isOverclock
                ? 'border-[#F59E0B] bg-[#F59E0B]/15 text-[#F59E0B]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
            }`}
            title="Overclock & 138 BPM Modu"
          >
            <span className="hidden sm:inline">
              {isOverclock ? '[ OVERCLOCK: ON ]' : '[ OVERCLOCK: OFF ]'}
            </span>
            <span className="sm:hidden">{isOverclock ? 'OC:ON' : 'OC:OFF'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="tactile-btn inline-flex cursor-pointer items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1.5 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            aria-label={isDark ? 'Aydınlık moda geç' : 'Karanlık moda geç'}
            title={isDark ? 'Aydınlık Mod' : 'Karanlık Mod'}
          >
            {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={onOpenPalette}
            className="tactile-btn inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            title="Hızlı Erişim"
          >
            <Command className="h-3.5 w-3.5" />
            <span className="hidden font-mono text-[11px] sm:inline">Ctrl+K</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
