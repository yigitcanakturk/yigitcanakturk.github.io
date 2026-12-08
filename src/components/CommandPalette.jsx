import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Copy, Moon, Search, Sun, X, Zap } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

export default function CommandPalette({
  onClose,
  isDark,
  onToggleTheme,
  isOverclock,
  onToggleOverclock,
  onCopyEmail,
}) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  const actions = useMemo(() => {
    const sectionActions = NAV_ITEMS.map((item) => ({
      id: `nav-${item.id}`,
      label: item.label,
      group: 'Bölümler',
      type: 'nav',
      target: item.id,
    }));

    const quickActions = [
      {
        id: 'action-overclock',
        label: isOverclock ? 'Overclock Modunu Kapat' : 'Overclock Modunu Aç',
        group: 'Hızlı İşlemler',
        type: 'overclock',
      },
      {
        id: 'action-copy-email',
        label: `E-posta Kopyala: ${PROFILE.email}`,
        group: 'Hızlı İşlemler',
        type: 'copy',
      },
      {
        id: 'action-theme',
        label: isDark ? 'Aydınlık Moda Geç' : 'Karanlık Moda Geç',
        group: 'Hızlı İşlemler',
        type: 'theme',
      },
    ];

    return [...sectionActions, ...quickActions];
  }, [isDark, isOverclock]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((item) => item.label.toLowerCase().includes(q));
  }, [actions, query]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const executeAction = (item) => {
    if (!item) return;
    if (item.type === 'nav') {
      const el = document.getElementById(item.target);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else if (item.type === 'copy') {
      onCopyEmail();
    } else if (item.type === 'theme') {
      onToggleTheme();
    } else if (item.type === 'overclock') {
      onToggleOverclock();
    }
    onClose();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length > 0) {
        setSelectedIndex((prev) => (prev + 1) % filtered.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length > 0) {
        setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      executeAction(filtered[selectedIndex]);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-20 sm:pt-28 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Hızlı Gezinme Penceresi"
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border-subtle)] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[var(--text-secondary)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Bölüm veya işlem ara..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded p-1 text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
            aria-label="Kapat"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-3 py-6 text-center text-xs text-[var(--text-secondary)]">
              Sonuç bulunamadı.
            </div>
          ) : (
            <ul role="listbox">
              {filtered.map((item, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => executeAction(item)}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors duration-100 ${
                        isSelected
                          ? 'bg-[var(--accent)]/12 text-[var(--accent)]'
                          : 'text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        {item.type === 'copy' ? (
                          <Copy className="h-3.5 w-3.5 opacity-75" />
                        ) : item.type === 'overclock' ? (
                          <Zap className="h-3.5 w-3.5 opacity-75" />
                        ) : item.type === 'theme' ? (
                          isDark ? (
                            <Sun className="h-3.5 w-3.5 opacity-75" />
                          ) : (
                            <Moon className="h-3.5 w-3.5 opacity-75" />
                          )
                        ) : (
                          <ArrowRight className="h-3.5 w-3.5 opacity-75" />
                        )}
                        <span className="font-medium">{item.label}</span>
                      </span>
                      <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                        {item.group}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-main)] px-4 py-2 font-mono text-[11px] text-[var(--text-secondary)]">
          <span>↑↓ Gezin • Enter Seç</span>
          <span>Esc Kapat</span>
        </div>
      </div>
    </div>
  );
}
