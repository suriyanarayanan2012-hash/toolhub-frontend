import { Receipt } from 'lucide-react';

const MODE_META = {
  add_gst: {
    slug: 'gst-calculator',
    label: 'Add GST',
    hint: 'Example: 1,000 + 18% GST = 1,180',
    priceLabel: 'Original amount (before GST)',
    placeholder: 'e.g. 1000',
    inclusive: false,
  },
  remove_gst: {
    slug: 'remove-gst-calculator',
    label: 'Remove GST',
    hint: 'Example: 1,180 including 18% GST → 1,000 original price',
    priceLabel: 'Total amount (including GST)',
    placeholder: 'e.g. 1180',
    inclusive: true,
  },
  gst_amount: {
    slug: 'gst-amount-calculator',
    label: 'GST Amount',
    hint: 'Example: 1,000 × 18% = 180 GST',
    priceLabel: 'Taxable amount',
    placeholder: 'e.g. 1000',
    inclusive: false,
  },
  inclusive: {
    slug: 'gst-inclusive-calculator',
    label: 'GST Inclusive',
    hint: 'Example: 1,180 = 1,000 base + 180 GST',
    priceLabel: 'GST-inclusive price',
    placeholder: 'e.g. 1180',
    inclusive: true,
  },
  exclusive: {
    slug: 'gst-exclusive-calculator',
    label: 'GST Exclusive',
    hint: 'Example: 1,000 base + 180 GST = 1,180 total',
    priceLabel: 'Base price (excluding GST)',
    placeholder: 'e.g. 1000',
    inclusive: false,
  },
  reverse_gst: {
    slug: 'reverse-gst-calculator',
    label: 'Reverse GST',
    hint: 'Example: Final amount 5,900 at 18% → taxable value 5,000',
    priceLabel: 'Final invoice amount',
    placeholder: 'e.g. 5900',
    inclusive: true,
  },
};

const fmt = (n) => Number(n).toFixed(2);

export const gstPresetRoutes = [
  {
    slug: 'gold-gst-calculator',
    mode: 'add_gst',
    name: 'Gold & Jewellery 3% GST Calculator',
    defaultValues: { rate: '3' },
    seoTitle: 'Gold & Jewellery 3% GST Calculator (CGST + SGST Split) | DailyTools Hub',
    seoDescription:
      'Calculate 3% GST (1.5% CGST + 1.5% SGST) on gold ornaments, silver, and jewellery bills accurately in your browser.',
  },
  {
    slug: '18-percent-gst-calculator',
    mode: 'add_gst',
    name: '18% GST Calculator (Add & Reverse)',
    defaultValues: { rate: '18' },
    seoTitle: '18% GST Calculator (Add GST, Reverse GST, CGST + SGST) | DailyTools Hub',
    seoDescription:
      'Calculate 18% GST totals with instant 9% CGST + 9% SGST breakdown for services, electronics, and invoices.',
  },
];

