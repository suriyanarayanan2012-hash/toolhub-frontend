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
  keywords:
    'online tools, free calculators, unit converter, image compressor, qr code generator, dailytools hub',
  h1: 'DailyTools Hub — Free Online Calculators, Converters & Utilities',
  shortIntro:
    'Fast, free, privacy-friendly browser tools for percentages, loan EMI, GST, image compression, QR codes, passwords, dates, and unit or currency conversions.',
  relatedModes: toolList.map((t) => ({ label: t.title, to: `/tools/${t.slug}` })),
  priority: '1.0',
  changefreq: 'daily',
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'DailyTools Hub',
    url: `${siteOrigin}/`,
    publisher: { '@type': 'Organization', name: 'DailyTools Hub', url: `${siteOrigin}/` },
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
    keywords: seoContent.keywords,
    h1: seoContent.heading,
    shortIntro: seoContent.shortIntro,
    paragraphs: seoContent.aboutParagraphs,
    steps: seoContent.steps,
    faqs: seoContent.faqs,
    breadcrumbs: seoContent.breadcrumbs,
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
    keywords: seoContent.keywords,
    h1: seoContent.heading,
    shortIntro: seoContent.shortIntro,
    paragraphs: seoContent.aboutParagraphs,
    steps: seoContent.steps,
    faqs: seoContent.faqs,
    breadcrumbs: seoContent.breadcrumbs,
    relatedModes: seoContent.relatedModes,
    priority: '0.8',
    changefreq: 'weekly',
    jsonLd: seoContent.buildStructuredData(siteOrigin),
  });
}

// 4. Guides / Articles index + individual articles
routeMap.set('/articles', {
  path: '/articles',
  title: 'All Guides & Tutorials | DailyTools Hub',
  description:
    'Explore practical guides covering EMI balance transfers, GST invoicing, 20KB–100KB govt exam photos, forex markups, strong passwords, and everyday calculations.',
  keywords:
    'dailytools hub guides, emi guide, gst reverse calculation, passport photo kb resize, currency markup tips',
  h1: 'Helpful Guides & Tutorials',
  shortIntro:
    'Practical formulas, worked examples, and checklists to get faster, more accurate results from every calculator, converter, and image utility.',
  relatedModes: articles.map((a) => ({ label: a.title, to: `/articles/${a.slug}` })),
  breadcrumbs: [
    { name: 'Home', to: '/' },
    { name: 'Guides', to: '/articles' },
  ],
  priority: '0.8',
  changefreq: 'weekly',
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'All Guides & Tutorials | DailyTools Hub',
    description:
      'Explore practical guides covering EMI balance transfers, GST invoicing, 20KB–100KB govt exam photos, forex markups, strong passwords, and everyday calculations.',
    url: `${siteOrigin}/articles`,
    publisher: { '@type': 'Organization', name: 'DailyTools Hub', url: `${siteOrigin}/` },
  },
});

for (const article of articles) {
  const routePath = `/articles/${article.slug}`;
  const title = `${article.title} | DailyTools Hub`;
  const description = article.description;
  const keywords = `${article.title.toLowerCase()}, ${article.category.toLowerCase()}, dailytools hub guide`;
  routeMap.set(routePath, {
    path: routePath,
    title,
    description,
    keywords,
    h1: article.title,
    shortIntro: article.description,
    paragraphs: article.sections?.flatMap((s) => s.paragraphs || []) || [article.description],
    steps: [
      `Read the ${article.title} overview and formula breakdown.`,
      'Try the related DailyTools Hub calculator or converter linked below.',
    ],
    faqs: [
      [
        `Are the examples in "${article.title}" free to try?`,
        'Yes. Open any linked tool below the guide to run your own values in your browser.',
      ],
    ],
    breadcrumbs: [
      { name: 'Home', to: '/' },
      { name: 'Guides', to: '/#guides' },
      { name: article.title, to: routePath },
    ],
    priority: '0.7',
    changefreq: 'monthly',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description,
      keywords,
      dateModified: article.updated || today,
      author: { '@type': 'Organization', name: 'DailyTools Hub', url: `${siteOrigin}/` },
      publisher: { '@type': 'Organization', name: 'DailyTools Hub', url: `${siteOrigin}/` },
      url: `${siteOrigin}${routePath}`,
    },
  });
}

