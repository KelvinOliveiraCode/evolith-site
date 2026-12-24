export type SpectrumBucket = 'frontier' | 'balanced' | 'open';

export interface SpectrumMetrics {
  bucket: SpectrumBucket;
  normalized: number;
  apertureRadius: number;
  orbitSpread: number;
  strataGap: number;
  structureOpacity: number;
  horizonGlow: number;
}

export function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value));
}

export function validateEmail(raw: string): 'ok' | 'empty' | 'invalid' {
  const trimmed = raw.trim();
  if (!trimmed) {
    return 'empty';
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  return emailPattern.test(trimmed) ? 'ok' : 'invalid';
}

export function getSpectrumMetrics(sliderValue: number): SpectrumMetrics {
  const clamped = clamp(sliderValue, 0, 100);
  const normalized = clamped / 100;

  let bucket: SpectrumBucket = 'balanced';
  if (clamped < 34) {
    bucket = 'frontier';
  } else if (clamped > 66) {
    bucket = 'open';
  }

  return {
    bucket,
    normalized,
    // Frontier opens a wider contemplative horizon; open weights tightens structural scaffolding
    apertureRadius: 74 + (1 - normalized) * 28,
    orbitSpread: 112 + (1 - normalized) * 34,
    strataGap: 14 + (1 - normalized) * 6,
    structureOpacity: 0.25 + normalized * 0.65,
    horizonGlow: 0.28 + (1 - normalized) * 0.34,
  };
}

export function getActiveStrataCount(scrollProgress: number): number {
  const p = clamp(scrollProgress, 0, 1);
  if (p < 0.08) return 1;
  if (p < 0.38) return 2;
  if (p < 0.72) return 3;
  return 4;
}

export function getManifestoStepOpacities(
  progress: number,
  totalSteps: number,
  reducedMotion: boolean
): number[] {
  if (reducedMotion || totalSteps <= 0) {
    return Array.from({length: Math.max(totalSteps, 0)}, () => 1);
  }

  const p = clamp(progress, 0, 1);
  const segment = 1 / totalSteps;

  return Array.from({length: totalSteps}, (_, index) => {
    const revealStart = index * segment * 0.85;
    const revealEnd = revealStart + segment * 0.55;
    if (p <= revealStart) {
      return index === 0 ? 0.35 : 0.14;
    }
    if (p >= revealEnd) {
      return 1;
    }
    const local = (p - revealStart) / Math.max(revealEnd - revealStart, 0.001);
    return 0.14 + local * 0.86;
  });
}

export function getHorizontalShiftPercent(
  progress: number,
  panelCount: number
): number {
  if (panelCount <= 1) return 0;
  const p = clamp(progress, 0, 1);
  if (p === 0) return 0;
  const maxShift = ((panelCount - 1) / panelCount) * 100;
  return -p * maxShift;
}

const DASH_REGEX = /[\u002D\u2010\u2011\u2012\u2013\u2014\u2015\u2212]/;

export function findDashViolations(
  value: unknown,
  path = 'root',
  skipKeys: Set<string> = new Set(['image', 'id'])
): string[] {
  const violations: string[] = [];

  if (typeof value === 'string') {
    if (DASH_REGEX.test(value)) {
      violations.push(`${path}: "${value}"`);
    }
    return violations;
  }

  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      violations.push(...findDashViolations(item, `${path}[${index}]`, skipKeys));
    });
    return violations;
  }

  if (value && typeof value === 'object') {
    Object.entries(value as Record<string, unknown>).forEach(([key, nested]) => {
      if (skipKeys.has(key)) return;
      violations.push(...findDashViolations(nested, `${path}.${key}`, skipKeys));
    });
  }

  return violations;
}
