import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { records } from './audio.mjs';

const root = new URL('./', import.meta.url);
const read = path => readFile(new URL(path, root), 'utf8');
const [page, css, svg, license] = await Promise.all([
  read('index.html'), read('style.css'), read('assets/crest.svg'), read('node_modules/three/LICENSE')
]);
const tracks = await Promise.all(records.map(async name => ({
  name, audio: await readFile(new URL('assets/score/' + name + '.mp3', root))
})));

async function bundle(inlineAudio) {
  const { outputFiles } = await build({
    absWorkingDir: fileURLToPath(root),
    entryPoints: ['client.mjs'],
    bundle: true,
    define: { __CROWN_STANDALONE__: 'true', __CROWN_INLINE_AUDIO__: String(inlineAudio) },
    write: false,
    platform: 'browser',
    format: 'iife',
    target: 'es2020',
    charset: 'utf8',
    minify: true,
    legalComments: 'inline',
    banner: { js: '/*! Three.js\n' + license.trim() + '\n*/' }
  });
  if (outputFiles.length !== 1) throw new Error('Expected a single game script bundle');
  return outputFiles[0].text;
}
const [offlineJS, pagesJS] = await Promise.all([bundle(true), bundle(false)]);

const crest = 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
const style = css.replaceAll('./assets/crest.svg', crest).replace(/<\/style/gi, '<\\/style');
const stylesheet = /<link\s+rel=["']stylesheet["']\s+href=["']\.\/style\.css["']\s*\/?>/i;
const imports = /<script\s+type=["']importmap["']\s*>[\s\S]*?<\/script>/i;
const entry = /<script\s+type=["']module["'][^>]*>[\s\S]*?<\/script>/i;
if (!stylesheet.test(page) || !entry.exec(page)?.[0].includes('./client.mjs') || !imports.test(page) || !page.includes('</body>')) {
  throw new Error('Expected stylesheet, import map, entry and closing body tags in index.html');
}

// Replacer functions keep literal dollar sequences in bundled shaders, regexes and CSS intact.
const shell = page.replace(imports, '')
  .replaceAll('./assets/crest.svg', crest)
  .replace(stylesheet, () => '<style>\n' + style + '\n</style>');
// Let every startup script run before the parser reaches the large audio data blocks.
const blocks = tracks.map(({name,audio}) =>
  '<script type="audio/mpeg" id="score-' + name + '">' + audio.toString('base64') + '</script>');
const html = shell.replace('</body>', () => blocks.join('\n') + '\n</body>')
  .replace(entry, () => '<script>\n' + offlineJS.replace(/<\/script/gi, '<\\/script') + '\n</script>');

await mkdir(new URL('dist/', root), { recursive: true });
await writeFile(new URL('dist/ember-crown.html', root), html);
console.log('dist/ember-crown.html (' + Math.ceil(Buffer.byteLength(html) / 1024) + ' KiB)');

const card = `<meta name="description" content="与三位 AI 队友挑战熔冠巨像，在崩塌的擂台上躲避击退、击碎晶牢、突破岩弹阵。">
<meta property="og:title" content="烬冠之巅 · Ember Crown">
<meta property="og:description" content="四人协作首领战 · 在浏览器里立即挑战">
<meta property="og:image" content="https://itsumu.github.io/ember-crown/cover.jpg">
<meta property="og:image:width" content="1920">
<meta property="og:image:height" content="1080">`;
const version = createHash('sha256').update(pagesJS).digest('hex').slice(0,12);
const pagesHTML = shell.replace('</head>', card+'\n</head>')
  .replace(entry, '<script defer src="./game.js?v=' + version + '"></script>');
async function writePages(path) {
  const dir = new URL(path, root);
  const score = new URL('assets/score/', dir);
  await mkdir(score, {recursive:true});
  await Promise.all([
    writeFile(new URL('game.js', dir), pagesJS),
    ...tracks.map(({name,audio}) => writeFile(new URL(name + '.mp3', score), audio))
  ]);
  await writeFile(new URL('index.html', dir), pagesHTML);
  console.log(path + 'index.html, game.js?v=' + version + ', assets/score/');
}
await writePages('dist/pages/');
if (process.argv.includes('--pages')) await writePages('docs/');
