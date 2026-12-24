import {EvolithMark} from './EvolithMark';

interface ArtworkProps {
  alt: string;
}

/**
 * Shared corner registration ticks keeping all four pillar plates visually unified
 * as refined technical drafting / engraving sheets.
 */
function PlateFrame() {
  return (
    <g stroke="#EDE6DA" strokeOpacity="0.24" strokeWidth="0.9">
      <path d="M22 36 V22 H36" fill="none" />
      <path d="M618 36 V22 H604" fill="none" />
      <path d="M22 384 V398 H36" fill="none" />
      <path d="M618 384 V398 H604" fill="none" />
    </g>
  );
}

export function MemoryArtwork({alt}: ArtworkProps) {
  return (
    <svg
      viewBox="0 0 640 420"
      className="h-full w-full object-cover"
      role="img"
      aria-label={alt}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern
          id="memHatch"
          width="7"
          height="7"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-40)"
        >
          <line x1="0" y1="0" x2="0" y2="7" stroke="#EDE6DA" strokeOpacity="0.14" strokeWidth="0.7" />
        </pattern>
      </defs>

      <rect width="640" height="420" fill="#120A10" />
      <PlateFrame />

      {/* Horizontal drafting datum lines */}
      {[86, 134, 182, 230, 278, 324].map((y) => (
        <line
          key={`datum-${y}`}
          x1="44"
          y1={y}
          x2="596"
          y2={y}
          stroke="#EDE6DA"
          strokeOpacity="0.08"
          strokeWidth="0.8"
          strokeDasharray="2 6"
        />
      ))}

      {/* Architectural memory strata columns drawn as flat elevation blocks */}
      {[70, 175, 280, 385, 490].map((x, colIdx) => (
        <g key={x}>
          <rect
            x={x}
            y="48"
            width="80"
            height="300"
            fill="#1B1018"
            stroke="#EDE6DA"
            strokeOpacity={colIdx === 2 ? 0.56 : 0.26}
            strokeWidth="0.9"
          />
          <rect x={x + 62} y="48" width="18" height="300" fill="url(#memHatch)" />

          {[86, 134, 182, 230, 278, 324].map((y, rowIdx) => {
            const retained = (colIdx + rowIdx) % 3 === 0 || (colIdx === 2 && rowIdx < 4);
            const isCrimson = colIdx === 2 && rowIdx === 2;
            return (
              <g key={y}>
                <rect
                  x={x + 12}
                  y={y - 3}
                  width={retained ? 44 : 26}
                  height="6"
                  fill={isCrimson ? '#8E2233' : '#EDE6DA'}
                  fillOpacity={isCrimson ? 1 : retained ? 0.82 : 0.16}
                />
                {isCrimson && (
                  <rect
                    x={x + 10}
                    y={y - 5}
                    width="48"
                    height="10"
                    fill="none"
                    stroke="#A62A3E"
                    strokeWidth="0.9"
                  />
                )}
              </g>
            );
          })}
        </g>
      ))}

      {/* Linking registration line tracing a retained decision across columns */}
      <polyline
        points="126,182 231,182 336,182 441,134 546,134"
        fill="none"
        stroke="#8E2233"
        strokeOpacity="0.65"
        strokeWidth="1"
        strokeDasharray="3 4"
      />

      <line x1="44" y1="348" x2="596" y2="348" stroke="#EDE6DA" strokeOpacity="0.34" strokeWidth="1" />
      {[362, 372, 382].map((y, idx) => (
        <line
          key={y}
          x1={70 + idx * 18}
          y1={y}
          x2={570 - idx * 18}
          y2={y}
          stroke={idx === 1 ? '#8E2233' : '#EDE6DA'}
          strokeOpacity={idx === 1 ? 0.55 : 0.18}
          strokeWidth="0.8"
        />
      ))}
    </svg>
  );
}

