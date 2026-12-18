import { Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import type { ThemeMode } from '../types/site';

const THEME_OPTIONS: { value: ThemeMode; label: string; title: string }[] = [
  { value: 'system', label: 'System', title: 'System theme (follows OS)' },
  { value: 'light', label: 'Light', title: 'Light theme' },
  { value: 'dark', label: 'Dark', title: 'Dark theme' },
];

export function ThemeSwitcher({
  showLabels = false,
  touchTarget = 'default',
}: {
  showLabels?: boolean;
  touchTarget?: 'default' | 'mobile';
}) {
  const { mode, resolvedTheme, setMode } = useTheme();

  return (
    <div
      role="radiogroup"
      aria-label={`Color theme (current: ${mode}, resolved: ${resolvedTheme})`}
      data-testid="theme-switcher"
      className="inline-flex items-center gap-1 p-1 rounded-[10px] border border-[var(--km-border)] bg-[var(--km-surface)]"
    >
      {THEME_OPTIONS.map((opt) => {
        const Icon = opt.value === 'system' ? Monitor : opt.value === 'dark' ? Moon : Sun;
        const isSelected = mode === opt.value;
        const sizeClass = showLabels
          ? 'px-3.5 py-2 min-h-[44px]'
          : touchTarget === 'mobile'
            ? 'w-11 h-11'
            : 'w-10 h-10';
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={isSelected}
            aria-label={opt.title}
            title={opt.title}
            data-testid={`theme-option-${opt.value}`}
            onClick={() => setMode(opt.value)}
            className={`inline-flex items-center justify-center gap-1.5 rounded-[7px] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${sizeClass} ${
              isSelected
                ? 'bg-[var(--km-selected-control)] text-[var(--km-selected-control-text)]'
                : 'text-[var(--km-text-muted)] hover:text-[var(--km-text)] hover:bg-[var(--km-bg-alt)]'
            }`}
          >
            {showLabels ? (
              <span>{opt.label}</span>
            ) : (
              <Icon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        );
      })}
    </div>
  );
}
