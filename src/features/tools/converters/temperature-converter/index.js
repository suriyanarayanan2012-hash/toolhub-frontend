import { Thermometer } from 'lucide-react';

const UNIT_OPTIONS = [
  { value: 'C', label: 'Celsius (°C)' },
  { value: 'F', label: 'Fahrenheit (°F)' },
  { value: 'K', label: 'Kelvin (K)' },
];

const COOKING_UNIT_OPTIONS = [
  { value: 'C', label: 'Celsius (°C)' },
  { value: 'F', label: 'Fahrenheit (°F)' },
];

const STANDARD_PAIRS = [
  { value: 'C-F', label: 'Celsius → Fahrenheit (°C → °F)' },
  { value: 'F-C', label: 'Fahrenheit → Celsius (°F → °C)' },
  { value: 'C-K', label: 'Celsius → Kelvin (°C → K)' },
  { value: 'K-C', label: 'Kelvin → Celsius (K → °C)' },
  { value: 'F-K', label: 'Fahrenheit → Kelvin (°F → K)' },
  { value: 'K-F', label: 'Kelvin → Fahrenheit (K → °F)' },
];

const MODE_HINTS = {
  standard: 'Pick any Celsius, Fahrenheit, or Kelvin conversion pair',
  multi: 'Example: 100°C → 212°F → 373.15 K',
  difference: 'Convert temperature changes (ΔT) for science & engineering',
  cooking: 'Oven temperature conversion with baking & roasting references',
  custom: 'Enter a temperature and pick source & target units manually',
};

function unitSymbol(u) {
  return u === 'K' ? 'K' : `°${u}`;
}

function validateAbsoluteZero(v, unit) {
  if (
    !Number.isFinite(v) ||
    (unit === 'K' && v < 0) ||
    (unit === 'C' && v < -273.15) ||
    (unit === 'F' && v < -459.67)
  ) {
    throw Error('Enter a valid temperature at or above absolute zero.');
  }
}

function toCelsius(v, unit) {
  if (unit === 'C') return v;
  if (unit === 'F') return ((v - 32) * 5) / 9;
  return v - 273.15;
}

function fromCelsius(c, unit) {
  if (unit === 'C') return c;
  if (unit === 'F') return (c * 9) / 5 + 32;
  return c + 273.15;
}

function formulaText(v, from, to, result) {
  const f = `${v} ${unitSymbol(from)}`;
  const r = `${result.toFixed(2)} ${unitSymbol(to)}`;
  if (from === to) return `${f} = ${r}`;
  if (from === 'C' && to === 'F') return `(${v} × 9/5) + 32 = ${r}`;
  if (from === 'F' && to === 'C') return `(${v} − 32) × 5/9 = ${r}`;
  if (from === 'C' && to === 'K') return `${v} + 273.15 = ${r}`;
  if (from === 'K' && to === 'C') return `${v} − 273.15 = ${r}`;
  if (from === 'F' && to === 'K') return `(${v} − 32) × 5/9 + 273.15 = ${r}`;
  return `(${v} − 273.15) × 9/5 + 32 = ${r}`;
}

function cookingGuide(celsius) {
  if (celsius < 120) return ['Warm / Dehydrate', 'Below 120°C (250°F) · Keep warm / slow dry'];
  if (celsius < 150) return ['Very Slow Oven', '120–149°C (250–300°F) · Gas Mark 1–2 · Meringues'];
  if (celsius < 175) return ['Slow Oven', '150–174°C (300–345°F) · Gas Mark 2–3 · Slow roasts'];
  if (celsius < 200) return ['Moderate Oven', '175–199°C (350–390°F) · Gas Mark 4–5 · Cakes & cookies'];
  if (celsius < 230) return ['Hot Oven', '200–229°C (390–445°F) · Gas Mark 6–7 · Bread & pastries'];
  return ['Very Hot / Broil', '230°C+ (450°F+) · Gas Mark 8–9 · Pizza & searing'];
}