export function CoordinationArtwork({alt}: ArtworkProps) {
  return (
    <svg
      viewBox="0 0 640 420"
      className="h-full w-full object-cover"
      role="img"
      aria-label={alt}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern
          id="coordHatch"
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(42)"
        >
          <line x1="0" y1="0" x2="0" y2="8" stroke="#EDE6DA" strokeOpacity="0.16" strokeWidth="0.8" />
        </pattern>
      </defs>

      <rect width="640" height="420" fill="#120A10" />
      <PlateFrame />

      {/* Central vertical axis and dashed compass rings */}
      <line x1="320" y1="36" x2="320" y2="384" stroke="#EDE6DA" strokeOpacity="0.16" strokeWidth="0.9" strokeDasharray="3 6" />
      <circle cx="320" cy="210" r="158" fill="none" stroke="#EDE6DA" strokeOpacity="0.12" strokeWidth="0.9" strokeDasharray="3 6" />
      <circle cx="320" cy="210" r="112" fill="none" stroke="#8E2233" strokeOpacity="0.34" strokeWidth="0.9" />

      {/* Four aligned horizontal strata coordinated cleanly around the center axis */}
      {[96, 152, 208, 264].map((y, idx) => {
        const width = 416 - idx * 42;
        const x = (640 - width) / 2;
        const isCrimson = idx === 1;
        return (
          <g key={y}>
            <rect
              x={x}
              y={y}
              width={width}
              height="32"
              fill="#1B1018"
              stroke={isCrimson ? '#A62A3E' : '#EDE6DA'}
              strokeOpacity={isCrimson ? 0.92 : 0.62}
              strokeWidth="1"
            />
            <rect x={x + width - 54} y={y} width="54" height="32" fill="url(#coordHatch)" />
            {/* Side drafting alignment pins */}
            <line
              x1={x - 24}
              y1={y + 16}
              x2={x}
              y2={y + 16}
              stroke={isCrimson ? '#A62A3E' : '#EDE6DA'}
              strokeOpacity="0.45"
              strokeWidth="0.9"
            />
            <line
              x1={x + width}
              y1={y + 16}
              x2={x + width + 24}
              y2={y + 16}
              stroke={isCrimson ? '#A62A3E' : '#EDE6DA'}
              strokeOpacity="0.45"
              strokeWidth="0.9"
            />
            <circle cx={x - 28} cy={y + 16} r="3" fill={isCrimson ? '#A62A3E' : '#EDE6DA'} />
            <circle cx={x + width + 28} cy={y + 16} r="3" fill={isCrimson ? '#A62A3E' : '#EDE6DA'} />
          </g>
        );
      })}

      {/* Flat ground datum rule without water reflection */}
      <line x1="68" y1="336" x2="572" y2="336" stroke="#EDE6DA" strokeOpacity="0.32" strokeWidth="1" />
      <line x1="160" y1="348" x2="480" y2="348" stroke="#8E2233" strokeOpacity="0.48" strokeWidth="0.9" />
      <line x1="210" y1="360" x2="430" y2="360" stroke="#EDE6DA" strokeOpacity="0.18" strokeWidth="0.8" />
    </svg>
  );
}

