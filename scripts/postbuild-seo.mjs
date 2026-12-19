import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { toolList, toolModeLinks } from '../src/features/tools/toolRegistry.js';
import { articles } from '../src/features/articles/articles.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const publicDir = path.join(rootDir, 'public');

const siteOrigin = (
  process.env.SITE_URL ||
  process.env.VITE_PUBLIC_SITE_URL ||
  'https://toolhub-frontend-sigma.vercel.app'
).replace(/\/$/, '');

const today = new Date().toISOString().slice(0, 10);

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeXml(str = '') {
  return escapeHtml(str);
}

const routeMap = new Map();

// 1. Homepage
routeMap.set('/', {
  path: '/',
  title: 'DailyTools Hub — Free online tools for everyday tasks',
  description:
    'Fast, free tools for calculations, conversions, images, text and more. Private browser-based utilities with no signup required.',
  h1: 'DailyTools Hub — Free Online Calculators, Converters & Utilities',
  priority: '1.0',
  changefreq: 'daily',
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'DailyTools Hub',
    url: `${siteOrigin}/`,
  },
});

// 2. Main tool routes
for (const tool of toolList) {
  const routePath = `/tools/${tool.slug}`;
  const title = `${tool.name} — Free Online Tool | DailyTools Hub`;
  const description = tool.seo || tool.description;
  routeMap.set(routePath, {
    path: routePath,
    title,
    description,
    h1: tool.name,
    bodyText: tool.longDescription || tool.description,
    priority: '0.9',
    changefreq: 'weekly',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: tool.name,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      description,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      url: `${siteOrigin}${routePath}`,
    },
  });
}

// 3. Human-language mode routes
for (const modeLink of toolModeLinks) {
  const routePath = `/tools/${modeLink.slug}`;
  if (routeMap.has(routePath)) continue;
  const parent = toolList.find((t) => t.slug === modeLink.parentSlug);
  const title = modeLink.seoTitle || `${modeLink.name} — ${modeLink.parentName} | DailyTools Hub`;
  const description =
    modeLink.seoDescription ||
    `${modeLink.name} in DailyTools Hub ${modeLink.parentName}. ${parent?.description || ''}`.trim();
  routeMap.set(routePath, {
    path: routePath,
    title,
    description,
    h1: `${modeLink.name} (${modeLink.parentName})`,
    bodyText: description,
    priority: '0.8',
    changefreq: 'weekly',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: `${modeLink.name} — ${modeLink.parentName}`,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      description,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      url: `${siteOrigin}${routePath}`,
    },
  });
}

// 4. Guides / Articles
for (const article of articles) {
  const routePath = `/articles/${article.slug}`;
  const title = `${article.title} | DailyTools Hub`;
  const description = article.description;
  routeMap.set(routePath, {
    path: routePath,
    title,
    description,
    h1: article.title,
    bodyText: article.description,
    priority: '0.7',
    changefreq: 'monthly',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description,
      dateModified: article.updated || today,
      url: `${siteOrigin}${routePath}`,
    },
  });
}

// 5. Static info / legal pages
const staticPages = [
  ['/contact', 'Contact Us | DailyTools Hub', 'Get in touch with the DailyTools Hub team.'],
  ['/privacy', 'Privacy Policy | DailyTools Hub', 'How DailyTools Hub protects your privacy with browser-side tools.'],
  ['/terms', 'Terms of Service | DailyTools Hub', 'Terms of service for using DailyTools Hub online tools.'],
  ['/disclaimer', 'Disclaimer | DailyTools Hub', 'Important disclaimer regarding calculations and reference tools.'],
];
for (const [routePath, title, description] of staticPages) {
  routeMap.set(routePath, {
    path: routePath,
    title,
    description,
    h1: title.replace(' | DailyTools Hub', ''),
    bodyText: description,
    priority: '0.4',
    changefreq: 'yearly',
  });
}

// Write full sitemap.xml to both dist/ and public/
const sitemapUrls = [...routeMap.values()]
  .map(
    (entry) =>
      `<url><loc>${escapeXml(`${siteOrigin}${entry.path}`)}</loc><lastmod>${today}</lastmod><changefreq>${entry.changefreq}</changefreq><priority>${entry.priority}</priority></url>`,
  )
  .join('');
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap.9">${sitemapUrls}</urlset>\n`.replace(
  'schemas/sitemap.9',
  'schemas/sitemap/0.9',
);

await writeFile(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
await writeFile(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');

// Pre-render per-route HTML snapshots into dist/
const templateHtml = await readFile(path.join(distDir, 'index.html'), 'utf8');

function injectSeoHtml(baseHtml, entry) {
  const canonical = `${siteOrigin}${entry.path}`;
  let html = baseHtml;

  html = html.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(entry.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${escapeHtml(entry.description)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/i,
    `<meta property="og:title" content="${escapeHtml(entry.title)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/i,
    `<meta property="og:description" content="${escapeHtml(entry.description)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
    `<meta name="twitter:title" content="${escapeHtml(entry.title)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
    `<meta name="twitter:description" content="${escapeHtml(entry.description)}" />`,
  );

  const extraHead = [
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
    entry.jsonLd
      ? `<script id="dailytools-structured-data" type="application/ld+json">${JSON.stringify(entry.jsonLd)}</script>`
      : '',
  ]
    .filter(Boolean)
    .join('\n    ');

  html = html.replace('</head>', `    ${extraHead}\n  </head>`);

  if (entry.path !== '/' && entry.h1) {
    const fallbackBody = `<div id="root"><main style="max-width:760px;margin:40px auto;padding:16px;font-family:system-ui,sans-serif"><h1>${escapeHtml(entry.h1)}</h1><p>${escapeHtml(entry.bodyText || entry.description)}</p></main></div>`;
    html = html.replace('<div id="root"></div>', fallbackBody);
  }
  return html;
}

let renderedCount = 0;
for (const entry of routeMap.values()) {
  if (entry.path === '/') {
    const rootHtml = injectSeoHtml(templateHtml, entry);
    await writeFile(path.join(distDir, 'index.html'), rootHtml, 'utf8');
    renderedCount += 1;
    continue;
  }
  const relDir = entry.path.replace(/^\/+/, '');
  const outDir = path.join(distDir, relDir);
  await mkdir(outDir, { recursive: true });
  const routeHtml = injectSeoHtml(templateHtml, entry);
  await writeFile(path.join(outDir, 'index.html'), routeHtml, 'utf8');
  renderedCount += 1;
}

console.log(
  `postbuild-seo: generated sitemap.xml (${routeMap.size} URLs) and pre-rendered ${renderedCount} HTML routes for ${siteOrigin}`,
);
