// 紹介ページと記事が読み込む lp.css / lp.js / article.css に、中身から作った版の印（?v=…）を付ける。
// GitHub Pages はファイルを10分ほどブラウザに覚えさせるので、印がないと
// 「新しいHTML＋古いCSS/JS」の組み合わせになって表示が崩れる。
// 使い方: どれかを変えたら `npm run stamp`。`--check` を付けると確認だけする。
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const ASSETS = ['lp.css', 'lp.js', 'article.css'];
const check = process.argv.includes('--check');
const versions = {};
for (const name of ASSETS) versions[name] = createHash('sha256').update(await readFile(name)).digest('hex').slice(0, 10);

let stale = [];
for (const entry of await readdir('.', { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const path = `${entry.name}/index.html`;
  let html;
  try { html = await readFile(path, 'utf8'); } catch { continue; }
  let next = html;
  for (const name of ASSETS) {
    const pattern = new RegExp(`(["'])\\.\\./${name.replace('.', '\\.')}(?:\\?v=[0-9a-f]+)?\\1`, 'g');
    next = next.replace(pattern, `$1../${name}?v=${versions[name]}$1`);
  }
  if (next !== html) { stale.push(path); if (!check) await writeFile(path, next); }
}
if (check && stale.length) { console.error(`版の印が古いページがあります（npm run stamp を実行）: ${stale.join(', ')}`); process.exit(1); }
console.log(check ? '版の印は最新です' : `版の印を更新: ${stale.length ? stale.join(', ') : '変更なし'}`);
