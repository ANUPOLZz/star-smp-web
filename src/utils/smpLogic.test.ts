import test from 'node:test';
import assert from 'node:assert/strict';
import { RULES_LIST, SERVER_INFO } from '../data/smpData';
import { filterRules, isValidStoreUrl, resolveActiveSection } from './smpLogic';

const MOCK_SECTIONS = [
  { id: 'home', top: 0, height: 900 },
  { id: 'store', top: 900, height: 480 },
  { id: 'rules', top: 1380, height: 680 },
  { id: 'community', top: 2060, height: 1100 },
];

test('filterRules returns only rules matching selected category', () => {
  const survival = filterRules(RULES_LIST, 'survival');
  assert.ok(survival.length >= 2);
  assert.ok(survival.every((rule) => rule.category === 'survival'));

  const economy = filterRules(RULES_LIST, 'economy');
  assert.ok(economy.length >= 2);
  assert.ok(economy.every((rule) => rule.category === 'economy'));
});

test('resolveActiveSection accurately tracks top, middle, short sections, and bottom', () => {
  // At top
  assert.equal(resolveActiveSection(MOCK_SECTIONS, 0, 900, 3160), 'home');

  // Entering store CTA section
  assert.equal(resolveActiveSection(MOCK_SECTIONS, 700, 900, 3160), 'store');

  // Inside rules section
  assert.equal(resolveActiveSection(MOCK_SECTIONS, 1250, 900, 3160), 'rules');

  // Near bottom activates final section
  assert.equal(resolveActiveSection(MOCK_SECTIONS, 2240, 900, 3160), 'community');
});

test('isValidStoreUrl accepts http/https and rejects invalid schemes', () => {
  assert.equal(isValidStoreUrl(SERVER_INFO.storeUrl), true);
  assert.equal(isValidStoreUrl('https://shop.example.com'), true);
  assert.equal(isValidStoreUrl('http://localhost:8080/store'), true);
  assert.equal(isValidStoreUrl('javascript:alert(1)'), false);
  assert.equal(isValidStoreUrl('not-a-url'), false);
});
