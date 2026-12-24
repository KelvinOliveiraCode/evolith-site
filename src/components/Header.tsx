import {Moon, Sun} from 'lucide-react';
import {type Locale, type SiteCopy} from '../data/content';
import {EvolithMark} from './EvolithMark';

interface HeaderProps {
  copy: SiteCopy;
  locale: Locale;
  isDark: boolean;
  scrolled: boolean;
  onToggleLocale: (next: Locale) => void;
  onToggleTheme: () => void;
}

export function Header({
  copy,
  locale,
  isDark,
  scrolled,
  onToggleLocale,
  onToggleTheme,
}: HeaderProps) {
  const showSurface = scrolled || !isDark;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        showSurface ? 'bg-[var(--header-bg)]' : 'bg-[var(--header-bg)] md:bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 px-3.5 sm:gap-4 sm:px-6 md:px-10 lg:px-16">
        <a
          href="#topo"
          className="flex shrink-0 items-center gap-2 whitespace-nowrap transition-opacity hover:opacity-85 sm:gap-3"
          aria-label={copy.brand}
        >
          <EvolithMark size={26} tone={isDark ? 'dark' : 'light'} className="sm:h-7 sm:w-7" />
          <span className="font-mono-label text-[11px] font-medium tracking-[0.18em] text-[var(--ink)] sm:text-[13px] sm:tracking-[0.26em]">
            {copy.brand}
          </span>
        </a>

        <div className="flex shrink-0 items-center gap-1 sm:gap-3 md:gap-4">
          <div
            role="group"
            aria-label={copy.nav.switchLangAria}
            className="flex shrink-0 items-center gap-0.5 sm:gap-1"
          >
            <button
              type="button"
              onClick={() => onToggleLocale('en')}
              aria-pressed={locale === 'en'}
              className={`min-h-[40px] min-w-[30px] shrink-0 cursor-pointer px-1 font-mono-label text-[10px] tracking-[0.12em] whitespace-nowrap transition-colors sm:min-w-[36px] sm:px-2 sm:text-[11px] sm:tracking-[0.14em] ${
                locale === 'en'
                  ? 'text-[var(--ink)] underline decoration-[#8E2233] decoration-[2px] underline-offset-4'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {copy.nav.langEnLabel}
            </button>
            <span aria-hidden="true" className="text-[10px] text-[var(--ink-muted)] opacity-50 sm:text-xs">
              /
            </span>
            <button
              type="button"
              onClick={() => onToggleLocale('pt')}
              aria-pressed={locale === 'pt'}
              className={`min-h-[40px] min-w-[30px] shrink-0 cursor-pointer px-1 font-mono-label text-[10px] tracking-[0.12em] whitespace-nowrap transition-colors sm:min-w-[36px] sm:px-2 sm:text-[11px] sm:tracking-[0.14em] ${
                locale === 'pt'
                  ? 'text-[var(--ink)] underline decoration-[#8E2233] decoration-[2px] underline-offset-4'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {copy.nav.langPtLabel}
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? copy.nav.themeToLightAria : copy.nav.themeToDarkAria}
            title={isDark ? copy.nav.themeToLightAria : copy.nav.themeToDarkAria}
            className="flex min-h-[40px] min-w-[36px] shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap px-1 text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)] sm:min-w-[40px] sm:px-2"
          >
            {isDark ? <Sun className="h-4 w-4" strokeWidth={1.6} /> : <Moon className="h-4 w-4" strokeWidth={1.6} />}
            <span className="hidden font-mono-label text-[11px] tracking-[0.12em] sm:inline">
              {isDark ? copy.nav.themeLightShort : copy.nav.themeDarkShort}
            </span>
          </button>

          <a
            href="#acompanhar"
            aria-label={copy.nav.followPreview}
            className="inline-flex min-h-[38px] shrink-0 items-center whitespace-nowrap bg-[#8E2233] px-3 py-1.5 font-body text-[11px] font-medium tracking-[0.01em] text-[#EDE6DA] transition-colors duration-200 hover:bg-[#A62A3E] sm:min-h-[40px] sm:px-4 sm:py-2 sm:text-[12px]"
          >
            <span className="md:hidden">{copy.nav.followShort}</span>
            <span className="hidden md:inline">{copy.nav.followPreview}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
