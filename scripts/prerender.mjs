import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');
const origin = process.env.SITE_ORIGIN ?? 'https://31madA.github.io';

const templatePath = join(distDir, 'index.html');
if (!existsSync(templatePath)) {
  throw new Error('dist/index.html is missing. Run the client build first.');
}

const ssrModule = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);
const { getRoutes, render } = ssrModule;
const template = readFileSync(templatePath, 'utf-8');

function escapeText(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function escapeAttribute(value) {
  return escapeText(value).replaceAll('"', '&quot;');
}

function replaceMeta(output, attribute, name, value) {
  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(
    `(<meta\\b(?=[^>]*\\b${attribute}="${escapedName}")[^>]*\\bcontent=")[^"]*(")`,
  );
  return output.replace(pattern, (_, prefix, suffix) => prefix + escapeAttribute(value) + suffix);
}

function inject(templateHtml, html, meta) {
  let output = templateHtml.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  output = output.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeText(meta.title)}</title>`);
  output = replaceMeta(output, 'name', 'description', meta.description);
  output = output.replace(
    /(<link rel="canonical" href=")[^"]*(")/,
    `$1${escapeAttribute(meta.canonical)}$2`,
  );
  output = replaceMeta(output, 'property', 'og:title', meta.title);
  output = replaceMeta(output, 'property', 'og:description', meta.description);
  output = replaceMeta(output, 'name', 'twitter:title', meta.title);
  output = replaceMeta(output, 'name', 'twitter:description', meta.description);

  if (!output.includes('<h1')) {
    throw new Error(`Prerender produced no h1 for ${meta.canonical}`);
  }
  if (/<script(?![^>]*\bsrc=)[^>]*>/.test(output)) {
    throw new Error(`Inline script detected in ${meta.canonical}`);
  }
  return output;
}

const routes = getRoutes();
for (const route of routes) {
  const { html, meta } = render(route);
  const output = inject(template, html, meta);
  const filePath =
    route === '/404' ? join(distDir, '404.html') : join(distDir, route.slice(1), 'index.html');
  mkdirSync(dirname(filePath), { recursive: true });
  writeFileSync(filePath, output, 'utf-8');
}

const sitemapRoutes = routes.filter((route) => route !== '/404');
const urls = sitemapRoutes
  .map((route) => `  <url><loc>${origin}${route === '/' ? '' : route}/</loc></url>`)
  .join('\n');
writeFileSync(
  join(distDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  'utf-8',
);

console.log(`Prerendered ${routes.length} routes into dist/`);
