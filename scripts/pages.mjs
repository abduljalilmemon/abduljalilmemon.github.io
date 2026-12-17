// Runs after `vite build`. GitHub Pages serves static files, so every page needs its own
// index.html for link previews and search engines (they don't run JavaScript). This writes one per
// page and language from dist/index.html, with its own title, description, canonical URL,
// language alternates and preview image, and generates dist/sitemap.xml (pages marked noindex
// get a robots noindex tag and are left out of it).
// The pages are listed in src/data/pages.json; the app reads the same file.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const { site, pages } = JSON.parse(readFileSync(join(root, 'src/data/pages.json'), 'utf8'));
const template = readFileSync(join(dist, 'index.html'), 'utf8');

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const url = (lang, path) => site + (lang === 'de' ? '/de' : '') + path;
const image = { en: `${site}/og.png`, de: `${site}/og-de.png` };
const locale = { en: 'en_US', de: 'de_DE' };

// replace one attribute value in the single tag that matches `find`; fail loudly if it's missing
function set(html, find, attr, value) {
  const re = new RegExp(`(<[^>]*${find}[^>]*\\s${attr}=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`pages.mjs: no tag matching ${find} in dist/index.html`);
  return html.replace(re, `$1${esc(value)}$2`);
}

function render(page, lang) {
  const other = lang === 'en' ? 'de' : 'en';
  let h = template;
  h = h.replace(/<html lang="[^"]*"/, `<html lang="${lang}"`);
  h = h.replace(/<title>[^<]*<\/title>/, `<title>${esc(page.title[lang])}</title>`);
  h = set(h, 'name="description"', 'content', page.description[lang]);
  h = set(h, 'rel="canonical"', 'href', url(lang, page.path));
  h = set(h, 'hreflang="en"', 'href', url('en', page.path));
  h = set(h, 'hreflang="de"', 'href', url('de', page.path));
  h = set(h, 'hreflang="x-default"', 'href', url('en', page.path));
  h = set(h, 'property="og:url"', 'content', url(lang, page.path));
  h = set(h, 'property="og:title"', 'content', page.title[lang]);
  h = set(h, 'property="og:description"', 'content', page.description[lang]);
  h = set(h, 'property="og:image"', 'content', image[lang]);
  h = set(h, 'property="og:locale"', 'content', locale[lang]);
  h = set(h, 'property="og:locale:alternate"', 'content', locale[other]);
  h = set(h, 'name="twitter:title"', 'content', page.title[lang]);
  h = set(h, 'name="twitter:description"', 'content', page.description[lang]);
  h = set(h, 'name="twitter:image"', 'content', image[lang]);
  if (page.path !== '/') {
    h = h.replace(/<meta property="og:type" content="website" \/>/, '<meta property="og:type" content="article" />');
    // only the home page shows the portrait
    h = h.replace(/\s*<!-- the portrait is[^>]*-->\s*<link rel="preload" as="image" href="\/portrait\/rest.webp"[^>]*>/, '');
    h = h.replace(/\s*<!-- the bold name on the first screen[\s\S]*?-->\s*<link rel="preload" as="font" href="\/fonts\/kanit-700-latin.woff2"[^>]*>/, '');
  }
  // pages like the privacy notice: reachable, but not worth a search result
  if (page.noindex) h = h.replace('</title>', '</title>\n    <meta name="robots" content="noindex" />');
  return h;
}

const written = [];
for (const page of pages) {
  for (const lang of ['en', 'de']) {
    const file = join(dist, lang === 'de' ? 'de' : '', page.path, 'index.html');
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, render(page, lang));
    written.push(file.slice(dist.length + 1).replace(/\\/g, '/'));
  }
}

// GitHub Pages serves 404.html for every address that doesn't exist, at that address, in either
// language; the app then shows its not-found page. It has no address of its own, so no canonical
// URL or language alternates.
const notFound = {
  path: '/404.html',
  noindex: true,
  title: { en: 'Page not found -- Abdul Jalil Memon' },
  description: { en: 'This page doesn’t exist. Abdul Jalil Memon, software engineer in Cottbus.' },
};
writeFileSync(
  join(dist, '404.html'),
  render(notFound, 'en')
    .replace(/\s*<link rel="(canonical|alternate)"[^>]*>/g, '')
    .replace(/\s*<meta property="og:url"[^>]*>/, ''),
);
written.push('404.html');

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages
  .filter(p => !p.noindex)
  .flatMap(p =>
    ['en', 'de'].map(
      lang => `  <url>
    <loc>${url(lang, p.path)}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${url('en', p.path)}"/>
    <xhtml:link rel="alternate" hreflang="de" href="${url('de', p.path)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${url('en', p.path)}"/>
  </url>`,
    ),
  )
  .join('\n')}
</urlset>
`;
writeFileSync(join(dist, 'sitemap.xml'), sitemap);
console.log(`pages.mjs: ${written.join(', ')}, sitemap.xml`);
