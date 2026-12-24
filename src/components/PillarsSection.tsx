import {type SiteCopy} from '../data/content';
import {
  CoordinationArtwork,
  EvolutionArtwork,
  GovernanceArtwork,
  MemoryArtwork,
} from './PillarArtworks';

interface PillarsSectionProps {
  copy: SiteCopy;
}

const ARTWORKS = [
  MemoryArtwork,
  CoordinationArtwork,
  GovernanceArtwork,
  EvolutionArtwork,
];

const BAND_COLORS = [
  'var(--bg)',
  'var(--surface)',
  'var(--bg-deep)',
  'var(--surface-alt)',
];

export function PillarsSection({copy}: PillarsSectionProps) {
  return (
    <section id="pilares" className="relative w-full bg-[var(--bg)]">
      <div className="relative">
        {copy.pillars.items.map((pillar, index) => {
          const Artwork = ARTWORKS[index] ?? MemoryArtwork;
          const isEven = index % 2 === 1;

          return (
            <article
              key={pillar.id}
              className="relative w-full transition-colors duration-300"
              style={{
                backgroundColor: BAND_COLORS[index % BAND_COLORS.length],
              }}
            >
              <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-8 px-5 py-16 sm:gap-10 sm:py-20 md:px-10 md:py-28 lg:grid-cols-12 lg:gap-16 lg:px-16">
                <div
                  className={`lg:col-span-6 ${
                    isEven ? 'lg:order-2 lg:pl-8' : 'lg:order-1 lg:pr-8'
                  }`}
                >
                  <h3 className="text-balance font-display text-[clamp(1.95rem,7.6vw,4.1rem)] font-medium leading-[1.04] tracking-[-0.02em] text-[var(--ink)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-5 max-w-[500px] font-body text-[15.5px] leading-[1.68] text-[var(--ink-secondary)] md:mt-6 md:text-[17px]">
                    {pillar.description}
                  </p>
                </div>

                <div
                  className={`lg:col-span-6 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="relative aspect-[16/10.5] w-full overflow-hidden bg-[#120A10]">
                    <Artwork alt={pillar.alt} />
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
