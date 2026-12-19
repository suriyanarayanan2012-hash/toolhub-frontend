import {
  Percent,
  Cake,
  Banknote,
  Receipt,
  Tag,
  Ruler,
  Thermometer,
  Coins,
  Image as ImageIcon,
  Minimize2,
  FileText,
  CaseSensitive,
  QrCode,
  KeyRound,
  CalendarDays,
} from 'lucide-react';
import percentage from './calculators/percentage-calculator/index.js';
import emi, { emiPresetRoutes } from './calculators/emi-calculator/index.js';
import gst, { gstPresetRoutes } from './calculators/gst-calculator/index.js';
import discount from './calculators/discount-calculator/index.js';
import unit, { landUnitRoutes } from './converters/unit-converter/index.js';
import temperature from './converters/temperature-converter/index.js';
import currency, { currencyPairRoutes } from './converters/currency-converter/index.js';
import resizer, { examPresetRoutes } from './image-tools/image-resizer/index.js';
import compressor, { convertRoutes } from './image-tools/image-compressor/index.js';
import age, { agePresetRoutes } from './calculators/age-calculator/index.js';
import words from './text-tools/word-counter/index.js';
import cases from './text-tools/case-converter/index.js';
import qr from './generators/qr-code-generator/index.js';
import password from './generators/password-generator/index.js';
import dateDifference from './date-tools/date-difference/index.js';
const entries = [
  percentage,
  age,
  emi,
  gst,
  discount,
  unit,
  temperature,
  currency,
  resizer,
  compressor,
  words,
  cases,
  qr,
  password,
  dateDifference,
];
const iconMap = {
  percentage: Percent,
  age: Cake,
  emi: Banknote,
  gst: Receipt,
  discount: Tag,
  unit: Ruler,
  temperature: Thermometer,
  currency: Coins,
  resizer: ImageIcon,
  compressor: Minimize2,
  words: FileText,
  cases: CaseSensitive,
  qr: QrCode,
  password: KeyRound,
  dateDifference: CalendarDays,
};
export const toolList = entries.map((tool) => ({ ...tool, icon: iconMap[tool.key] }));
const EXTRA_MODE_SEARCH_TERMS = {
  'upi-qr-code-generator': 'gpay google pay phonepe paytm bhim payment upi qr code',
  'whatsapp-qr-code-generator': 'wa me whatsapp chat business message qr code',
  'sqft-to-cent-converter': '1 cent 435.6 sq ft square feet land area tamil nadu kerala plot',
  'cent-to-sqft-converter': 'cent to square feet sq ft land measurement patta',
  'sqft-to-ground-converter': '1 ground 2400 sq ft chennai tamil nadu plot size',
  'acre-to-cent-converter': '1 acre 100 cents agricultural plot land conversion',
  'gold-gst-calculator': '3 percent gold gst jewellery making charges wastage hallmark bill',
  'govt-exam-age-calculator': 'tnpsc ssc upsc ibps exam age limit cutoff eligibility',
  'home-loan-emi-calculator': 'housing loan sbi hdfc icici monthly emi interest',
  'usd-to-inr-converter': 'us dollar to indian rupee live exchange rate',
  'aed-to-inr-converter': 'dubai uae dirham to indian rupee exchange rate',
};

function mapPresetRoutes(routes, parentTool, keyPrefix) {
  return routes.map((r) => ({
    key: `${keyPrefix}:${r.slug}`,
    slug: r.slug,
    parentSlug: parentTool.slug,
    mode: r.mode,
    defaultValues: r.defaultValues,
    defaultFormat: r.format,
    seoTitle: r.seoTitle,
    seoDescription: r.seoDescription,
    name: r.name,
    parentName: parentTool.name,
    category: parentTool.category,
    tone: parentTool.tone,
    icon: iconMap[parentTool.key],
    to: `/tools/${r.slug}`,
    searchText: `${r.name} ${r.slug.replace(/-/g, ' ')} ${parentTool.name} ${parentTool.category} ${EXTRA_MODE_SEARCH_TERMS[r.slug] || ''}`.toLowerCase(),
  }));
}

export const toolModeLinks = [
  ...toolList.flatMap((tool) => {
    const modeField = tool.fields.find((f) => f.type === 'pills');
    if (!modeField) return [];
    return modeField.options.map((opt) => {
      const modeSlug = opt.slug || tool.slug;
      return {
        key: `${tool.slug}:${opt.value}`,
        slug: modeSlug,
        parentSlug: tool.slug,
        mode: opt.value,
        name: opt.label,
        parentName: tool.name,
        category: tool.category,
        tone: tool.tone,
        icon: tool.icon,
        to: `/tools/${modeSlug}`,
        searchText: `${opt.label} ${modeSlug.replace(/-/g, ' ')} ${tool.name} ${tool.category} ${tool.description} ${EXTRA_MODE_SEARCH_TERMS[modeSlug] || ''}`.toLowerCase(),
      };
    });
  }),
  ...mapPresetRoutes(
    convertRoutes.map((c) => ({
      slug: c.slug,
      mode: 'convert',
      format: c.format,
      defaultValues: { format: c.format },
      name: `${c.from} to ${c.to}`,
      seoTitle: `${c.from} to ${c.to} Converter | DailyTools Hub`,
      seoDescription: `Convert ${c.from} images to ${c.to} online for free in your browser. Fast, private compression and format conversion with instant download.`,
    })),
    compressor,
    'compressor:convert',
  ),
  ...mapPresetRoutes(examPresetRoutes.map((p) => ({ ...p, mode: 'exam_passport', defaultValues: { examPreset: p.preset } })), resizer, 'resizer:exam'),
  ...mapPresetRoutes(emiPresetRoutes, emi, 'emi:preset'),
  ...mapPresetRoutes(landUnitRoutes, unit, 'unit:land'),
  ...mapPresetRoutes(currencyPairRoutes, currency, 'currency:pair'),
  ...mapPresetRoutes(agePresetRoutes, age, 'age:preset'),
  ...mapPresetRoutes(gstPresetRoutes, gst, 'gst:preset'),
];
export const categories = [
  { name: 'Calculators', slug: 'calculators', count: 5 },
  { name: 'Converters', slug: 'converters', count: 3 },
  { name: 'Image tools', slug: 'image-tools', count: 2 },
  { name: 'Text tools', slug: 'text-tools', count: 2 },
  { name: 'Generators', slug: 'generators', count: 2 },
  { name: 'Date tools', slug: 'date-tools', count: 1 },
];
