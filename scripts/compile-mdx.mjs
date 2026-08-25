import { compile } from '@mdx-js/mdx';
import { mkdir, readFile, readdir, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';

const sourceRoot = path.resolve('content');
const outputRoot = path.resolve('generated');

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(fullPath));
    else if (entry.name.endsWith('.mdx')) files.push(fullPath);
  }
  return files;
}

await rm(outputRoot, { recursive: true, force: true });

for (const sourcePath of await walk(sourceRoot)) {
  const relativePath = path.relative(sourceRoot, sourcePath).replace(/\.mdx$/, '.mjs');
  const outputPath = path.join(outputRoot, relativePath);
  const source = await readFile(sourcePath, 'utf8');
  const compiled = await compile(source, {
    jsx: false,
    outputFormat: 'program',
  });
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, String(compiled));
}