export function GovernanceArtwork({alt}: ArtworkProps) {
  return (
    <svg
      viewBox="0 0 640 420"
      className="h-full w-full object-cover"
      role="img"
      aria-label={alt}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern
          id="govHatch"
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-45)"
        >
          <line x1="0" y1="0" x2="0" y2="8" stroke="#EDE6DA" strokeOpacity="0.14" strokeWidth="0.8" />
        </pattern>
        <pattern
          id="govHatchCross"
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <path d="M0 10 L10 0 M-2 2 L2 -2 M8 12 L12 8" stroke="#8E2233" strokeOpacity="0.22" strokeWidth="0.8" />
        </pattern>
      </defs>

      <rect width="640" height="420" fill="#120A10" />
      <PlateFrame />

      {/* Two flat drawn boundary piers framing the governed aperture */}
      <rect x="64" y="54" width="218" height="288" fill="#1B1018" stroke="#EDE6DA" strokeOpacity="0.45" strokeWidth="1" />
      <rect x="64" y="54" width="218" height="288" fill="url(#govHatch)" />

      <rect x="358" y="54" width="218" height="288" fill="#1B1018" stroke="#EDE6DA" strokeOpacity="0.45" strokeWidth="1" />
      <rect x="358" y="54" width="218" height="288" fill="url(#govHatch)" />

      {/* Top lintel beam drawn flat */}
      <rect x="190" y="34" width="260" height="28" fill="#160D14" stroke="#EDE6DA" strokeOpacity="0.62" strokeWidth="1" />
      <line x1="282" y1="62" x2="282" y2="342" stroke="#EDE6DA" strokeOpacity="0.92" strokeWidth="1.4" />
      <line x1="358" y1="62" x2="358" y2="342" stroke="#8E2233" strokeOpacity="0.92" strokeWidth="1.4" />

      {/* Controlled corridor hatch lines inside the aperture */}
      <rect x="282" y="62" width="76" height="280" fill="url(#govHatchCross)" />
      {[110, 168, 226, 284].map((y) => (
        <line
          key={`rule-${y}`}
          x1="282"
          y1={y}
          x2="358"
          y2={y}
          stroke="#EDE6DA"
          strokeOpacity="0.32"
          strokeWidth="0.9"
          strokeDasharray="3 3"
        />
      ))}

      {/* Precision aperture arc above and threshold ticks below */}
      <path d="M 250 116 A 70 70 0 0 1 390 116" fill="none" stroke="#8E2233" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="3 5" />
      <polygon
        points="282,342 358,342 426,386 214,386"
        fill="none"
        stroke="#EDE6DA"
        strokeOpacity="0.36"
        strokeWidth="0.9"
        strokeDasharray="3 5"
      />
      <line x1="44" y1="342" x2="596" y2="342" stroke="#EDE6DA" strokeOpacity="0.4" strokeWidth="1" />
      <line x1="282" y1="342" x2="358" y2="342" stroke="#8E2233" strokeWidth="2" />
    </svg>
  );
}

export function EvolutionArtwork({alt}: ArtworkProps) {
  return (
    <div className="relative h-full w-full bg-[#120A10]">
      <svg
        viewBox="0 0 640 420"
        className="h-full w-full object-cover"
        role="img"
        aria-label={alt}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern
            id="evoDots"
            width="10"
            height="10"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="5" cy="5" r="0.55" fill="#EDE6DA" fillOpacity="0.1" />
          </pattern>
        </defs>

        <rect width="640" height="420" fill="#120A10" />
        <rect width="640" height="420" fill="url(#evoDots)" />
        <PlateFrame />

        {/* Crosshair drafting axes */}
        <line x1="320" y1="30" x2="320" y2="390" stroke="#EDE6DA" strokeOpacity="0.12" strokeWidth="0.8" />
        <line x1="60" y1="210" x2="580" y2="210" stroke="#EDE6DA" strokeOpacity="0.12" strokeWidth="0.8" />

        {/* Concentric engraved growth rings expanding evenly around the central mark slot */}
        {[196, 158, 122, 88].map((r, idx) => (
          <circle
            key={r}
            cx="320"
            cy="210"
            r={r}
            fill="none"
            stroke={idx === 3 ? '#A62A3E' : idx === 1 ? '#8E2233' : '#EDE6DA'}
            strokeOpacity={idx === 3 ? 0.85 : 0.2 + idx * 0.14}
            strokeWidth={idx === 3 ? 1.3 : 0.9}
            strokeDasharray={idx === 0 || idx === 2 ? '3 6' : undefined}
          />
        ))}

        {/* Radial compass ticks marking progressive iteration steps */}
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const isMajor = deg % 90 === 0;
          const inner = isMajor ? 148 : 153;
          const outer = isMajor ? 168 : 163;
          return (
            <line
              key={deg}
              x1={320 + Math.cos(rad) * inner}
              y1={210 + Math.sin(rad) * inner}
              x2={320 + Math.cos(rad) * outer}
              y2={210 + Math.sin(rad) * outer}
              stroke={isMajor ? '#A62A3E' : '#EDE6DA'}
              strokeOpacity={isMajor ? 0.78 : 0.28}
              strokeWidth="1"
            />
          );
        })}

        {/* Outer spiral arc suggesting iterative continuation */}
        <path
          d="M 320 122 A 88 88 0 0 1 408 210 A 122 122 0 0 1 286 326"
          fill="none"
          stroke="#8E2233"
          strokeOpacity="0.65"
          strokeWidth="1.2"
        />
      </svg>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <EvolithMark size={92} />
      </div>
    </div>
  );
}
