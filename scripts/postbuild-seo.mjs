import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { toolList, toolModeLinks } from '../src/features/tools/toolRegistry.js';
import { getModeSeoContent } from '../src/features/tools/seo/modeSeoContent.js';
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
  const modeField = tool.fields?.find((f) => f.type === 'pills');
  const seoContent = getModeSeoContent({
    tool,
    modeValue: modeField?.default,
    currentSlug: tool.slug,
  });
  const routePath = `/tools/${tool.slug}`;
  routeMap.set(routePath, {
    path: routePath,
    title: seoContent.seoTitle,
    description: seoContent.seoDescription,
    h1: seoContent.heading,
    paragraphs: seoContent.aboutParagraphs,
    steps: seoContent.steps,
    faqs: seoContent.faqs,
    relatedModes: seoContent.relatedModes,
    priority: '0.9',
    changefreq: 'weekly',
    jsonLd: seoContent.buildStructuredData(siteOrigin),
  });
}

// 3. Human-language mode routes
for (const modeLink of toolModeLinks) {
  const routePath = `/tools/${modeLink.slug}`;
  if (routeMap.has(routePath)) continue;
  const parent = toolList.find((t) => t.slug === modeLink.parentSlug);
  if (!parent) continue;
  const seoContent = getModeSeoContent({
    tool: parent,
    modeValue: modeLink.mode,
    currentSlug: modeLink.slug,
    modeSeoTitle: modeLink.seoTitle,
    modeSeoDescription: modeLink.seoDescription,
  });
  routeMap.set(routePath, {
    path: routePath,
    title: seoContent.seoTitle,
    description: seoContent.seoDescription,
    h1: seoContent.heading,
    paragraphs: seoContent.aboutParagraphs,
    steps: seoContent.steps,
    faqs: seoContent.faqs,
    relatedModes: seoContent.relatedModes,
    priority: '0.8',
    changefreq: 'weekly',
    jsonLd: seoContent.buildStructuredData(siteOrigin),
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
    paragraphs: [article.description],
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
  [
    '/privacy',
    'Privacy Policy | DailyTools Hub',
    'How DailyTools Hub protects your privacy with browser-side tools.',
  ],
  [
    '/terms',
    'Terms of Service | DailyTools Hub',
    'Terms of service for using DailyTools Hub online tools.',
  ],
  [
    '/disclaimer',
    'Disclaimer | DailyTools Hub',
    'Important disclaimer regarding calculations and reference tools.',
  ],
];
for (const [routePath, title, description] of staticPages) {
  routeMap.set(routePath, {
    path: routePath,
    title,
    description,
    h1: title.replace(' | DailyTools Hub', ''),
    paragraphs: [description],
    priority: '0.4',
    changefreq: 'yearly',
  });
}

// Write full sitemap.xml to both dist/ and public/
const sitemapUrls = [...routeMap.values()]
  .map(
    (entry) =>
      `<url><loc>${escapeHtml(`${siteOrigin}${entry.path}`)}</loc><lastmod>${today}</lastmod><changefreq>${entry.changefreq}</changefreq><priority>${entry.priority}</priority></url>`,
  )
  .join('');
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${sitemapUrls}</urlset>\n`;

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
    const paragraphsHtml = (entry.paragraphs || [])
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join('');
    const stepsHtml = entry.steps?.length
      ? `<h2>How to use</h2><ol>${entry.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ol>`
      : '';
    const faqsHtml = entry.faqs?.length
      ? `<h2>Frequently asked questions</h2>${entry.faqs
          .map(([q, a]) => `<h3>${escapeHtml(q)}</h3><p>${escapeHtml(a)}</p>`)
          .join('')}`
      : '';
    const relatedHtml = entry.relatedModes?.length
      ? `<h2>Related modes</h2><ul>${entry.relatedModes
          .map((m) => `<li><a href="${escapeHtml(m.to)}">${escapeHtml(m.label)}</a></li>`)
          .join('')}</ul>`
      : '';

    const fallbackBody = `<div id="root"><main style="max-width:760px;margin:40px auto;padding:16px;font-family:system-ui,sans-serif"><h1>${escapeHtml(entry.h1)}</h1>${paragraphsHtml}${stepsHtml}${faqsHtml}${relatedHtml}</main></div>`;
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
  `postbuild-seo: generated sitemap.xml (${routeMap.size} URLs) and pre-rendered ${renderedCount} rich HTML routes for ${siteOrigin}`,
);