export default {
  key: 'temperature',
  slug: 'temperature-converter',
  name: 'Temperature converter',
  category: 'Converters',
  tone: 'orange',
  icon: Thermometer,
  livePreview: true,
  description:
    'Convert between Celsius, Fahrenheit and Kelvin, compare all three scales, or convert oven and delta temperatures.',
  seo: 'Free temperature converter for Celsius, Fahrenheit, Kelvin, multi-unit view, temperature differences, and cooking oven temperatures.',
  longDescription:
    'Convert between Celsius, Fahrenheit, and Kelvin in your browser with instant results across Standard, Multi-Unit, Temperature Difference, Cooking, and Custom modes.',
  fields: [
    {
      name: 'mode',
      label: 'Select conversion mode',
      type: 'pills',
      default: 'standard',
      hint: (v) => MODE_HINTS[v.mode || 'standard'],
      options: [
        { value: 'standard', label: 'Standard', slug: 'temperature-converter' },
        { value: 'multi', label: 'Multi-Unit', slug: 'multi-unit-temperature-converter' },
        { value: 'difference', label: 'Difference', slug: 'temperature-difference-converter' },
        { value: 'cooking', label: 'Cooking', slug: 'cooking-temperature-converter' },
        { value: 'custom', label: 'Custom', slug: 'custom-temperature-converter' },
      ],
    },
    {
      name: 'pair',
      label: 'Conversion pair',
      type: 'select',
      default: 'C-F',
      wide: true,
      visible: (v) => (v.mode || 'standard') === 'standard',
      options: STANDARD_PAIRS,
    },
    {
      name: 'value',
      label: (v) =>
        v.mode === 'difference'
          ? 'Temperature difference (ΔT)'
          : v.mode === 'cooking'
            ? 'Oven temperature'
            : 'Temperature',
      placeholder: (v) => (v.mode === 'cooking' ? 'e.g. 180' : 'e.g. 25'),
      wide: (v) => (v.mode || 'standard') === 'standard',
    },
    {
      name: 'from',
      label: (v) => (v.mode === 'cooking' ? 'Oven unit' : 'From'),
      type: 'select',
      default: 'C',
      visible: (v) => ['multi', 'difference', 'cooking', 'custom'].includes(v.mode),
      options: UNIT_OPTIONS,
    },
    {
      name: 'to',
      label: 'To',
      type: 'select',
      default: 'F',
      visible: (v) => ['difference', 'custom'].includes(v.mode),
      options: UNIT_OPTIONS,
    },
  ],
  action: 'Convert',
  run: ({ mode, pair = 'C-F', value, from = 'C', to = 'F' }) => {
    const v = Number(value);

    // Backward-compatible direct call (e.g. unit tests without mode)
    if (!mode) {
      validateAbsoluteZero(v, from);
      const c = toCelsius(v, from);
      const x = fromCelsius(c, to);
      return `${x.toFixed(2)} ${unitSymbol(to)}`;
    }

    if (mode === 'standard') {
      const [src, dst] = String(pair || 'C-F').split('-');
      validateAbsoluteZero(v, src);
      const c = toCelsius(v, src);
      const x = fromCelsius(c, dst);
      return {
        Result: `${x.toFixed(2)} ${unitSymbol(dst)}`,
        Formula: formulaText(v, src, dst, x),
      };
    }

    if (mode === 'multi') {
      validateAbsoluteZero(v, from);
      const c = toCelsius(v, from);
      const f = fromCelsius(c, 'F');
      const k = fromCelsius(c, 'K');
      return {
        'Celsius (°C)': `${c.toFixed(2)} °C`,
        'Fahrenheit (°F)': `${f.toFixed(2)} °F`,
        'Kelvin (K)': `${k.toFixed(2)} K`,
      };
    }

    if (mode === 'difference') {
      if (!Number.isFinite(v)) throw Error('Enter a valid temperature difference.');
      const deltaC = from === 'F' ? (v * 5) / 9 : v;
      const deltaF = (deltaC * 9) / 5;
      const deltaK = deltaC;
      const outVal = to === 'F' ? deltaF : to === 'K' ? deltaK : deltaC;
      return {
        'Converted difference': `${outVal.toFixed(2)} Δ${unitSymbol(to)}`,
        'Celsius / Kelvin change': `${deltaC.toFixed(2)} Δ°C (${deltaK.toFixed(2)} ΔK)`,
        'Fahrenheit change': `${deltaF.toFixed(2)} Δ°F`,
        Note: '1 °C change = 1 K change = 1.8 °F change',
      };
    }

    if (mode === 'cooking') {
      const src = from === 'F' ? 'F' : 'C';
      const dst = src === 'C' ? 'F' : 'C';
      validateAbsoluteZero(v, src);
      const c = toCelsius(v, src);
      const x = fromCelsius(c, dst);
      const [level, ref] = cookingGuide(c);
      return {
        'Converted oven temp': `${Math.round(x)} ${unitSymbol(dst)} (${x.toFixed(1)} ${unitSymbol(dst)})`,
        'Cooking level': level,
        'Common reference': ref,
      };
    }

    // Custom mode
    validateAbsoluteZero(v, from);
    const c = toCelsius(v, from);
    const x = fromCelsius(c, to);
    return {
      Result: `${x.toFixed(2)} ${unitSymbol(to)}`,
      Formula: formulaText(v, from, to, x),
    };
  },
  steps: [
    'Choose a temperature mode (Standard, Multi-Unit, Difference, Cooking, or Custom).',
    'Enter the temperature value and select the unit(s).',
    'View instant results and formulas below.',
  ],
  faqs: [
    ['What is absolute zero?', 'Absolute zero is 0 Kelvin, equivalent to −273.15 °C or −459.67 °F.'],
    [
      'Why is a temperature difference different from a regular conversion?',
      'A 10 °C temperature rise equals an 18 °F rise (and 10 K rise) because the +32 offset cancels out when measuring differences.',
    ],
  ],
};
