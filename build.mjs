import { cp, mkdir, readFile, rm, stat } from 'node:fs/promises';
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
// Imagens não utilizadas continuam no repositório, mas não entram no build.
// Limpa somente a saída local para evitar publicar assets de builds anteriores.
await rm(output, { recursive: true, force: true });
await mkdir(resolve(output, 'assets'), { recursive: true });
let bytes = 0;
for (const file of [...files, ...images]) {
  const source = resolve(root, file);
  await cp(source, resolve(output, file));
  bytes += (await stat(source)).size;
}
console.log(`Saída estática: ${files.length + images.size} arquivos, ${bytes} bytes. ${output}`);
