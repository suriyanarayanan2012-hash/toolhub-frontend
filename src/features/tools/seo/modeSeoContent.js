function formatModeHeading(label = '', parentName = '', slug = '') {
  if (!label) return parentName;
  const cleanLabel = label.trim();
  if (/^[a-z0-9]+ to [a-z0-9]+$/i.test(cleanLabel)) {
    return `${cleanLabel} Converter`;
  }
  const lower = cleanLabel.toLowerCase();
  if (
    lower.includes('calculator') ||
    lower.includes('converter') ||
    lower.includes('generator') ||
    lower.includes('counter') ||
    lower.includes('compressor') ||
    lower.includes('resizer')
  ) {
    return cleanLabel;
  }
  const parentLower = parentName.toLowerCase();
  if (parentLower.includes('unit converter')) return `${cleanLabel} Converter`;
  if (parentLower.includes('currency converter')) return `${cleanLabel} Currency Converter`;
  if (parentLower.includes('temperature converter')) return `${cleanLabel} Temperature Converter`;
  if (parentLower.includes('case converter')) return `${cleanLabel} Converter`;
  if (parentLower.includes('word counter')) return `${cleanLabel} Tool`;
  if (parentLower.includes('date difference')) return `${cleanLabel} Calculator`;
  if (parentLower.includes('qr code')) return `${cleanLabel} Generator`;
  if (parentLower.includes('password')) return `${cleanLabel} Generator`;
  if (parentLower.includes('image resizer')) return `${cleanLabel} Image Resizer`;
  if (parentLower.includes('image compressor')) return `${cleanLabel} Tool`;
  if (parentLower.includes('calculator')) return `${cleanLabel} Calculator`;
  return cleanLabel || slug.replace(/-/g, ' ');
}

function getVisibleFieldLabels(tool, modeField, modeValue) {
  const sampleValues = modeField
    ? { [modeField.name]: modeValue ?? modeField.default }
    : {};
  return (tool.fields || [])
    .filter((f) => f.type !== 'pills' && (typeof f.visible !== 'function' || f.visible(sampleValues)))
    .map((f) => (typeof f.label === 'function' ? f.label(sampleValues) : f.label))
    .filter(Boolean);
}

