import {useEffect, useState} from 'react';
import {ClosingFooter} from './components/ClosingFooter';
import {CoreEdgesSection} from './components/CoreEdgesSection';
import {DevelopmentNote} from './components/DevelopmentNote';
import {DomainsSection} from './components/DomainsSection';
import {FaqSection} from './components/FaqSection';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {ManifestoSection} from './components/ManifestoSection';
import {ModelSpectrumSection} from './components/ModelSpectrumSection';
import {MonolithProgress} from './components/MonolithProgress';
import {PillarsSection} from './components/PillarsSection';
import {
  getActiveAppleTouchIconSrc,
  getActiveFaviconSrc,
} from './config/brand';
import {SITE_COPY, type Locale} from './data/content';
import {usePageScrollProgress, usePrefersReducedMotion} from './hooks/useScrollHooks';

export default function App() {
  const [locale, setLocale] = useState<Locale>('en');
  const [isDark, setIsDark] = useState(true);
  const reducedMotion = usePrefersReducedMotion();
  const {progress, scrollY} = usePageScrollProgress();

  const copy = SITE_COPY[locale];

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#120A10' : '#EDE6DA');
    }
    const faviconSrc = getActiveFaviconSrc(isDark);
    const iconLink = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (iconLink) {
      iconLink.href = faviconSrc;
      iconLink.type = faviconSrc.endsWith('.svg') ? 'image/svg+xml' : 'image/png';
    }
  }, [isDark]);

  useEffect(() => {
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en';
    document.title = copy.metaTitle;
  }, [locale, copy.metaTitle]);

  useEffect(() => {
    const appleSrc = getActiveAppleTouchIconSrc();
    const appleLink = document.querySelector<HTMLLinkElement>('link[rel="apple-touch-icon"]');
    if (appleLink) {
      appleLink.href = appleSrc;
    }
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <Header
        copy={copy}
        locale={locale}
        isDark={isDark}
        scrolled={scrollY > 36}
        onToggleLocale={setLocale}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main>
        <HeroSection copy={copy} scrollY={scrollY} reducedMotion={reducedMotion} />
        <ManifestoSection copy={copy} reducedMotion={reducedMotion} />
        <DomainsSection copy={copy} reducedMotion={reducedMotion} />
        <ModelSpectrumSection copy={copy} reducedMotion={reducedMotion} />
        <CoreEdgesSection copy={copy} reducedMotion={reducedMotion} />
        <PillarsSection copy={copy} />
        <DevelopmentNote copy={copy} />
        <FaqSection copy={copy} />
        <ClosingFooter copy={copy} isDark={isDark} reducedMotion={reducedMotion} />
      </main>

      <MonolithProgress
        progress={progress}
        copy={copy}
        isDark={isDark}
        reducedMotion={reducedMotion}
      />
    </div>
  );
}
