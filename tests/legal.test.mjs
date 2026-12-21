// Rechtslinks: Impressum zentral auf luport.de, Datenschutz des Studios unter studio.luport.de/privacy/. `npm test`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const html = readFileSync(join(resolve(dirname(fileURLToPath(import.meta.url)), '..'), 'index.html'), 'utf8');
const hrefs = [...html.matchAll(/\shref="([^"]*)"/g)].map((m) => m[1]);

test('Datenschutz-Links zeigen auf die Studio-Datenschutzerklärung', () => {
  assert.ok(!hrefs.includes('https://luport.de/datenschutz.html'), 'alter Datenschutz-Link');
  assert.ok(hrefs.filter((h) => h.startsWith('https://studio.luport.de/privacy/')).length >= 4, 'DE/EN im Hinweis und im Footer');
});

test('Impressum bleibt zentral auf luport.de', () => {
  assert.ok(hrefs.includes('https://luport.de/impressum.html'));
});
