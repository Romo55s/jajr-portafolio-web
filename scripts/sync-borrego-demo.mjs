import { copyFile, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const portfolioRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const demoRoot = resolve(portfolioRoot, '..', 'Demo Casa del Borrego');
const demoDist = resolve(demoRoot, 'dist');
const portfolioPublic = resolve(portfolioRoot, 'public');
const outputPage = resolve(portfolioPublic, 'demo-birria', 'index.html');

let html = await readFile(resolve(demoDist, 'index.html'), 'utf8');
html = html.replaceAll('/borrego/', '/demo-birria/borrego/');

const assetPaths = [...html.matchAll(/(?:href|src)="(\/_astro\/[^"?#]+)"/g)].map((match) => match[1]);
for (const publicPath of assetPaths) {
  const fileName = publicPath.slice('/_astro/'.length);
  const destination = resolve(portfolioPublic, '_astro', fileName);
  await mkdir(dirname(destination), { recursive: true });
  await copyFile(resolve(demoDist, '_astro', fileName), destination);
}

const sourceImages = resolve(demoRoot, 'public', 'borrego');
const targetImages = resolve(portfolioPublic, 'demo-birria', 'borrego');
await mkdir(targetImages, { recursive: true });
for (const fileName of await readdir(sourceImages)) {
  await copyFile(resolve(sourceImages, fileName), resolve(targetImages, fileName));
}

await mkdir(dirname(outputPage), { recursive: true });
await writeFile(outputPage, html, 'utf8');
console.log(`Updated ${outputPage}`);