// 5. Static info / legal pages
const staticPages = [
  [
    '/about',
    'About DailyTools Hub | DailyTools Hub',
    'Learn about DailyTools Hub — fast, free, privacy-friendly online calculators, converters, image tools, and text utilities.',
    'about dailytools hub, free online utilities, browser-based calculators and converters',
    'About DailyTools Hub',
    ['Browse tools by category or search bar.', 'Run any calculator or converter directly in your browser.'],
    [['Are all DailyTools Hub tools free?', 'Yes. Every calculator, converter, and generator works free without registration.']],
  ],
  [
    '/contact',
    'Contact DailyTools Hub',
    'Send a question or suggestion to the DailyTools Hub team.',
    'contact dailytools hub, tool feedback, report issue, suggest a tool',
    'Get in touch',
    ['Open the Contact page.', 'Enter your message and optional email address.', 'Submit feedback for review.'],
    [['Do I need to share my email?', 'No. Your email is optional unless you want a reply.']],
  ],
  [
    '/privacy',
    'Privacy policy | DailyTools Hub',
    'Learn how DailyTools Hub handles data, analytics, and Google AdSense cookies.',
    'dailytools hub privacy policy, adsense cookies, browser-based privacy',
    'Privacy policy',
    ['Review how browser-based tools process data locally.', 'Contact us if you have privacy questions.'],
    [['Are my tool inputs uploaded?', 'Standard tools process inputs directly in your browser.']],
  ],
  [
    '/terms',
    'Terms of use | DailyTools Hub',
    'Terms for using DailyTools Hub online utilities.',
    'dailytools hub terms of use, online tools terms, usage agreement',
    'Terms of use',
    ['Review usage terms for calculators and converters.', 'Verify critical calculations before financial or legal use.'],
    [['Is this professional financial advice?', 'No. Results are informational estimates for everyday convenience.']],
  ],
  [
    '/disclaimer',
    'Disclaimer | DailyTools Hub',
    'Important disclaimer regarding calculations, conversions, and reference tools.',
    'dailytools hub disclaimer, calculator accuracy notice, financial conversion estimates',
    'Disclaimer',
    ['Review the accuracy notice for reference rates and formulas.', 'Confirm bank or tax values with official providers.'],
    [['How accurate are reference rates?', 'They use standard formulas and cached market references for everyday estimates.']],
  ],
];
for (const [routePath, title, description, keywords, h1, steps, faqs] of staticPages) {
  routeMap.set(routePath, {
    path: routePath,
    title,
    description,
    keywords,
    h1,
    shortIntro: description,
    paragraphs: [description],
    steps,
    faqs,
    breadcrumbs: [
      { name: 'Home', to: '/' },
      { name: h1, to: routePath },
    ],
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
    /<meta\s+name="keywords"[\s\S]*?\/>/i,
    `<meta name="keywords" content="${escapeHtml(entry.keywords || '')}" />`,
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

  if (entry.h1) {
    const breadcrumbHtml = entry.breadcrumbs?.length
      ? `<nav aria-label="Breadcrumb">${entry.breadcrumbs
          .map((b, idx) =>
            idx < entry.breadcrumbs.length - 1
              ? `<a href="${escapeHtml(b.to)}">${escapeHtml(b.name)}</a>`
              : `<span>${escapeHtml(b.name)}</span>`,
          )
          .join(' / ')}</nav>`
      : '';
    const introHtml = entry.shortIntro ? `<p>${escapeHtml(entry.shortIntro)}</p>` : '';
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

    const fallbackBody = `<div id="root"><main style="max-width:760px;margin:40px auto;padding:16px;font-family:system-ui,sans-serif">${breadcrumbHtml}<h1>${escapeHtml(entry.h1)}</h1>${introHtml}${paragraphsHtml}${stepsHtml}${faqsHtml}${relatedHtml}</main></div>`;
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
