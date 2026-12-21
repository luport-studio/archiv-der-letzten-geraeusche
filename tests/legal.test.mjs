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

test('Akzentfarben aus dem Branding: Bernstein #f8c070 (Lampenlicht Shelved Cases), Pergament #ece6d6 (Schrift), Signalrot #d01018 (Trailer)', () => {
  const css = readFileSync(join(resolve(dirname(fileURLToPath(import.meta.url)), '..'), 'css/style.css'), 'utf8');
  assert.match(css, /--neon:#f8c070;/);
  assert.match(css, /--neon-2:#ece6d6;/);
  assert.match(css, /--signal:#d01018;/);
  assert.doesNotMatch(css, /rgba\(255,158,61,|rgba\(224,38,45,|rgba\(255,210,77,/, 'alte Farbwerte übrig');
});

test('YouTube-Buttons (a.ytlink) mit Inline-SVG-Icon, aria-hidden, ohne externen Request', () => {
  const page = readFileSync(join(resolve(dirname(fileURLToPath(import.meta.url)), '..'), 'index.html'), 'utf8');
  const links = [...page.matchAll(/<a class="ytlink"[^>]*>([\s\S]*?)<\/a>/g)];
  assert.ok(links.length >= 2, 'mindestens zwei YouTube-Buttons');
  for (const [, inner] of links) {
    assert.match(inner, /^\s*<svg class="yticon" viewBox="0 0 24 24" aria-hidden="true"[^>]*>[\s\S]*?<\/svg>/, 'Icon fehlt');
    assert.doesNotMatch(inner, /<use|href=|src=/, 'Icon lädt etwas nach');
  }
});
