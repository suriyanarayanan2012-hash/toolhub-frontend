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

  const aboutHeading = `About the ${heading.toLowerCase()}`;

  const aboutParagraphs = isSubMode
    ? [
        `${heading} is a dedicated mode inside DailyTools Hub’s ${tool.name}. ${modeHint ? `${modeHint}. ` : ''}${tool.description}`,
        `All processing happens instantaneously in your browser with no account signup required, making it easy to bookmark or share /tools/${resolvedSlug} directly.`,
      ]
    : [tool.longDescription || tool.description];

  const steps = isSubMode
    ? [
        `Open ${heading} directly at /tools/${resolvedSlug} (already set to ${activeOption?.label || heading}).`,
        ...(tool.steps || []).slice(1),
      ]
    : tool.steps || [];

  const faqs = isSubMode
    ? [
        [
          `What does the ${heading} do?`,
          `${modeHint ? `${modeHint}. ` : ''}It lets you run ${activeOption?.label || heading} directly inside ${tool.name} without manually switching tabs or installing any software.`,
        ],
        ...(tool.faqs || []),
      ]
    : tool.faqs || [];

  const relatedModes = (modeField?.options || [])
    .filter((o) => o.slug && o.slug !== resolvedSlug)
    .slice(0, 8)
    .map((o) => ({
      label: formatModeHeading(o.label, tool.name, o.slug),
      to: `/tools/${o.slug}`,
      slug: o.slug,
    }));

  const buildStructuredData = (origin) => ({
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: heading,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    description: seoDescription,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    url: `${origin}/tools/${resolvedSlug}`,
  });

  return {
    resolvedSlug,
    isSubMode,
    heading,
    seoTitle,
    seoDescription,
    aboutHeading,
    aboutParagraphs,
    steps,
    faqs,
    relatedModes,
    buildStructuredData,
  };
}
