import {useState} from 'react';
import {type SiteCopy} from '../data/content';
import {getSpectrumMetrics} from '../utils/logic';
import {EvolithMark} from './EvolithMark';

interface ModelSpectrumSectionProps {
  copy: SiteCopy;
  reducedMotion: boolean;
}

export function ModelSpectrumSection({
  copy,
  reducedMotion,
}: ModelSpectrumSectionProps) {
  const [sliderValue, setSliderValue] = useState(50);
  const metrics = getSpectrumMetrics(sliderValue);
  const transition = 'none';
  const symbolScale = (metrics.apertureRadius / 88).toFixed(3);

  return (
    <section
      id="modelos"
      className="relative w-full overflow-hidden bg-[var(--bg)] py-24 transition-colors duration-300 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <h2 className="text-balance font-display text-[clamp(2.2rem,8.5vw,4.7rem)] font-medium leading-[1.02] tracking-[-0.02em] text-[var(--ink)]">
              {copy.models.titleLead}
              <em className="italic font-normal">{copy.models.titleItalic}</em>
            </h2>
            <p className="mt-6 max-w-[540px] font-body text-[15.5px] leading-[1.68] text-[var(--ink-secondary)] md:mt-7 md:text-[17px]">
              {copy.models.body}
            </p>

            <div className="mt-10 max-w-[520px] md:mt-12">
              <label htmlFor="model-spectrum-range" className="sr-only">
                {copy.models.sliderAria}
              </label>
              <input
                id="model-spectrum-range"
                type="range"
                min={0}
                max={100}
                step={1}
                value={sliderValue}
                onChange={(event) => {
                  setSliderValue(Number(event.target.value));
                }}
                aria-label={copy.models.sliderAria}
                aria-valuetext={
                  metrics.bucket === 'frontier'
                    ? copy.models.ariaValueLeft
                    : metrics.bucket === 'open'
                      ? copy.models.ariaValueRight
                      : copy.models.ariaValueMiddle
                }
                className="evolith-range"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative mx-auto aspect-square w-full max-w-[540px] overflow-hidden bg-[#120A10]">
              <svg
                viewBox="0 0 440 440"
                className="h-full w-full"
                role="img"
                aria-label={`${copy.models.titleLead}${copy.models.titleItalic}`}
              >
                <defs>
                  <pattern
                    id="spectrumHatch"
                    width="8"
                    height="8"
                    patternUnits="userSpaceOnUse"
                    patternTransform="rotate(-45)"
                  >
                    <line
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="8"
                      stroke="#EDE6DA"
                      strokeOpacity="0.1"
                      strokeWidth="0.7"
                    />
                  </pattern>
                </defs>

                <rect width="440" height="440" fill="#120A10" />

                {/* Corner drafting ticks */}
                <g stroke="#EDE6DA" strokeOpacity="0.24" strokeWidth="0.9">
                  <path d="M22 36 V22 H36" fill="none" />
                  <path d="M418 36 V22 H404" fill="none" />
                  <path d="M22 404 V418 H36" fill="none" />
                  <path d="M418 404 V418 H404" fill="none" />
                </g>

                {/* Crosshair construction axes */}
                <line x1="220" y1="30" x2="220" y2="410" stroke="#EDE6DA" strokeOpacity="0.1" strokeWidth="0.8" />
                <line x1="30" y1="220" x2="410" y2="220" stroke="#EDE6DA" strokeOpacity="0.1" strokeWidth="0.8" />

                {/* Hatched technical horizon band replacing glossy reflection */}
                <rect x="30" y="346" width="380" height="36" fill="url(#spectrumHatch)" />
                <line x1="30" y1="346" x2="410" y2="346" stroke="#EDE6DA" strokeOpacity="0.22" strokeWidth="0.8" />
                <line
                  x1={220 - metrics.apertureRadius * 1.15}
                  y1="346"
                  x2={220 + metrics.apertureRadius * 1.15}
                  y2="346"
                  stroke="#8E2233"
                  strokeWidth="1.6"
                  style={{transition}}
                />

                {/* Flat crimson ring scaling gently across the spectrum */}
                <circle
                  cx="220"
                  cy="220"
                  r={metrics.apertureRadius * 1.28}
                  fill="none"
                  stroke="#8E2233"
                  strokeOpacity={0.55 + metrics.horizonGlow * 0.35}
                  strokeWidth="1.2"
                  style={{transition}}
                />

                <circle
                  cx="220"
                  cy="220"
                  r={metrics.orbitSpread}
                  fill="none"
                  stroke="#EDE6DA"
                  strokeOpacity={0.22 + metrics.normalized * 0.34}
                  strokeWidth="1"
                  style={{transition}}
                />
                <circle
                  cx="220"
                  cy="220"
                  r={metrics.orbitSpread + 28}
                  fill="none"
                  stroke="#EDE6DA"
                  strokeOpacity="0.18"
                  strokeWidth="0.8"
                  strokeDasharray="3 7"
                  style={{transition}}
                />

                {/* Structured drafting frame growing stronger toward open weights */}
                <g opacity={metrics.structureOpacity} style={{transition}}>
                  <rect
                    x={220 - 118}
                    y={220 - 118}
                    width={236}
                    height={236}
                    fill="none"
                    stroke="#EDE6DA"
                    strokeOpacity="0.26"
                    strokeWidth="0.9"
                  />
                  <rect
                    x={220 - 144}
                    y={220 - 144}
                    width={288}
                    height={288}
                    fill="none"
                    stroke="#8E2233"
                    strokeOpacity="0.46"
                    strokeWidth="0.9"
                    strokeDasharray="4 4"
                  />
                </g>

                {[0, 90, 180, 270].map((angle) => {
                  const rad = (angle * Math.PI) / 180;
                  const dist = metrics.orbitSpread;
                  return (
                    <circle
                      key={angle}
                      cx={220 + Math.cos(rad) * dist}
                      cy={220 + Math.sin(rad) * dist}
                      r={3.5}
                      fill="#120A10"
                      stroke="#EDE6DA"
                      strokeOpacity={0.7 + metrics.normalized * 0.25}
                      strokeWidth="1.2"
                      style={{transition}}
                    />
                  );
                })}
              </svg>

              {/* Central brand mark wired to the single swap config in src/config/brand.ts */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div
                  className="will-change-transform"
                  style={{
                    transform: `scale(${symbolScale})`,
                    transition,
                  }}
                >
                  <EvolithMark size={156} tone="dark" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
