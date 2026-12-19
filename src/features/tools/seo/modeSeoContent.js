const EXAM_SEO_DETAILS = {
  'tnpsc-photo-signature-resizer': {
    summary:
      'Formats portrait photos to 275 × 355 px (3.5 × 4.5 cm ratio) inside 20–50 KB JPG and signatures to 280 × 120 px inside 10–20 KB JPG for TNPSC OTR and Group exams.',
    faqs: [
      [
        'What is the exact TNPSC photo pixel size and KB limit?',
        'TNPSC applications commonly specify a recent passport-style JPG photo measuring 3.5 cm × 4.5 cm (roughly 275 × 355 px at 200 DPI) strictly between 20 KB and 50 KB.',
      ],
      [
        'What is the exact TNPSC signature size in pixels and KB?',
        'Signatures should be written in black or blue ink on clean unruled white paper and saved as a JPG around 280 × 120 px strictly between 10 KB and 20 KB.',
      ],
    ],
  },
  'ssc-photo-resizer': {
    summary:
      'Resizes SSC CGL, CHSL, MTS, and GD candidate photos to 20–50 KB JPG (3.5 × 4.5 cm) and signatures to 10–20 KB JPG cleanly in your browser.',
    faqs: [
      [
        'What is the SSC photo & signature KB and pixel requirement?',
        'SSC notifications normally require a clear color JPG portrait (3.5 × 4.5 cm / 275 × 355 px) between 20 KB and 50 KB, plus a clean horizontal signature JPG between 10 KB and 20 KB.',
      ],
      [
        'Can I convert a phone photo to SSC 20–50 KB without blur?',
        'Yes. Shrinking camera dimensions to 275 × 355 px first keeps high JPG clarity inside 20–50 KB instead of compressing a 4000 px photo blindly.',
      ],
    ],
  },
  'upsc-photo-resizer': {
    summary:
      'Prepares UPSC IAS, NDA, and CDS application photos in square 400 × 400 px JPG format safely between 20 KB and 100 KB (within UPSC 350–1000 px and 20–300 KB rules).',
    faqs: [
      [
        'What pixel dimensions and KB size does UPSC accept?',
        'UPSC OTR and exam forms accept square JPG photos between 350 × 350 px and 1000 × 1000 px within 20 KB to 300 KB, such as our balanced 400 × 400 px (20–100 KB) preset.',
      ],
      [
        'Are UPSC signatures resized separately?',
        'Yes. Switch the preset to Exam Signature (TNPSC / SSC / IBPS) or set custom dimensions to produce a crisp 20–100 KB white-paper JPG signature.',
      ],
    ],
  },
  'passport-photo-resizer': {
    summary:
      'Formats India Passport & visa portraits to exact 35 × 45 mm ratio (413 × 531 px at 300 DPI) within 20–50 KB JPG.',
    faqs: [
      [
        'What is 35 × 45 mm passport photo size in pixels at 300 DPI?',
        '35 mm × 45 mm at 300 DPI equals 413 × 531 pixels. Saving as JPG inside 20 KB to 50 KB meets most online passport and portal limits cleanly.',
      ],
      [
        'Should passport photos keep a plain white background?',
        'Yes. Use a plain white or light neutral background with clear lighting across both ears and no glasses glare.',
      ],
    ],
  },
  '20kb-signature-resizer': {
    summary:
      'Cleans handwritten signature snapshots on white paper and locks JPG file size between 10 KB and 20 KB at 280 × 120 px.',
    faqs: [
      [
        'How does signature white-paper cleanup help?',
        'Gray shadows from indoor phone cameras are brightened cleanly while darkening black or blue ink strokes so your signature stays sharp under 20 KB.',
      ],
      [
        'What if an exam portal rejects signatures under 10 KB?',
        'Our Min–Max KB encoder guarantees the output JPG stays inside the 10 KB to 20 KB window without dropping below 10 KB.',
      ],
    ],
  },
  'pan-card-photo-resizer': {
    summary:
      'Crops and compresses NSDL / UTIITSL PAN Card portrait photos to exact 213 × 213 px square JPG under 30 KB (15–30 KB).',
    faqs: [
      [
        'What is the exact PAN Card photo pixel size and KB limit?',
        'NSDL and UTIITSL PAN forms specify 3.5 cm × 2.5 cm / square 213 × 213 px (300 DPI) in JPG format under 30 KB–50 KB depending on the portal.',
      ],
      [
        'What size should the PAN Card signature be?',
        'Signatures should be scanned at high contrast on white paper and kept under 60 KB in JPG format using our Exam Signature preset or custom KB target.',
      ],
    ],
  },
  'us-visa-photo-resizer': {
    summary:
      'Generates exact 600 × 600 px square JPG portraits under 240 KB tailored for US Visa DS-160 and DV Lottery portals.',
    faqs: [
      [
        'What are the official DS-160 US Visa photo pixel rules?',
        'US DS-160 accepts square JPG photos from 600 × 600 px up to 1200 × 1200 px, strictly 240 KB or less on a plain white background.',
      ],
      [
        'Is my visa photo sent to any remote server?',
        'No. Cropping, resizing, and JPG encoding happen 100% locally inside your browser.',
      ],
    ],
  },
  'exam-and-passport-photo-resizer': {
    summary:
      'Unofficial photo and signature helper with 1-click presets for TNPSC, SSC, UPSC, India Passport, PAN Card, and US Visa DS-160 exact pixel and KB limits.',
    faqs: [
      [
        'Which exams and documents are supported in 1-Click presets?',
        'TNPSC/SSC/UPSC photos (275×355 px / 400×400 px), Exam Signatures (280×120 px, 10–20 KB), India Passport (413×531 px), PAN Card (213×213 px), and US Visa (600×600 px).',
      ],
      [
        'How does Min–Max KB sizing avoid portal upload errors?',
        'It optimizes JPG quality inside both minimum and maximum KB thresholds so portals never reject files for being too large or too small.',
      ],
    ],
  },
};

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

  const examDetail = EXAM_SEO_DETAILS[resolvedSlug];
  const shortIntro = examDetail
    ? examDetail.summary
    : isSubMode
      ? `${heading} lets you ${modeHint ? modeHint.charAt(0).toLowerCase() + modeHint.slice(1) : tool.description.toLowerCase()} instantly in your browser.`
      : tool.description;

  const aboutHeading = `About the ${primaryKeyword}`;

  const aboutParagraphs = isSubMode
    ? [
        `${heading} is a dedicated online utility inside DailyTools Hub’s ${tool.name}. ${examDetail ? `${examDetail.summary} ` : modeHint ? `${modeHint}. ` : ''}${fieldLabels.length ? `Simply use ${fieldLabels.slice(0, 3).join(', ')} to generate exact results immediately.` : ''}`,
        `Every calculation on /tools/${resolvedSlug} runs cleanly without signup or downloads, making ${heading} fast and private on mobile and desktop.`,
      ]
    : [tool.longDescription || tool.description];

  const steps = isSubMode
    ? [
        `Open ${heading} at /tools/${resolvedSlug} with the ${activeOption?.label || heading} mode already active.`,
        fieldLabels.length
          ? `Enter or select your inputs (${fieldLabels.slice(0, 3).join(', ')}).`
          : `Fill in the required fields for ${heading}.`,
        `Select "${tool.action || 'Calculate'}" or view your live result right away, then download, copy, or reset as needed.`,
      ]
    : tool.steps || [];

  const faqs = examDetail
    ? [...examDetail.faqs, ...(tool.faqs || []).slice(0, 2)]
    : isSubMode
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
