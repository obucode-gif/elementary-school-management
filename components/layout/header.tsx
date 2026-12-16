'use client';

import { Menu, Globe } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useI18n, localeNames, locales, type Locale } from '@/lib/i18n';

export function Header({ onMenuClick }: { onMenuClick: () => void }) {
  const { t, locale, setLocale } = useI18n();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-card/95 px-4 backdrop-blur sm:px-6">
      <button
        type="button"
        onClick={onMenuClick}
        className="rounded-lg p-2 text-foreground hover:bg-muted md:hidden"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="min-w-0 flex-1">
        <h1 className="truncate text-base font-semibold text-foreground sm:text-lg">
          {t('appName')}
        </h1>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger
          className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          aria-label={t('language')}
        >
          <Globe className="h-4 w-4 text-primary" />
          <span className="hidden sm:inline">{localeNames[locale]}</span>
          <span className="sm:hidden uppercase">{locale}</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuLabel>{t('language')}</DropdownMenuLabel>
          {locales.map((l: Locale) => (
            <DropdownMenuItem
              key={l}
              onClick={() => setLocale(l)}
              className={
                l === locale ? 'bg-accent font-medium text-accent-foreground' : ''
              }
            >
              {localeNames[l]}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
