import test from 'node:test';
import assert from 'node:assert/strict';
import {BRAND_LOGO} from '../config/brand';
import {ASSETS, SITE_COPY, SOCIAL_LINKS} from './content';
import {findDashViolations} from '../utils/logic';

const BANNED_PHRASES = [
  'revolucione',
  'desbloqueie o poder',
  'mergulhe',
  'jornada',
  'ecossistema robusto',
  'solução completa',
  'solucao completa',
  'de ponta',
  'elevando o padrão',
  'elevando o padrao',
  'unlock the power',
  'dive into',
  'robust ecosystem',
  'complete solution',
  'cutting edge',
];

function collectStrings(value: unknown, skipKeys = new Set(['image', 'id'])): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) {
    return value.flatMap((entry) => collectStrings(entry, skipKeys));
  }
  if (value && typeof value === 'object') {
    return Object.entries(value as Record<string, unknown>).flatMap(([k, v]) =>
      skipKeys.has(k) ? [] : collectStrings(v, skipKeys)
    );
  }
  return [];
}

test('zero dashes in all visible PT and EN strings', () => {
  const ptViolations = findDashViolations(SITE_COPY.pt, 'pt');
  const enViolations = findDashViolations(SITE_COPY.en, 'en');
  assert.deepEqual(
    [...ptViolations, ...enViolations],
    [],
    `Found forbidden dash characters:\n${[...ptViolations, ...enViolations].join('\n')}`
  );
});

test('central brand config exposes official Google Flow logo assets', () => {
  assert.equal(BRAND_LOGO.isProvisional, false);
  assert.equal(BRAND_LOGO.symbol, '/assets/flow-symbol-dark.png');
  assert.equal(BRAND_LOGO.symbolLight, '/assets/flow-symbol-light.png');
  assert.equal(BRAND_LOGO.lockupDark, '/assets/flow-lockup-dark.png');
  assert.equal(BRAND_LOGO.lockupLight, '/assets/flow-lockup-light.png');
  assert.equal(
    BRAND_LOGO.symbolSource,
    '/assets/aistudio/evolith-simbolo-oficial-flow_c72675ca.png'
  );
  assert.equal(
    BRAND_LOGO.lockupSource,
    '/assets/aistudio/evolith-lockup-oficial-flow_30ffada0.png'
  );
  assert.equal(BRAND_LOGO.favicon, '/assets/flow-symbol-dark.png');
  assert.equal(BRAND_LOGO.faviconLight, '/assets/flow-symbol-light.png');
  assert.equal(BRAND_LOGO.appleTouchIcon, '/assets/flow-symbol-dark.png');
});

test('all six diagrammatic plates plus official Flow artwork are mapped', () => {
  const entries = Object.entries(ASSETS);
  assert.equal(entries.length, 7);
  assert.equal(
    ASSETS.flowArt,
    '/assets/aistudio/evolith-arte-diagramatica-flow_cb8be471.jpg'
  );
  for (const [key, src] of entries) {
    if (key === 'flowArt') continue;
    assert.ok(
      src.startsWith('/src/assets/images/diagram_'),
      `Expected diagrammatic asset path for ${key}, got ${src}`
    );
  }
});

test('brand name is uppercase EVOLITH', () => {
  assert.equal(SITE_COPY.pt.brand, 'EVOLITH');
  assert.equal(SITE_COPY.en.brand, 'EVOLITH');
});

test('zero banned AI slop phrases across PT and EN copy', () => {
  const allText = [...collectStrings(SITE_COPY.pt), ...collectStrings(SITE_COPY.en)]
    .join(' ')
    .toLowerCase();

  for (const phrase of BANNED_PHRASES) {
    assert.equal(
      allText.includes(phrase),
      false,
      `Found banned phrase "${phrase}" in site copy`
    );
  }
});

test('PT and EN share exact structural parity for collections', () => {
  assert.equal(SITE_COPY.pt.manifesto.lines.length, SITE_COPY.en.manifesto.lines.length);
  assert.equal(SITE_COPY.pt.domains.items.length, 4);
  assert.equal(SITE_COPY.en.domains.items.length, 4);
  assert.equal(SITE_COPY.pt.pillars.items.length, 4);
  assert.equal(SITE_COPY.en.pillars.items.length, 4);
  assert.equal(SITE_COPY.pt.faq.items.length, 4);
  assert.equal(SITE_COPY.en.faq.items.length, 4);
});

test('required key statements are present verbatim', () => {
  assert.equal(
    SITE_COPY.pt.development.text,
    'O Evolith está sendo escrito em Rust. Em paralelo, uma versão experimental em Blood testa até onde esse desenho pode ir.'
  );
  assert.equal(
    SITE_COPY.en.development.text,
    'Evolith is being built in Rust. Alongside it, an experimental track in Blood tests how far a dedicated runtime can stretch.'
  );
  assert.equal(SITE_COPY.pt.closing.signature, 'Evolua a harness.');
  assert.equal(SITE_COPY.en.closing.signature, 'Evolve the harness.');
  assert.equal(SITE_COPY.pt.footer.credit, 'Criado por Kelvin Oliveira');
  assert.equal(SITE_COPY.en.footer.credit, 'Created by Kelvin Oliveira');
  assert.equal('leftStop' in SITE_COPY.en.models, false);
  assert.equal('rightStop' in SITE_COPY.en.models, false);
  assert.equal('leftStop' in SITE_COPY.pt.models, false);
  assert.equal('rightStop' in SITE_COPY.pt.models, false);
});

test('footer contact links point to exact requested destinations', () => {
  assert.equal(SOCIAL_LINKS.linkedin, 'https://www.linkedin.com/in/kelvin-oliveira-code');
  assert.equal(SOCIAL_LINKS.email, 'mailto:kelvinrebelosw@gmail.com');
  assert.equal(SOCIAL_LINKS.github, 'https://github.com/KelvinOliveiraCode');
  assert.equal(SOCIAL_LINKS.x, 'https://x.com/KelvinOlidev');
  assert.equal(SITE_COPY.en.footer.emailAria, 'Contact email');
  assert.equal(SITE_COPY.pt.footer.emailAria, 'Email de contato');
});
