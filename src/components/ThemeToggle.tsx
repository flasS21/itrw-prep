import { useEffect, useRef, useState } from 'react';
import { Check, Moon, MoonStar, Palette, Sun, Sunrise } from 'lucide-react';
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
  swatch: string;
  iconClass: string;
}

const THEME_OPTIONS: ThemeOption[] = [
  {
    value: 'light',
    label: 'Light',
    icon: Sun,
    swatch: '#ffffff',
    iconClass: 'text-amber-600',
  },
  {
    value: 'warm-light',
    label: 'Warm Light',
    icon: Sunrise,
    swatch: '#f8f2e5',
    iconClass: 'text-amber-700',
  },
  {
    value: 'dark',
    label: 'Dark',
    icon: Moon,
    swatch: '#111827',
    iconClass: 'text-slate-200',
  },
  {
    value: 'warm-dark',
    label: 'Warm Dark',
    icon: MoonStar,
    swatch: '#1d1a17',
    iconClass: 'text-amber-200',
  },
];

export function ThemeToggle({ theme, onThemeChange }: ThemeToggleProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const currentTheme = THEME_OPTIONS.find(option => option.value === theme) ?? THEME_OPTIONS[1];

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={menuRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen(prev => !prev)}
        className="relative p-2 sm:p-2.5 rounded-lg transition-all duration-300 hover:bg-muted group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        aria-label="Change theme"
        aria-haspopup="menu"
        aria-expanded={open}
        title="Change theme"
      >
        <Palette className="w-5 h-5 sm:w-6 sm:h-6 text-muted-foreground transition-colors group-hover:text-foreground" />
        <span
          className="absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full ring-2 ring-background"
          style={{ backgroundColor: currentTheme.swatch }}
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Theme"
          className="absolute right-0 top-full z-[60] mt-2 w-48 rounded-xl border border-border bg-popover p-1.5 text-popover-foreground shadow-xl"
        >
          <p role="presentation" className="px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
            Theme
          </p>
          {THEME_OPTIONS.map(option => {
            const Icon = option.icon;
            const active = theme === option.value;

            return (
              <button
                key={option.value}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => {
                  onThemeChange(option.value);
                  setOpen(false);
                  buttonRef.current?.focus();
                }}
                className={`flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset ${
                  active
                    ? 'bg-muted text-foreground'
                    : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground'
                }`}
              >
                <span
                  className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-md border border-border/70"
                  style={{ backgroundColor: option.swatch }}
                >
                  <Icon className={`h-4 w-4 ${option.iconClass}`} />
                </span>
                <span className="flex-1 text-left">{option.label}</span>
                {active && <Check className="h-4 w-4 text-primary" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
