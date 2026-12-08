import { Check, Copy, Mail } from 'lucide-react';
import { PROFILE, SKILL_GROUPS } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export default function SkillsContactSection({ copied, onCopyEmail }) {
  return (
    <section
      id="skills-contact"
      className="border-t border-[var(--border-subtle)] py-14 sm:py-16"
    >
      <div className="mb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
          Teknik Yetkinlikler
        </p>
        <h2 className="mt-1 text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
          Kullanılan Teknolojiler ve İletişim
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.id}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5"
          >
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">
              {group.category}
            </h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-main)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Contact Bar */}
      <div className="mt-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-base font-semibold text-[var(--text-primary)]">
              Doğrudan İletişim
            </h3>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Teknik iş birlikleri, staj veya mühendislik pozisyonları için ulaşabilirsiniz.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onCopyEmail}
              className={`tactile-btn inline-flex cursor-pointer items-center gap-2 rounded-md border px-3.5 py-2 font-mono text-xs font-medium ${
                copied
                  ? 'border-[var(--status-ok)] bg-[var(--status-ok)]/12 text-[var(--status-ok)]'
                  : 'border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)] hover:bg-[var(--accent)]/15'
              }`}
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>{PROFILE.email} kopyalandı</span>
                </>
              ) : (
                <>
                  <Mail className="h-3.5 w-3.5" />
                  <span>{PROFILE.email}</span>
                  <Copy className="h-3 w-3 opacity-80" />
                </>
              )}
            </button>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-btn inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-main)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)]"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-btn inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-main)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)]"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
