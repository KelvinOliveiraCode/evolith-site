import {useRef} from 'react';
import {type SiteCopy} from '../data/content';
import {useElementScrollProgress} from '../hooks/useScrollHooks';
import {clamp, getHorizontalShiftPercent} from '../utils/logic';

interface DomainsSectionProps {
  copy: SiteCopy;
  reducedMotion: boolean;
}

export function DomainsSection({copy, reducedMotion}: DomainsSectionProps) {
  const trackWrapperRef = useRef<HTMLDivElement | null>(null);
  const progress = useElementScrollProgress(trackWrapperRef);
  const items = copy.domains.items;
  const trackProgress = clamp((progress - 0.06) / 0.88, 0, 1);
  const shiftPercent = getHorizontalShiftPercent(trackProgress, items.length);

  return (
    <section
      id="dominios"
      className="relative w-full bg-[var(--surface)] transition-colors duration-300"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none h-16 w-full bg-[var(--bg-deep)] md:h-24"
        style={{
          clipPath: 'polygon(0 0, 100% 0, 100% 24%, 0 100%)',
        }}
      />

      <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-12 md:px-10 md:pt-24 lg:px-16">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <h2 className="text-balance font-display text-[clamp(2.2rem,8.5vw,4.7rem)] font-medium leading-[1.02] tracking-[-0.02em] text-[var(--ink)] lg:col-span-7">
            {copy.domains.titleLead}
            <em className="italic font-normal">{copy.domains.titleItalic}</em>
          </h2>
          <p className="max-w-[460px] font-body text-[16px] leading-[1.7] text-[var(--ink-secondary)] lg:col-span-5 lg:justify-self-end">
            {copy.domains.body}
          </p>
        </div>
      </div>

      {!reducedMotion && (
        <div
          ref={trackWrapperRef}
          className="relative hidden md:block"
          style={{height: `${items.length * 86}vh`}}
        >
          <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-center overflow-hidden">
            <div
              className="flex h-[74svh] will-change-transform"
              style={{
                width: `${items.length * 100}%`,
                transform: `translate3d(${shiftPercent.toFixed(3)}%, 0, 0)`,
              }}
            >
              {items.map((item, index) => {
                const panelCenter = index / Math.max(items.length - 1, 1);
                const imageShift = clamp((trackProgress - panelCenter) * 14, -4, 4);
                return (
                <article
                  key={item.id}
                  className="relative flex h-full shrink-0 items-end px-10 lg:px-16"
                  style={{width: `${100 / items.length}%`}}
                >
                  <div className="relative mx-auto flex h-full w-full max-w-[1380px] items-end overflow-hidden bg-[#120A10]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover will-change-transform"
                      style={{
                        transform: `translate3d(${imageShift.toFixed(2)}%, 0, 0) scale(1.08)`,
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(90deg, rgba(18,10,16,0.94) 0%, rgba(18,10,16,0.54) 44%, rgba(18,10,16,0.06) 100%), linear-gradient(0deg, rgba(18,10,16,0.82) 0%, rgba(18,10,16,0.04) 48%)',
                      }}
                    />
                    <div className="relative z-10 max-w-[620px] p-10 lg:p-14">
                      <h3 className="font-display text-[clamp(2.4rem,4.5vw,4.25rem)] font-medium leading-[1.03] text-[#EDE6DA]">
                        {item.title}
                      </h3>
                      <p className="mt-5 font-body text-[17px] leading-[1.7] text-[#B9A7AC]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <div
        className={`mx-auto max-w-[1440px] space-y-12 px-5 pb-20 md:px-10 md:pb-28 lg:px-16 ${
          reducedMotion ? 'block' : 'block md:hidden'
        }`}
      >
        {items.map((item) => (
          <article key={item.id} className="relative overflow-hidden bg-[#120A10]">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src={item.image}
                alt={item.alt}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(18,10,16,0.12) 0%, rgba(18,10,16,0.88) 100%)',
                }}
              />
            </div>
            <div className="relative -mt-10 bg-[#120A10] px-6 pt-6 pb-8">
              <h3 className="font-display text-[32px] font-medium leading-[1.08] text-[#EDE6DA]">
                {item.title}
              </h3>
              <p className="mt-4 font-body text-[15px] leading-[1.7] text-[#B9A7AC]">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
