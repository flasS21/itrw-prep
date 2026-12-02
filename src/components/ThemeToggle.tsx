import { Moon, MoonStar, Sun, Sunrise } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { Theme } from '@/hooks/useTheme';

interface ThemeToggleProps {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
}

interface ThemeOption {
  value: Theme;
  label: string;
  icon: LucideIcon;
  iconClass: string;
}

const THEME_OPTIONS: ThemeOption[] = [
  {
    value: 'light',
    label: 'Light',
    icon: Sun,
    iconClass: 'text-amber-600',
  },
  {
    value: 'dark',
    label: 'Dark',
    icon: Moon,
    iconClass: 'text-slate-300',
  },
  {
    value: 'warm-light',
    label: 'Warm Light',
    icon: Sunrise,
    iconClass: 'text-amber-700',
  },
  {
    value: 'warm-dark',
    label: 'Warm Dark',
    icon: MoonStar,
    iconClass: 'text-amber-200',
  },
];

export function ThemeToggle({ theme, onThemeChange }: ThemeToggleProps) {
  const foundIndex = THEME_OPTIONS.findIndex(option => option.value === theme);
  const currentIndex = foundIndex >= 0 ? foundIndex : 0;
  const currentTheme = THEME_OPTIONS[currentIndex];
  const nextTheme = THEME_OPTIONS[(currentIndex + 1) % THEME_OPTIONS.length];
  const CurrentIcon = currentTheme.icon;

  return (
    <button
      type="button"
      onClick={() => onThemeChange(nextTheme.value)}
      className="flex items-center gap-2 px-2 py-2 sm:px-2.5 sm:py-2.5 rounded-lg transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      aria-label={`Current theme: ${currentTheme.label}. Click to switch to ${nextTheme.label}.`}
      title={`Theme: ${currentTheme.label} — click for ${nextTheme.label}`}
    >
      <CurrentIcon className={`w-5 h-5 sm:w-6 sm:h-6 ${currentTheme.iconClass}`} />
      <span className="hidden lg:inline text-sm font-medium text-muted-foreground">
        {currentTheme.label}
      </span>
    </button>
  );
}
