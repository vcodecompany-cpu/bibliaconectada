import { cp, mkdir, readdir, readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const output = resolve(root, 'qa-local', 'site');
const files = ['index.html', 'styles.css', 'page.js', 'checkout-config.js', 'favicon.svg'];
const html = await readFile(resolve(root, 'index.html'), 'utf8');
const images = new Set(Array.from(html.matchAll(/assets\/[a-z0-9-]+\.(?:webp|png)/g), match => match[0]));
for (const image of images) {
  if (!(await stat(resolve(root, image))).isFile()) throw new Error(`Imagem ausente: ${image}`);
}
const assets = await readdir(resolve(root, 'assets'));
if (assets.length !== images.size) throw new Error('Há imagens sem referência no HTML.');
await mkdir(resolve(output, 'assets'), { recursive: true });
let bytes = 0;
for (const file of [...files, ...images]) {
  const source = resolve(root, file);
  await cp(source, resolve(output, file));
  bytes += (await stat(source)).size;
}
console.log(`Saída estática: ${files.length + images.size} arquivos, ${bytes} bytes. ${output}`);
