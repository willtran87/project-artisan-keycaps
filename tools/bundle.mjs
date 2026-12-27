// Makes the version of the game that players get: node tools/bundle.mjs [folder]
//
// The pages load over 240 code files, and each worker loads most of them again. Here Bun packs them into a few, which
// open in about half the time. The folder (dist, if you name none) has everything the pages need and nothing else, and
// can be put on any web host as it is. Run this again after a change: nothing in the folder is meant to be edited.

import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, posix, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { gzipSync } from 'node:zlib';

const root = resolve(fileURLToPath(new URL('..', import.meta.url))), out = resolve(root, process.argv[2] ?? 'dist'), fresh = `${out}-new`;
const NOTE = 'bundle.json';            // says that a folder was made here, so that it may be replaced
const WORKER = 'render/pool-worker.js', FIRST = 'render/hypot.js', SCULPTS = 'caps/sculpts.js';      // in src. Packed, they are all in one folder

const stop = (why) => { rmSync(fresh, { recursive: true, force: true }); console.error(why); process.exit(1); };
const read = (...path) => readFileSync(join(...path), 'utf8'), plain = posix.basename;

if (existsSync(out) && !existsSync(join(out, NOTE))) { console.error(`${out} was not made by this tool, so it is left alone. Name another folder.`); process.exit(1); }
rmSync(fresh, { recursive: true, force: true });
mkdirSync(join(fresh, 'code'), { recursive: true });
const copy = join(fresh, 'copy');      // the code as it is now. Somebody may be editing it
for (const f of ['src', 'data', 'package.json']) cpSync(join(root, f), join(copy, f), { recursive: true });

// --- the code ----------------------------------------------------------------------------------------------------

const bun = ['bun', join(homedir(), '.bun/bin/bun'), join(homedir(), '.bun/bin/bun.exe')].find((b) => spawnSync(b, ['--version']).status === 0);
if (!bun) stop('This needs Bun, which packs the code: https://bun.sh');
function pack(files, more = []) {
  const how = ['build', ...files.map((f) => join(copy, 'src', f)), '--outdir', join(fresh, 'code'), '--entry-naming', '[name].[ext]', '--format', 'esm', '--target', 'browser',
    '--minify-whitespace', '--minify-syntax', '--define', 'BUNDLED=true', ...more];        // names stay readable, for when a player sends an error
  const { status, stderr, stdout } = spawnSync(bun, how, { encoding: 'utf8' });
  if (status !== 0) stop(`Bun could not pack ${files.join(', ')}.\n${stderr || stdout}`);
}

const pages = readdirSync(root).filter((f) => f.endsWith('.html')).map((name) => ({ name, html: read(root, name) }));
const SCRIPT = /src="src\/([\w-]+\.js)"/g;

// Sculpts add themselves to the lists they are in as their files run, and the game deals by place in those lists. Bun
// keeps files in order as long as they stay together. It would split some off for a worker that loads the art later on, and
// run those first. So whatever is loaded later begins with the sculpts, which the worker has by then anyway.
for (const f of readdirSync(join(copy, 'src'), { recursive: true }).filter((n) => n.endsWith('.js')).map((n) => n.replaceAll('\\', '/'))) {
  const text = read(copy, 'src', f), up = '../'.repeat(f.split('/').length - 1) || './', now = text.replace(/import\('(\.\.?\/[\w./-]+\.js)'\)/g, (_, path) => {
    const file = posix.join(posix.dirname(f), path), later = `later-${plain(file)}`;
    writeFileSync(join(copy, 'src', later), `import './${SCULPTS}';\nexport * from './${file}';\n`);
    return `import('${up}${later}')`;
  });
  if (now !== text) writeFileSync(join(copy, 'src', f), now);
}

const entries = [...new Set(pages.flatMap(({ html }) => [...html.matchAll(SCRIPT)].map((m) => m[1])))];
pack([...entries, WORKER], ['--splitting']);

// The faster Math.hypot has to be there before any sculpt is loaded. Packed code runs what files share first, so
// it would come too late. The worker therefore starts with a file of two lines that puts them in order.
renameSync(join(fresh, 'code', plain(WORKER)), join(fresh, 'code/pool-work.js'));
pack([FIRST]);
writeFileSync(join(fresh, 'code', plain(WORKER)), `import './${plain(FIRST)}';\nimport './pool-work.js';\n`);

const code = Object.fromEntries(readdirSync(join(fresh, 'code')).map((f) => [f, read(fresh, 'code', f)]));
if (!code[plain(FIRST)].includes('Math.hypot=')) stop(`${FIRST} no longer replaces Math.hypot. See how the worker is put together here.`);

// --- is it still the same game? ------------------------------------------------------------------------------------

