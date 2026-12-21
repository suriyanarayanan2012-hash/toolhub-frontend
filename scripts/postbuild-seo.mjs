import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { toolList, toolModeLinks } from '../src/features/tools/toolRegistry.js';
import { getModeSeoContent } from '../src/features/tools/seo/modeSeoContent.js';
import { articles } from '../src/features/articles/articles.js';
import { legalPages } from '../src/features/legal/legalPages.js';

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

function buildConciseGuideTitle(rawTitle = '') {
  const brand = 'DailyTools Hub';
  const full = `${rawTitle} | ${brand}`;
  if (full.length <= 64) return full;
  const maxHead = 64 - ` | ${brand}`.length;
  const clipped = rawTitle.slice(0, maxHead).replace(/[\s,:;-]+\S*$/, '').trim();
  return `${clipped || rawTitle.slice(0, maxHead)} | ${brand}`;
}

const routeMap = new Map();

// 1. Homepage
routeMap.set('/', {
  path: '/',
  title: 'DailyTools Hub — Free Online Calculators & Utilities',
  description:
    'Fast, free browser tools for percentages, loan EMI, GST, land area conversions, image resizing, QR codes, passwords, and daily utilities.',
  keywords:
    'online tools, free calculators, unit converter, image compressor, qr code generator, emi calculator, dailytools hub',
  h1: 'DailyTools Hub — Free Online Calculators, Converters & Utilities',
  shortIntro:
    'Fast, free, privacy-friendly browser tools for percentages, loan EMI, GST, exam photo resizing, land conversions, QR codes, passwords, dates, and live currency conversions.',
  paragraphs: [
    'DailyTools Hub brings together 15 essential utility suites and over 100 specialized tool modes in one fast, mobile-friendly workspace with zero mandatory signups or cluttered popups.',
    'Compare financial numbers with our 8-in-1 EMI Calculator, GST & Gold 3% GST calculators, Discount Calculator, and Percentage Calculator. Convert everyday measurements across 20 unit categories including Indian real estate Cent and Ground plots, temperatures, and live cached currency pairs.',
    'Optimize images directly in your browser using our Target KB Image Compressor and 1-Click TNPSC, SSC, UPSC, Passport, and PAN Card photo & signature presets, or create custom UPI payment QRs, WhatsApp QRs, strong passphrases, and business-day timelines.',
  ],
  steps: [
    'Search for any calculator, converter, or preset from the centered homepage search bar.',
    'Switch between dedicated modes or open any of our 18 in-depth practical guides.',
    'Run calculations, conversions, and image exports instantly right inside your browser.',
  ],
  faqs: [
    [
      'Are all tools on DailyTools Hub free and private?',
      'Yes. All calculators, converters, QR generators, password tools, and standard image operations run free directly in your browser.',
    ],
    [
      'Do I need to create an account to download resized photos or QR codes?',
      'No signup is required. Export JPG, PNG, SVG, ZIP, or CSV results immediately.',
    ],
  ],
  relatedModes: [
    ...toolList.map((t) => ({ label: t.name || t.title, to: `/tools/${t.slug}` })),
    { label: 'All 18 Guides & Tutorials', to: '/articles' },
  ],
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
    'dailytools hub guides, emi guide, gst reverse calculation, passport photo kb resize, currency markup tips, land conversion guide',
  h1: 'Helpful Guides & Tutorials',
  shortIntro:
    'Practical formulas, worked examples, and checklists to get faster, more accurate results from every calculator, converter, and image utility.',
  paragraphs: [
    'Browse all step-by-step DailyTools Hub tutorials covering personal finance (loan EMI prepayments, balance transfers, GST & gold 3% billing), competitive exam photo & signature requirements (TNPSC, SSC, UPSC, Passport, PAN Card, DS-160), South Indian land unit conversions (Sq.Ft, Cent, Ground, Acre), UPI & WhatsApp business QRs, and browser-first security.',
  ],
  steps: [
    'Filter guides by topic category or pick any tutorial below.',
    'Follow the worked formula examples and step-by-step checklists.',
    'Open the linked interactive tool below each guide to calculate your own numbers.',
  ],
  faqs: [
    [
      'How long and detailed are DailyTools Hub guides?',
      'Every guide provides practical formula walkthroughs, real worked examples, and direct links to matching interactive tools.',
    ],
    [
      'Are new tutorials added regularly?',
      'Yes. We regularly expand guides for high-demand tax, exam, loan, and measurement workflows.',
    ],
  ],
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
  const title = buildConciseGuideTitle(article.title);
  const rawDesc = article.description || '';
  const description = rawDesc.length > 164 ? `${rawDesc.slice(0, 161).trim()}...` : rawDesc;
  const slugPhrase = article.slug.replace(/-/g, ' ');
  const keywords = [
    ...new Set([
      article.title.toLowerCase().split(':')[0].trim(),
      slugPhrase,
      article.category.toLowerCase(),
      ...(article.related || []).slice(0, 2).map(([label]) => label.toLowerCase()),
      'dailytools hub guide',
    ]),
  ]
    .slice(0, 6)
    .join(', ');
  routeMap.set(routePath, {
    path: routePath,
    title,
    description,
    keywords,
    h1: article.title,
    shortIntro: description,
    paragraphs: article.sections?.flatMap((s) => s.paragraphs || []) || [description],
    steps: [
      `Read the ${article.title} overview and formula breakdown.`,
      'Try the related DailyTools Hub calculator or converter linked below.',
    ],
    faqs: [
      [
        `Are the examples in "${article.title}" free to try?`,
        'Yes. Open any linked tool below the guide to run your own values in your browser.',
      ],
      [
        'Do I need an account to follow this guide?',
        'No. All DailyTools Hub guides and linked calculators work free without registration.',
      ],
    ],
    relatedModes: (article.related || []).map(([label, to]) => ({ label, to })),
    breadcrumbs: [
      { name: 'Home', to: '/' },
      { name: 'Guides', to: '/articles' },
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

// 5. Static info / legal pages (full pre-rendered paragraphs for AdSense/crawlers)
const contactExtras = {
  title: 'Contact DailyTools Hub',
  seoTitle: 'Contact DailyTools Hub — Support, Feedback & Requests',
  description:
    'Send tool suggestions, bug reports, or business questions directly to the DailyTools Hub support team through our contact form.',
  keywords:
    'contact dailytools hub, tool feedback, report issue, suggest a tool, website support',
  sections: [
    [
      'Get in touch with DailyTools Hub',
      'Have a suggestion for a new calculator, unit conversion, or exam photo preset, or spotted an unexpected result on mobile or desktop? Use our online contact form to share quick feedback with our team.',
    ],
    [
      'Optional email & fast responses',
      'Sharing your email address is completely optional unless you would like a direct reply. Do not include passwords, bank details, or sensitive documents inside support messages. You can also explore our About, Privacy Policy, and Terms of Use pages for full platform details.',
    ],
  ],
};

const staticConfigs = [
  ['about', legalPages.about],
  ['contact', contactExtras],
  ['privacy', legalPages.privacy],
  ['terms', legalPages.terms],
  ['disclaimer', legalPages.disclaimer],
];

for (const [slug, page] of staticConfigs) {
  const routePath = `/${slug}`;
  routeMap.set(routePath, {
    path: routePath,
    title: page.seoTitle || `${page.title} | DailyTools Hub`,
    description: page.description,
    keywords: page.keywords,
    h1: page.title,
    shortIntro: page.description,
    paragraphs: page.sections.flatMap(([h, body]) => [`${h}: ${body}`]),
    steps: [
      `Review all ${page.title.toLowerCase()} details clearly outlined on this page.`,
      'Navigate back to any DailyTools Hub calculator, converter, or guide using the links below.',
    ],
    faqs: [
      [
        `Where can I ask questions about ${page.title}?`,
        'Use our Contact DailyTools Hub page anytime to send feedback or policy questions.',
      ],
      [
        'Does DailyTools Hub keep core utilities free for visitors?',
        'Yes. Every calculator, converter, generator, and guide remains free with zero required accounts.',
      ],
    ],
    relatedModes: [
      { label: 'Browse All Tools', to: '/' },
      { label: 'Helpful Guides & Tutorials', to: '/articles' },
      { label: 'Contact Us', to: '/contact' },
    ],
    breadcrumbs: [
      { name: 'Home', to: '/' },
      { name: page.title, to: routePath },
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
