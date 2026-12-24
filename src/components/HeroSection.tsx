import {ASSETS, type SiteCopy} from '../data/content';

interface HeroSectionProps {
  copy: SiteCopy;
  scrollY: number;
  reducedMotion: boolean;
}

export function HeroSection({copy, scrollY, reducedMotion}: HeroSectionProps) {
  const parallaxOffset = reducedMotion ? 0 : Math.min(scrollY * 0.14, 108);

  return (
    <section
      id="topo"
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-[var(--bg)] pt-28 pb-16 md:items-center md:pt-24 md:pb-20"
    >
      <div
        className="pointer-events-none absolute inset-x-0 -top-28 -bottom-6"
        style={{
          transform: `translate3d(0, ${parallaxOffset}px, 0)`,
          willChange: reducedMotion ? 'auto' : 'transform',
        }}
      >
        <img
          src={ASSETS.heroEclipse}
          alt={copy.hero.imageAlt}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-[24%_40%] md:object-[left_center]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[#120A10]/28 mix-blend-color" />
      </div>

      {/* Desktop horizontal scrim keeping the left monolith and crimson eclipse unobstructed */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{background: 'var(--scrim-hero)'}}
      />
      {/* Mobile vertical scrim for clear contrast below the eclipse art */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 block md:hidden"
        style={{background: 'var(--scrim-hero-mobile)'}}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44"
        style={{background: 'var(--scrim-bottom)'}}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-16">
        <div className="max-w-[660px] md:ml-auto">
          <p className="hero-stratum-1 font-body text-[13.5px] font-medium tracking-[0.01em] text-[#8E2233] dark:text-[#B9A7AC] sm:text-[14px]">
            {copy.hero.kicker}
          </p>

          <h1 className="hero-stratum-2 text-balance font-display mt-5 text-[clamp(2.35rem,9.2vw,5.6rem)] font-medium leading-[0.99] tracking-[-0.02em] text-[var(--ink)] md:mt-6">
            {copy.hero.titleLead}
            <em className="italic font-normal text-[var(--ink)]">{copy.hero.titleItalic}</em>
            {copy.hero.titleRest}
            <em className="italic font-normal text-[var(--ink)]">{copy.hero.titleFinalItalic}</em>
          </h1>

          <p className="hero-stratum-3 mt-6 max-w-[520px] font-body text-[15.5px] leading-[1.68] text-[var(--ink-secondary)] md:mt-8 md:text-[18px]">
            {copy.hero.body}
          </p>

          <div className="hero-stratum-4 mt-8 md:mt-10">
            <a
              href="#acompanhar"
              className="inline-flex min-h-[48px] w-full items-center justify-center bg-[#8E2233] px-8 py-3 font-body text-[14px] font-medium tracking-[0.02em] text-[#EDE6DA] transition-colors duration-200 hover:bg-[#A62A3E] sm:w-auto"
            >
              {copy.hero.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
