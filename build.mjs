import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = new URL('./', import.meta.url);
const read = path => readFile(new URL(path, root), 'utf8');
const [page, css, svg, license] = await Promise.all([
  read('index.html'), read('style.css'), read('assets/crest.svg'), read('node_modules/three/LICENSE')
]);
const tracks=await Promise.all(['coals','summons','fault','heart','crown'].map(async name=>
  (await readFile(new URL('assets/score/'+name+'.mp3',root))).toString('base64')));

const { outputFiles } = await build({
  absWorkingDir: fileURLToPath(root),
  entryPoints: ['client.mjs'],
  bundle: true,
  define:{__CROWN_TRACKS__:JSON.stringify(tracks),__CROWN_STANDALONE__:'true'},
  write: false,
  platform: 'browser',
  format: 'iife',
  target: 'es2020',
  charset: 'utf8',
  minify: true,
  legalComments: 'inline',
  banner: { js: '/*! Three.js\n' + license.trim() + '\n*/' }
});

const crest = 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
const js = outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const style = css.replaceAll('./assets/crest.svg', crest).replace(/<\/style/gi, '<\\/style');
const stylesheet = /<link\s+rel=["']stylesheet["']\s+href=["']\.\/style\.css["']\s*\/?>/i;
const imports = /<script\s+type=["']importmap["']\s*>[\s\S]*?<\/script>/i;
const entry = /<script\s+type=["']module["']\s+src=["']\.\/client\.mjs["']\s*>\s*<\/script>/i;
if (!stylesheet.test(page) || !entry.test(page) || !imports.test(page) || outputFiles.length !== 1) {
  throw new Error('Expected a single script bundle and the stylesheet, import map and entry tags in index.html');
}

// Replacer functions keep literal dollar sequences in bundled shaders, regexes and CSS intact.
const html = page.replace(imports, '')
  .replaceAll('./assets/crest.svg', crest)
  .replace(stylesheet, () => '<style>\n' + style + '\n</style>')
  .replace(entry, () => '<script>\n' + js + '\n</script>');

await mkdir(new URL('dist/', root), { recursive: true });
await writeFile(new URL('dist/ember-crown.html', root), html);
console.log('dist/ember-crown.html (' + Math.ceil(Buffer.byteLength(html) / 1024) + ' KiB)');
if (process.argv.includes('--pages')) {
  const card = `<meta name="description" content="与三位 AI 队友挑战熔冠巨像，在崩塌的擂台上躲避击退、击碎晶牢、突破岩弹阵。">
<meta property="og:title" content="烬冠之巅 · Ember Crown">
<meta property="og:description" content="四人协作首领战 · 在浏览器里立即挑战">
<meta property="og:image" content="https://itsumu.github.io/ember-crown/cover.jpg">
<meta property="og:image:width" content="1920">
<meta property="og:image:height" content="1080">`;
  await mkdir(new URL('docs/', root), {recursive:true});
  await writeFile(new URL('docs/index.html',root), html.replace('</head>', card+'\n</head>'));
  console.log('docs/index.html');
}
