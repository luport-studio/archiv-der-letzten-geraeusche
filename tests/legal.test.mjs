// Rechtslinks: Impressum zentral auf luport.de, Datenschutz zentral unter luport.de/privacy.html (Nutzer, 21.12.2026). `npm test`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const html = readFileSync(join(resolve(dirname(fileURLToPath(import.meta.url)), '..'), 'index.html'), 'utf8');
const hrefs = [...html.matchAll(/\shref="([^"]*)"/g)].map((m) => m[1]);

test('Datenschutz-Links zeigen auf die zentrale Erklärung luport.de/privacy.html', () => {
  assert.ok(!hrefs.some((h) => /datenschutz|studio\.luport\.de\/privacy|privacy\//.test(h)), 'alter Datenschutz-Link');
  assert.ok(hrefs.filter((h) => h.startsWith('https://luport.de/privacy.html')).length >= 4, 'DE/EN im Hinweis und im Footer');
});

test('Impressum bleibt zentral auf luport.de', () => {
  assert.ok(hrefs.includes('https://luport.de/impressum.html'));
});

test('Akzentfarbe Rot aus dem Trailer-Bild (Nutzer, 21.12.2026): Signal #cf161b gemessen, Text #ea3d42, hell #f7b5b7', () => {
  const css = readFileSync(join(ROOT, 'css/style.css'), 'utf8');
  assert.match(css, /--neon:#ea3d42;/);
  assert.match(css, /--neon-2:#f7b5b7;/);
  assert.match(css, /--signal:#cf161b;/);
  assert.doesNotMatch(css, /f8c070|248,192,112|ece6d6|236,230,214/i, 'kein Bernstein/Pergament mehr');
});

test('Textfarben in Akzent erreichen mindestens 4.5:1 auf allen Hintergründen', () => {
  const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  for (const fg of ['#ea3d42', '#f7b5b7']) for (const bg of ['#07080b', '#0c0e13', '#020306'])
    assert.ok(ratio(fg, bg) >= 4.5, `${fg} auf ${bg}: ${ratio(fg, bg).toFixed(2)}`);
  assert.ok(ratio('#150204', '#ea3d42') >= 4.5, 'Schrift auf aktivem Sprachknopf');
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