export default {
  key: 'gst',
  slug: 'gst-calculator',
  name: 'GST calculator',
  category: 'Calculators',
  tone: 'orange',
  icon: Receipt,
  description:
    'Add GST, remove GST, calculate GST amount, or break down inclusive, exclusive & reverse GST.',
  seo: 'Free 6-in-1 GST calculator: add GST, remove GST, calculate GST amount, GST inclusive, GST exclusive, and reverse GST with CGST/SGST breakdown.',
  longDescription:
    'Calculate GST-inclusive and GST-exclusive totals, reverse-calculate taxable value from a final invoice amount, or check the exact CGST/SGST tax split — all locally in your browser.',
  fields: [
    {
      name: 'mode',
      label: 'Select calculation type',
      type: 'pills',
      default: 'add_gst',
      options: Object.entries(MODE_META).map(([value, m]) => ({
        value,
        label: m.label,
        slug: m.slug,
      })),
      hint: (v) => (MODE_META[v.mode || 'add_gst'] || MODE_META.add_gst).hint,
    },
    {
      name: 'price',
      label: (v) => (MODE_META[v.mode || 'add_gst'] || MODE_META.add_gst).priceLabel,
      placeholder: (v) => (MODE_META[v.mode || 'add_gst'] || MODE_META.add_gst).placeholder,
      min: 0.01,
    },
    {
      name: 'rate',
      label: 'GST rate (%)',
      type: 'chips',
      default: '18',
      options: [0, 3, 5, 12, 18, 28].map((x) => ({ value: String(x), label: `${x}%` })),
    },
  ],
  action: 'Calculate GST',
  run: ({ price, rate = 18, mode = 'add_gst' }) => {
    const meta = MODE_META[mode] || MODE_META.add_gst;
    const p = Number(price);
    const r = Number(rate) / 100;
    if (!(p > 0 && Number.isFinite(r) && r >= 0)) {
      throw Error('Enter a valid positive amount and GST rate.');
    }

    const base = meta.inclusive ? p / (1 + r) : p;
    const tax = meta.inclusive ? p - base : p * r;
    const total = base + tax;
    const halfTax = tax / 2;
    const halfRate = Number(rate) / 2;

    if (mode === 'gst_amount') {
      return {
        'GST amount': fmt(tax),
        [`CGST (${halfRate}%)`]: fmt(halfTax),
        [`SGST (${halfRate}%)`]: fmt(halfTax),
        'Total with GST': fmt(total),
        _note: `At ${rate}%, the GST on ${fmt(base)} is ${fmt(tax)} (${fmt(halfTax)} CGST + ${fmt(halfTax)} SGST), making the total ${fmt(total)}.`,
      };
    }

    if (mode === 'reverse_gst') {
      return {
        'Taxable value': fmt(base),
        'GST amount': fmt(tax),
        'Final amount': fmt(total),
        'CGST + SGST': `${fmt(halfTax)} + ${fmt(halfTax)}`,
        _note: `Working backwards from ${fmt(total)} at ${rate}% GST gives a taxable value of ${fmt(base)} and ${fmt(tax)} in GST.`,
      };
    }

    if (mode === 'remove_gst') {
      return {
        'Original price': fmt(base),
        'GST amount': fmt(tax),
        'Total with GST': fmt(total),
        'CGST + SGST': `${fmt(halfTax)} + ${fmt(halfTax)}`,
        _note: `Removing ${rate}% GST from ${fmt(total)} gives an original price of ${fmt(base)} (${fmt(tax)} tax).`,
      };
    }

    return {
      'Base amount': fmt(base),
      'GST amount': fmt(tax),
      'Total with GST': fmt(total),
      'CGST + SGST': `${fmt(halfTax)} + ${fmt(halfTax)}`,
      _note: meta.inclusive
        ? `${fmt(total)} (including ${rate}% GST) breaks down into ${fmt(base)} base amount + ${fmt(tax)} GST.`
        : `${fmt(base)} + ${rate}% GST (${fmt(tax)}) equals a total of ${fmt(total)}.`,
    };
  },
  steps: [
    'Tap any of the 6 GST modes (Add GST, Remove GST, GST Amount, GST Inclusive, GST Exclusive, or Reverse GST).',
    'Enter the amount and select the GST slab (0%, 3%, 5%, 12%, 18%, or 28%).',
    'Select Calculate GST to see the base price, tax amount, CGST/SGST split, and total.',
  ],
  faqs: [
    [
      'What is the difference between GST inclusive and GST exclusive?',
      'GST exclusive means tax is added on top of the base price; GST inclusive means tax is already included in the final price.',
    ],
    [
      'How does Reverse GST calculation work?',
      'To find the taxable value from a GST-inclusive invoice total, divide the final amount by (1 + GST Rate ÷ 100).',
    ],
    [
      'How is CGST and SGST split?',
      'For intra-state supplies, total GST is split equally into 50% CGST and 50% SGST (for example, 18% GST = 9% CGST + 9% SGST).',
    ],
  ],
};