/** What a file shares with others, written out with everything in its place. */
const written = (v) => { try { return JSON.stringify(v, (k, x) => (typeof x === 'function' ? 'function' : x instanceof Map || x instanceof Set ? [...x] : x)) ?? typeof v; } catch { return null; } };
/** Name -> what goes by it, for everything that these files share. */
async function shared(files) {
  const loaded = [], all = new Map();
  for (const file of files) loaded.push(await import(pathToFileURL(file)).catch(() => ({})));       // not everything runs outside a browser
  for (const has of loaded) for (const name in has) all.set(name, [...(all.get(name) ?? []), written(has[name])]);           // only now are the lists full
  return all;
}
const PACKED = /(?:from|import)\s*"(\.\/[\w.-]+\.js)"/g, SOURCE = /^\s*(?:(?:import|export)\s[^;]*?from|import)\s*'(\.\.?\/[\w./-]+\.js)'/gm;
/** Every file that has to be there before `file` can run. */
function needs(dir, file, asks, all = new Set()) {
  for (const [, path] of read(dir, file).matchAll(asks)) {
    const f = posix.join(posix.dirname(file), path);
    if (!all.has(f)) { all.add(f); needs(dir, f, asks, all); }
  }
  return all;
}
const parts = (dir, asks) => [...new Set(entries.flatMap((e) => [...needs(dir, e, asks)]))];
const source = join(copy, 'src'), packed = join(fresh, 'code');
const before = await shared([SCULPTS, ...parts(source, SOURCE)].map((f) => join(source, f)));      // sculpts import each other in a circle, which has to be entered here
const after = await shared(parts(packed, PACKED).map((f) => join(packed, f)));
// Two files can use one name for different things. Bun then puts a number behind it.
const same = [], changed = [];
for (const [name, now] of after) {
  const was = [...before].filter(([n]) => name.startsWith(n) && /^\d*$/.test(name.slice(n.length))).flatMap(([, w]) => w);
  if (was.length && name !== 'PACKED') (now.every((w) => was.includes(w)) ? same : changed).push({ name, was: String(was[0]), now: String(now[0]) });
}
if (changed.length) stop(`Packed, the game is not the same any more. Probably some files now run in another order.\n${changed.map(({ name, was, now }) => {
  const at = [...was].findIndex((c, i) => c !== now[i]), near = (x) => x.slice(Math.max(0, at - 60), at + 60);
  return `  ${name}, from character ${at}\n    source  ${near(was)}\n    packed  ${near(now)}`;
}).join('\n')}`);
for (const name of ['MODELLED', 'COLORWAYS']) if (!same.some((s) => s.name.startsWith(name))) stop(`Could not compare ${name} with the source.`);
rmSync(copy, { recursive: true });

// The folder is called after what is in it, so that a browser never mixes files of two versions.
const id = createHash('sha256').update(JSON.stringify(code)).digest('hex').slice(0, 10), folder = `code-${id}`;
renameSync(join(fresh, 'code'), join(fresh, folder));

// --- the pages ---------------------------------------------------------------------------------------------------

for (const { name, html } of pages) {
  const ahead = [...html.matchAll(SCRIPT)].flatMap((m) => [...needs(join(fresh, folder), m[1], PACKED)]).map((f) => `  <link rel="modulepreload" href="${folder}/${f}">\n`).join('');
  writeFileSync(join(fresh, name), html.replace('</head>', `${ahead}</head>`).replace(SCRIPT, `src="${folder}/$1"`).replace(/(href="[\w/-]+\.css)"/g, `$1?v=${id}"`));
}

// --- everything else: what the pages, the styles or the code mention ------------------------------------------------

const said = [...pages.map((p) => p.html), ...readdirSync(join(root, 'styles')).map((f) => read(root, 'styles', f)), ...Object.values(code)].join('\n');
const took = [], left = [];           // a folder counts when a path begins with it. There is a keycap set called MT3 /dev/tty, and that is no folder
for (const f of readdirSync(root, { withFileTypes: true })) {
  const { name } = f;
  if (/^(src|test|tools|node_modules|\..*)$/.test(name) || name.endsWith('.html') || join(root, name) === out || join(root, name) === fresh) continue;
  const asked = f.isDirectory() ? new RegExp(`["'\`(](?:\\.\\.?/)*${name}/`).test(said) : /\.(css|ttf|woff2?|ico|png|jpg|webp|svg|bin|mp3|ogg)$/.test(name) && said.includes(name);
  (asked ? took : left).push(name);
  if (asked) cpSync(join(root, name), join(fresh, name), { recursive: true });
}
for (const { name } of pages) for (const [, file] of read(fresh, name).matchAll(/(?:href|src)="([^"#?:]+)(?:[#?][^"]*)?"/g)) if (!existsSync(join(fresh, file))) stop(`${name} asks for ${file}, which is not there.`);

writeFileSync(join(fresh, NOTE), `${JSON.stringify({ id, made: new Date().toISOString() })}\n`);
rmSync(out, { recursive: true, force: true });
renameSync(fresh, out);

const size = (path) => (statSync(path).isDirectory() ? readdirSync(path).reduce((n, f) => n + size(join(path, f)), 0) : statSync(path).size), mb = (n) => `${(n / 1e6).toFixed(1)} MB`;
const all = Object.values(code);
console.log(`${out}\n  same   ${same.length} lists and functions compared with the source\n  code   ${all.length} files, ${mb(all.reduce((n, c) => n + Buffer.byteLength(c), 0))}, or ${mb(all.reduce((n, c) => n + gzipSync(c).length, 0))} the way a web host sends it\n  whole  ${mb(size(out))}\n  took   ${took.join(', ')}\n  left   ${left.join(', ') || 'nothing'}`);
process.exit(0);                       // some of what was compared has clocks running
