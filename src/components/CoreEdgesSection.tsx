import {useRef} from 'react';
import {type SiteCopy} from '../data/content';
import {useSectionViewportProgress} from '../hooks/useScrollHooks';
import {EvolithMark} from './EvolithMark';

interface CoreEdgesSectionProps {
  copy: SiteCopy;
  reducedMotion: boolean;
}

const NODE_ANGLES = [0, 60, 120, 180, 240, 300];

export function CoreEdgesSection({copy, reducedMotion}: CoreEdgesSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progress = useSectionViewportProgress(sectionRef);

  const radialScale = reducedMotion ? 1 : 1.07 - progress * 0.13;
  const orbitRotation = reducedMotion ? 0 : (progress - 0.5) * 28;
  const edgeOpacity = reducedMotion ? 0.45 : 0.24 + progress * 0.42;

  return (
    <section
      id="nucleo"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[var(--surface)] py-24 transition-colors duration-300 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="relative mx-auto aspect-square w-full max-w-[520px] bg-[#120A10] p-4 sm:p-6">
              <svg
                viewBox="0 0 460 460"
                className="h-full w-full"
                role="img"
                aria-label={`${copy.core.titleLead}${copy.core.titleItalic}`}
              >
                <defs>
                  <pattern
                    id="coreHatch"
                    width="8"
                    height="8"
                    patternUnits="userSpaceOnUse"
                    patternTransform="rotate(45)"
                  >
                    <line
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="8"
                      stroke="#8E2233"
                      strokeOpacity="0.18"
                      strokeWidth="0.8"
                    />
                  </pattern>
                </defs>

                <rect width="460" height="460" fill="#120A10" />

                {/* Corner registration ticks */}
                <g stroke="#EDE6DA" strokeOpacity="0.24" strokeWidth="0.9">
                  <path d="M18 32 V18 H32" fill="none" />
                  <path d="M442 32 V18 H428" fill="none" />
                  <path d="M18 428 V442 H32" fill="none" />
                  <path d="M442 428 V442 H428" fill="none" />
                </g>

                {/* Hatched central disc framing the native core */}
                <circle cx="230" cy="230" r="102" fill="url(#coreHatch)" stroke="#8E2233" strokeOpacity="0.65" strokeWidth="1.2" />
                <circle
                  cx="230"
                  cy="230"
                  r="128"
                  fill="none"
                  stroke="#EDE6DA"
                  strokeOpacity="0.14"
                  strokeWidth="0.8"
                  strokeDasharray="2 6"
                />

                <g
                  className="will-change-transform"
                  style={{
                    transformOrigin: '230px 230px',
                    transform: `rotate(${orbitRotation.toFixed(2)}deg) scale(${radialScale.toFixed(3)})`,
                  }}
                >
                  <circle
                    cx="230"
                    cy="230"
                    r={162}
                    fill="none"
                    stroke="#EDE6DA"
                    strokeOpacity="0.24"
                    strokeWidth="0.9"
                  />

                  {NODE_ANGLES.map((deg) => {
                    const angle = (deg - 90) * (Math.PI / 180);
                    const outerR = 162;
                    const x = 230 + Math.cos(angle) * outerR;
                    const y = 230 + Math.sin(angle) * outerR;
                    const innerX = 230 + Math.cos(angle) * 74;
                    const innerY = 230 + Math.sin(angle) * 74;

                    return (
                      <g key={deg}>
                        <line
                          x1={innerX}
                          y1={innerY}
                          x2={x}
                          y2={y}
                          stroke="#EDE6DA"
                          strokeOpacity={edgeOpacity}
                          strokeWidth="0.9"
                          strokeDasharray="3 4"
                        />
                        <polygon
                          points={`${x},${y - 7.5} ${x + 7.5},${y} ${x},${y + 7.5} ${x - 7.5},${y}`}
                          fill="#120A10"
                          stroke="#EDE6DA"
                          strokeOpacity="0.88"
                          strokeWidth="1.1"
                        />
                        <circle cx={x} cy={y} r="2" fill="#8E2233" />
                      </g>
                    );
                  })}
                </g>
              </svg>

              {/* Central mark wired to the single swap config in src/config/brand.ts */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className={reducedMotion ? '' : 'core-breathe'}>
                  <EvolithMark size={94} tone="dark" />
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6 lg:pl-8">
            <h2 className="text-balance font-display text-[clamp(2.2rem,8.5vw,4.7rem)] font-medium leading-[1.02] tracking-[-0.02em] text-[var(--ink)]">
              {copy.core.titleLead}
              <em className="italic font-normal">{copy.core.titleItalic}</em>
            </h2>
            <p className="mt-7 max-w-[540px] font-body text-[16px] leading-[1.7] text-[var(--ink-secondary)] md:text-[17px]">
              {copy.core.body}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