export function getModeSeoContent({
  tool,
  modeValue,
  currentSlug,
  modeSeoTitle,
  modeSeoDescription,
}) {
  const modeField = tool.fields?.find((f) => f.type === 'pills');
  const activeOption = modeField?.options?.find((o) => o.value === modeValue);
  const resolvedSlug = currentSlug || activeOption?.slug || tool.slug;
  const isSubMode = resolvedSlug !== tool.slug;

  let modeHint = '';
  if (modeField && typeof modeField.hint === 'function') {
    try {
      modeHint = String(
        modeField.hint({ [modeField.name]: modeValue ?? modeField.default }) || '',
      ).trim();
    } catch {
      modeHint = '';
    }
  }

  const heading = isSubMode
    ? modeSeoTitle
      ? modeSeoTitle.replace(/\s*\|\s*DailyTools Hub$/i, '')
      : formatModeHeading(activeOption?.label, tool.name, resolvedSlug)
    : tool.name;

  const primaryKeyword = heading.toLowerCase();
  const slugPhrase = resolvedSlug.replace(/-/g, ' ');
  const fieldLabels = getVisibleFieldLabels(tool, modeField, modeValue);
  const secondaryKeywords = [
    ...new Set(
      [
        slugPhrase !== primaryKeyword ? slugPhrase : null,
        `free ${primaryKeyword}`,
        `${primaryKeyword} online`,
        isSubMode ? tool.name.toLowerCase() : null,
        tool.category.toLowerCase(),
        ...fieldLabels.slice(0, 2).map((l) => `${l.toLowerCase()} ${primaryKeyword}`),
      ].filter(Boolean),
    ),
  ];
  const keywords = [primaryKeyword, ...secondaryKeywords].join(', ');

  const seoTitle =
    modeSeoTitle ||
    (isSubMode
      ? `${heading} — Free Online Tool | DailyTools Hub`
      : `${tool.name} — Free Online Tool | DailyTools Hub`);

  const seoDescription =
    modeSeoDescription ||
    (isSubMode
      ? `${heading}: ${modeHint || tool.description} Free, fast, and private in your browser with instant results.`
      : tool.seo || tool.description);

  const shortIntro = isSubMode
    ? `${heading} lets you ${modeHint ? modeHint.charAt(0).toLowerCase() + modeHint.slice(1) : tool.description.toLowerCase()} instantly in your browser.`
    : tool.description;

  const aboutHeading = `About the ${primaryKeyword}`;

  const aboutParagraphs = isSubMode
    ? [
        `${heading} is a dedicated online utility inside DailyTools Hub’s ${tool.name}. ${modeHint ? `${modeHint}. ` : ''}${fieldLabels.length ? `Simply enter ${fieldLabels.slice(0, 3).join(', ')} to calculate results immediately.` : ''}`,
        `Every calculation on /tools/${resolvedSlug} runs cleanly without signup or downloads, making ${heading} fast and private on mobile and desktop.`,
      ]
    : [tool.longDescription || tool.description];

  const steps = isSubMode
    ? [
        `Open ${heading} at /tools/${resolvedSlug} with the ${activeOption?.label || heading} mode already active.`,
        fieldLabels.length
          ? `Enter your details (${fieldLabels.slice(0, 3).join(', ')}) in the input fields.`
          : `Fill in the required fields for ${heading}.`,
        `Select "${tool.action || 'Calculate'}" or view your live result right away, then copy or reset as needed.`,
      ]
    : tool.steps || [];

  const faqs = isSubMode
    ? [
        [
          `How does the ${heading} work?`,
          `${modeHint ? `${modeHint}. ` : ''}Enter ${fieldLabels.slice(0, 3).join(', ') || 'your values'} and the ${heading} computes accurate results immediately in your browser.`,
        ],
        [
          `Is the ${heading} free to use on mobile and desktop?`,
          `Yes. ${heading} works free on any phone, tablet, or computer with zero registration required.`,
        ],
        ...(tool.faqs || []).slice(0, 2),
      ]
    : tool.faqs || [];

  const categorySlug = tool.category.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const breadcrumbs = [
    { name: 'Home', to: '/' },
    { name: tool.category, to: `/#category-${categorySlug}` },
    ...(isSubMode ? [{ name: tool.name, to: `/tools/${tool.slug}` }] : []),
    { name: heading, to: `/tools/${resolvedSlug}` },
  ];

  const relatedModes = (modeField?.options || [])
    .filter((o) => o.slug && o.slug !== resolvedSlug)
    .slice(0, 8)
    .map((o) => ({
      label: formatModeHeading(o.label, tool.name, o.slug),
      to: `/tools/${o.slug}`,
      slug: o.slug,
    }));

  const buildStructuredData = (origin) => [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: heading,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      description: seoDescription,
      keywords,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      author: { '@type': 'Organization', name: 'DailyTools Hub', url: origin },
      publisher: { '@type': 'Organization', name: 'DailyTools Hub', url: origin },
      url: `${origin}/tools/${resolvedSlug}`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((b, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: b.name,
        item: `${origin}${b.to}`,
      })),
    },
    ...(faqs.length
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map(([q, a]) => ({
              '@type': 'Question',
              name: q,
              acceptedAnswer: { '@type': 'Answer', text: a },
            })),
          },
        ]
      : []),
  ];

  return {
    resolvedSlug,
    isSubMode,
    heading,
    primaryKeyword,
    secondaryKeywords,
    keywords,
    seoTitle,
    seoDescription,
    shortIntro,
    aboutHeading,
    aboutParagraphs,
    steps,
    faqs,
    breadcrumbs,
    relatedModes,
    buildStructuredData,
  };
}
