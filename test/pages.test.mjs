import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const root = new URL('../', import.meta.url), read = (f) => readFileSync(new URL(f, root), 'utf8');

test('the game is the front page, and links to where it used to be still work', () => {
  assert.match(read('index.html'), /src="src\/play\.js"/);
  const old = read('play.html');
  assert.match(old, /game = '\.\/' \+ location\.search/);
  assert.match(old, /location\.replace\(game \+ location\.hash\)/);
  assert.match(old, /cache: 'reload'/, 'a front page from before leads back here, for ever');
});

test('every page that a page or the credits link to is there', () => {
  const pages = readdirSync(root).filter((f) => f.endsWith('.html'));
  const links = [...pages.map(read), read('src/ui/menus.js')].flatMap((s) => [...s.matchAll(/href(?:="|: ')([^"'#?:]*)["'#?]/g)].map((m) => m[1]));
  assert.ok(links.includes('tray.html') && links.includes('sets.html'));
  // One that begins with a slash only works at the top of a site, and players may get the game in a folder.
  for (const link of links) assert.ok(!link.startsWith('/') && existsSync(new URL(link, root)), link);
});

test('nothing of the game shows before it is ready', () => {
  const page = read('index.html'), script = read('src/play.js'), body = page.slice(page.indexOf('<body'));
  // The dark comes first and lies over everything, and the code takes it away once the first screen is there.
  assert.ok(body.indexOf('id="boot"') > 0 && body.indexOf('id="boot"') < body.indexOf('id="mat"') && /class="dusk boot"/.test(body));
  assert.match(read('styles/opening.css'), /\.dusk \{ position: fixed; inset: 0; z-index: \d+; background: #0b0618;/);
  for (const f of ['play.html', 'index.html']) assert.match(read(f), /html \{ background: #0b0618;/, `${f} flashes in another colour`);
  assert.ok(script.lastIndexOf("veil = $('boot')") > script.lastIndexOf('\ndraw();'), 'it goes away too early');
  // And if the code never comes, somebody says so.
  assert.match(page, /addEventListener\('error'[^]*classList\.add\('broke'\)/);
  assert.match(page, /<noscript>/);
});
