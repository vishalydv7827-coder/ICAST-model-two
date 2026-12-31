import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const rootDir = process.cwd();
const distHtmlPath = path.join(rootDir, 'dist', 'index.html');
const ssrOutDir = path.join(rootDir, '.vite-ssr');

async function prerender() {
  try {
    await build({
      root: rootDir,
      logLevel: 'silent',
      build: {
        ssr: 'src/entry-server.tsx',
        outDir: ssrOutDir,
        emptyOutDir: true,
      },
    });

    const entryUrl = pathToFileURL(path.join(ssrOutDir, 'entry-server.js')).href;
    const { render } = await import(entryUrl);
    const appHtml = render();

    const template = await fs.readFile(distHtmlPath, 'utf8');
    const rootMarker = '<div id="root"></div>';
    if (!template.includes(rootMarker)) {
      throw new Error('Could not find <div id="root"></div> in dist/index.html');
    }

    const outputHtml = template.replace(rootMarker, `<div id="root">${appHtml}</div>`);
    await fs.writeFile(distHtmlPath, outputHtml, 'utf8');
    console.log('[prerender] Injected static SSR markup into dist/index.html');
  } finally {
    await fs.rm(ssrOutDir, { recursive: true, force: true });
  }
}

prerender();
