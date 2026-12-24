import {useRef} from 'react';
import {ASSETS, type SiteCopy} from '../data/content';
import {useElementScrollProgress} from '../hooks/useScrollHooks';
import {getManifestoStepOpacities} from '../utils/logic';

interface ManifestoSectionProps {
  copy: SiteCopy;
  reducedMotion: boolean;
}

export function ManifestoSection({copy, reducedMotion}: ManifestoSectionProps) {
  const wrapperRef = useRef<HTMLElement | null>(null);
  const progress = useElementScrollProgress(wrapperRef);
  const opacities = getManifestoStepOpacities(
    progress,
    copy.manifesto.lines.length,
    reducedMotion
  );

  return (
    <section
      id="manifesto"
      ref={wrapperRef}
      className="relative w-full bg-[var(--bg)]"
      style={{height: reducedMotion ? 'auto' : '210vh'}}
    >
      <div
        className={`${
          reducedMotion ? 'relative py-24 md:py-36' : 'sticky top-0 flex min-h-[100svh] items-center'
        } w-full bg-[var(--bg-deep)] transition-colors duration-300`}
      >
        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-8 px-5 pt-20 pb-12 md:gap-10 md:px-10 md:py-20 lg:grid-cols-12 lg:gap-16 lg:px-16">
          <div className="space-y-3.5 md:space-y-7 lg:col-span-7">
            {copy.manifesto.lines.map((line, index) => {
              const opacity = opacities[index] ?? 1;
              const isFinal = index === copy.manifesto.lines.length - 1;
              const yOffset = reducedMotion ? 0 : (1 - opacity) * 18;

              return (
                <p
                  key={line}
                  className={`font-display leading-[1.08] tracking-[-0.015em] ${
                    isFinal
                      ? 'text-[clamp(2rem,8vw,4.7rem)] italic font-medium text-[var(--ink)]'
                      : 'text-[clamp(1.6rem,6.5vw,3.7rem)] font-normal text-[var(--ink)]'
                  }`}
                  style={{
                    opacity,
                    transform: `translate3d(0, ${yOffset.toFixed(2)}px, 0)`,
                    willChange: reducedMotion ? 'auto' : 'opacity, transform',
                  }}
                >
                  {line}
                </p>
              );
            })}
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-[16/10] w-full overflow-hidden bg-[#120A10]">
              <img
                src={ASSETS.flowArt}
                alt={copy.manifesto.coverAlt}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full scale-[1.09] object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
