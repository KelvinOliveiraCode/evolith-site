import test from 'node:test';
import assert from 'node:assert/strict';
import {
  findDashViolations,
  getActiveStrataCount,
  getHorizontalShiftPercent,
  getManifestoStepOpacities,
  getSpectrumMetrics,
  validateEmail,
} from './logic';

test('validateEmail rejects empty and invalid addresses and accepts valid ones', () => {
  assert.equal(validateEmail(''), 'empty');
  assert.equal(validateEmail('   '), 'empty');
  assert.equal(validateEmail('notanemail'), 'invalid');
  assert.equal(validateEmail('user@domain'), 'invalid');
  assert.equal(validateEmail('user@evolith.dev'), 'ok');
  assert.equal(validateEmail('  hello@evolith.ai  '), 'ok');
});

test('getSpectrumMetrics classifies frontier, balanced, and open extremes smoothly', () => {
  const frontier = getSpectrumMetrics(0);
  const balanced = getSpectrumMetrics(50);
  const open = getSpectrumMetrics(100);

  assert.equal(frontier.bucket, 'frontier');
  assert.equal(balanced.bucket, 'balanced');
  assert.equal(open.bucket, 'open');

  assert.ok(frontier.apertureRadius > balanced.apertureRadius);
  assert.ok(balanced.apertureRadius > open.apertureRadius);
  assert.ok(open.structureOpacity > frontier.structureOpacity);
});

test('getActiveStrataCount grows monotonically from 1 to 4 across scroll', () => {
  assert.equal(getActiveStrataCount(0), 1);
  assert.equal(getActiveStrataCount(0.2), 2);
  assert.equal(getActiveStrataCount(0.55), 3);
  assert.equal(getActiveStrataCount(0.92), 4);
  assert.equal(getActiveStrataCount(1.5), 4);
});

test('getManifestoStepOpacities reveals lines progressively and stays opaque for reduced motion', () => {
  const reduced = getManifestoStepOpacities(0, 4, true);
  assert.deepEqual(reduced, [1, 1, 1, 1]);

  const start = getManifestoStepOpacities(0, 4, false);
  const end = getManifestoStepOpacities(1, 4, false);
  assert.ok(start[0] > start[3]);
  assert.deepEqual(end, [1, 1, 1, 1]);
});

test('getHorizontalShiftPercent shifts panels smoothly from 0 to -75% for 4 panels', () => {
  assert.equal(getHorizontalShiftPercent(0, 4), 0);
  assert.equal(getHorizontalShiftPercent(1, 4), -75);
  assert.equal(getHorizontalShiftPercent(0.5, 4), -37.5);
  assert.equal(getHorizontalShiftPercent(0.5, 1), 0);
});

test('findDashViolations catches ASCII hyphens, en dashes, and em dashes', () => {
  assert.equal(findDashViolations('texto limpo').length, 0);
  assert.equal(findDashViolations('com-hifen').length, 1);
  assert.equal(findDashViolations('com–meio').length, 1);
  assert.equal(findDashViolations('com—travessao').length, 1);
});
