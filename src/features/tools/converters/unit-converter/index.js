import { Ruler } from 'lucide-react';

// 20 unit conversion categories (12 core + 8 advanced), all calculated locally
const UNIT_GROUPS = {
  length: {
    label: 'Length',
    slug: 'unit-converter',
    hint: 'mm, cm, m, km, inch, foot, yard, mile',
    defaults: ['km', 'mile'],
    units: {
      mm: 0.001,
      cm: 0.01,
      m: 1,
      km: 1000,
      inch: 0.0254,
      foot: 0.3048,
      yard: 0.9144,
      mile: 1609.344,
    },
  },
  weight: {
    label: 'Weight',
    slug: 'weight-converter',
    hint: 'mg, g, kg, tonne, ounce, pound, stone',
    defaults: ['kg', 'pound'],
    units: {
      mg: 0.000001,
      g: 0.001,
      kg: 1,
      tonne: 1000,
      ounce: 0.0283495231,
      pound: 0.45359237,
      stone: 6.35029318,
    },
  },
  volume: {
    label: 'Volume',
    slug: 'volume-converter',
    hint: 'mL, L, m³, US gallon, US quart, cup, fluid ounce',
    defaults: ['L', 'US gallon'],
    units: {
      mL: 0.001,
      L: 1,
      'm³': 1000,
      'US gallon': 3.785411784,
      'US quart': 0.946352946,
      cup: 0.2365882365,
      'fluid ounce': 0.0295735296,
    },
  },
  area: {
    label: 'Area',
    slug: 'area-converter',
    hint: 'mm², cm², m², km², hectare, acre, square feet, cent, ground, square yard',
    defaults: ['m²', 'square feet'],
    units: {
      'mm²': 0.000001,
      'cm²': 0.0001,
      'm²': 1,
      'km²': 1000000,
      hectare: 10000,
      acre: 4046.8564224,
      'square feet': 0.09290304,
      cent: 40.468564224,
      ground: 222.967296,
      'square yard': 0.83612736,
    },
  },
  speed: {
    label: 'Speed',
    slug: 'speed-converter',
    hint: 'm/s, km/h, mph, knots, ft/s',
    defaults: ['km/h', 'mph'],
    units: {
      'm/s': 1,
      'km/h': 1 / 3.6,
      mph: 0.44704,
      knots: 0.5144444444,
      'ft/s': 0.3048,
    },
  },
  time: {
    label: 'Time',
    slug: 'time-converter',
    hint: 'Milliseconds, seconds, minutes, hours, days, weeks',
    defaults: ['hours', 'minutes'],
    units: {
      Milliseconds: 0.001,
      seconds: 1,
      minutes: 60,
      hours: 3600,
      days: 86400,
      weeks: 604800,
    },
  },
  data: {
    label: 'Data Storage',
    slug: 'data-storage-converter',
    hint: 'bit, byte, KB, MB, GB, TB, PB (binary 1024-based)',
    defaults: ['GB', 'MB'],
    units: {
      bit: 1 / 8,
      byte: 1,
      KB: 1024,
      MB: 1024 ** 2,
      GB: 1024 ** 3,
      TB: 1024 ** 4,
      PB: 1024 ** 5,
    },
  },
  pressure: {
    label: 'Pressure',
    slug: 'pressure-converter',
    hint: 'Pa, kPa, bar, PSI, atm, mmHg',
    defaults: ['bar', 'PSI'],
    units: {
      Pa: 1,
      kPa: 1000,
      bar: 100000,
      PSI: 6894.757293,
      atm: 101325,
      mmHg: 133.3223874,
    },
  },
  energy: {
    label: 'Energy',
    slug: 'energy-converter',
    hint: 'Joule, kilojoule, calorie, kilocalorie, Wh, kWh',
    defaults: ['kWh', 'kilojoule'],
    units: {
      Joule: 1,
      kilojoule: 1000,
      calorie: 4.184,
      kilocalorie: 4184,
      Wh: 3600,
      kWh: 3600000,
    },
  },
  power: {
    label: 'Power',
    slug: 'power-converter',
    hint: 'Watt, kilowatt, megawatt, horsepower',
    defaults: ['kilowatt', 'horsepower'],
    units: {
      Watt: 1,
      kilowatt: 1000,
      megawatt: 1000000,
      horsepower: 745.699872,
    },
  },
  angle: {
    label: 'Angle',
    slug: 'angle-converter',
    hint: 'Degree, radian, gradian, arcminute, arcsecond',
    defaults: ['Degree', 'radian'],
    units: {
      Degree: 1,
      radian: 180 / Math.PI,
      gradian: 0.9,
      arcminute: 1 / 60,
      arcsecond: 1 / 3600,
    },
  },
  frequency: {
    label: 'Frequency',
    slug: 'frequency-converter',
    hint: 'Hz, kHz, MHz, GHz, THz',
    defaults: ['MHz', 'GHz'],
    units: {
      Hz: 1,
      kHz: 1e3,
      MHz: 1e6,
      GHz: 1e9,
      THz: 1e12,
    },
  },
  force: {
    label: 'Force',
    slug: 'force-converter',
    hint: 'Newton, kilonewton, pound-force',
    defaults: ['Newton', 'pound-force'],
    units: {
      Newton: 1,
      kilonewton: 1000,
      'pound-force': 4.448221615,
    },
  },
  torque: {
    label: 'Torque',
    slug: 'torque-converter',
    hint: 'Nm, lb-ft, lb-in',
    defaults: ['Nm', 'lb-ft'],
    units: {
      Nm: 1,
      'lb-ft': 1.355817948,
      'lb-in': 0.112984829,
    },
  },
  fuel: {
    label: 'Fuel Economy',
    slug: 'fuel-economy-converter',
    hint: 'km/L, L/100 km, MPG (US), MPG (UK)',
    defaults: ['km/L', 'MPG (US)'],
    units: {
      'km/L': 1,
      'L/100 km': 'inverse_100',
      'MPG (US)': 0.425143707,
      'MPG (UK)': 0.35400619,
    },
  },
  density: {
    label: 'Density',
    slug: 'density-converter',
    hint: 'kg/m³, g/cm³, g/mL',
    defaults: ['kg/m³', 'g/cm³'],
    units: {
      'kg/m³': 1,
      'g/cm³': 1000,
      'g/mL': 1000,
    },
  },
  resolution: {
    label: 'Digital Resolution',
    slug: 'digital-resolution-converter',
    hint: 'DPI, PPI, pixels per cm',
    defaults: ['DPI', 'pixels per cm'],
    units: {
      DPI: 1,
      PPI: 1,
      'pixels per cm': 2.54,
    },
  },
  current: {
    label: 'Electric Current',
    slug: 'electric-current-converter',
    hint: 'Ampere, milliampere, microampere',
    defaults: ['Ampere', 'milliampere'],
    units: {
      Ampere: 1,
      milliampere: 0.001,
      microampere: 0.000001,
    },
  },
  voltage: {
    label: 'Voltage',
    slug: 'voltage-converter',
    hint: 'Volt, millivolt, kilovolt',
    defaults: ['Volt', 'kilovolt'],
    units: {
      Volt: 1,
      millivolt: 0.001,
      kilovolt: 1000,
    },
  },
  resistance: {
    label: 'Electric Resistance',
    slug: 'electric-resistance-converter',
    hint: 'Ohm, kilo-ohm, mega-ohm',
    defaults: ['Ohm', 'kilo-ohm'],
    units: {
      Ohm: 1,
      'kilo-ohm': 1000,
      'mega-ohm': 1000000,
    },
  },
};

// Legacy short aliases for direct unit calls / tests
const LEGACY_ALIASES = {
  in: ['length', 'inch'],
  ft: ['length', 'foot'],
  mi: ['length', 'mile'],
  lb: ['weight', 'pound'],
  oz: ['weight', 'ounce'],
  l: ['volume', 'L'],
  ml: ['volume', 'mL'],
  gal: ['volume', 'US gallon'],
};

function findUnitGroup(unitKey) {
  if (LEGACY_ALIASES[unitKey]) {
    const [g, mapped] = LEGACY_ALIASES[unitKey];
    return [g, mapped];
  }
  for (const [groupKey, group] of Object.entries(UNIT_GROUPS)) {
    if (Object.prototype.hasOwnProperty.call(group.units, unitKey)) {
      return [groupKey, unitKey];
    }
  }
  return [null, unitKey];
}

function formatNumber(n) {
  return n.toLocaleString(undefined, { maximumFractionDigits: 6 });
}

export const landUnitRoutes = [
  {
    slug: 'sqft-to-cent-converter',
    mode: 'area',
    name: 'Square Feet to Cent Converter',
    defaultValues: { from: 'square feet', to: 'cent' },
    seoTitle: 'Square Feet to Cent Converter (Sq Ft to Cent Calculator) | DailyTools Hub',
    seoDescription:
      'Convert Square Feet (sq ft) to Cent accurately (1 Cent = 435.6 sq ft) for land and plot area calculations.',
  },
  {
    slug: 'cent-to-sqft-converter',
    mode: 'area',
    name: 'Cent to Square Feet Converter',
    defaultValues: { from: 'cent', to: 'square feet' },
    seoTitle: 'Cent to Square Feet Converter (1 Cent = 435.6 Sq Ft) | DailyTools Hub',
    seoDescription:
      'Convert land measurements from Cent to Square Feet (sq ft) instantly in your browser.',
  },
  {
    slug: 'acre-to-cent-converter',
    mode: 'area',
    name: 'Acre to Cent Converter',
    defaultValues: { from: 'acre', to: 'cent' },
    seoTitle: 'Acre to Cent Converter (1 Acre = 100 Cents) | DailyTools Hub',
    seoDescription:
      'Convert land area from Acre to Cent accurately (1 Acre = 100 Cents) for agricultural and real estate plots.',
  },
  {
    slug: 'sqft-to-ground-converter',
    mode: 'area',
    name: 'Square Feet to Ground Converter',
    defaultValues: { from: 'square feet', to: 'ground' },
    seoTitle: 'Square Feet to Ground Converter (1 Ground = 2,400 Sq Ft) | DailyTools Hub',
    seoDescription:
      'Convert Square Feet to Ground (Tamil Nadu standard: 1 Ground = 2,400 sq ft) instantly.',
  },
];

export default {
  key: 'unit',
  slug: 'unit-converter',
  name: 'Unit converter',
  category: 'Converters',
  tone: 'blue',
  icon: Ruler,
  livePreview: true,
  description:
    'Convert across 20 measurement categories including length, weight, volume, area, speed, time, data storage, pressure, energy, power, and more.',
  seo: 'Free online unit converter for length, weight, volume, area, speed, time, data storage, pressure, energy, power, angle, frequency, and engineering units.',
  longDescription:
    'Switch between 20 everyday and scientific unit categories directly in your browser with instant, accurate conversions.',
  onModeChange: (nextMode) => {
    const grp = UNIT_GROUPS[nextMode] || UNIT_GROUPS.length;
    return {
      from: grp.defaults[0],
      to: grp.defaults[1],
    };
  },
  fields: [
    {
      name: 'mode',
      label: 'Select unit category',
      type: 'pills',
      default: 'length',
      hint: (v) => UNIT_GROUPS[v.mode || 'length']?.hint || '',
      options: Object.entries(UNIT_GROUPS).map(([value, g]) => ({
        value,
        label: g.label,
        slug: g.slug,
      })),
    },
    { name: 'value', label: 'Value', placeholder: 'e.g. 12.5', wide: true },
    {
      name: 'from',
      label: 'From',
      type: 'select',
      default: 'km',
      options: (v) => {
        const grp = UNIT_GROUPS[v.mode || 'length'] || UNIT_GROUPS.length;
        return Object.keys(grp.units).map((u) => ({ value: u, label: u }));
      },
    },
    {
      name: 'to',
      label: 'To',
      type: 'select',
      default: 'mile',
      options: (v) => {
        const grp = UNIT_GROUPS[v.mode || 'length'] || UNIT_GROUPS.length;
        return Object.keys(grp.units).map((u) => ({ value: u, label: u }));
      },
    },
  ],
  action: 'Convert',
  run: ({ mode, value, from, to }) => {
    const n = Number(value);
    if (!Number.isFinite(n)) throw Error('Enter a valid number.');

    const [fromGroup, mappedFrom] = findUnitGroup(from);
    const [toGroup, mappedTo] = findUnitGroup(to);
    if (!fromGroup || !toGroup || fromGroup !== toGroup) {
      throw Error('Select two compatible units from the same category.');
    }

    const grp = UNIT_GROUPS[fromGroup];
    let result;
    if (fromGroup === 'fuel') {
      if (n <= 0) throw Error('Enter a positive fuel economy value.');
      const kmPerL =
        mappedFrom === 'L/100 km' ? 100 / n : n * grp.units[mappedFrom];
      result = mappedTo === 'L/100 km' ? 100 / kmPerL : kmPerL / grp.units[mappedTo];
    } else {
      result = (n * grp.units[mappedFrom]) / grp.units[mappedTo];
    }

    const formatted = `${formatNumber(result)} ${to}`;
    // Preserve string return for direct unit calls without mode (e.g. unit tests)
    if (!mode) return formatted;

    return {
      Result: formatted,
      Category: grp.label,
      Conversion: `${formatNumber(n)} ${from} = ${formatted}`,
    };
  },
  steps: [
    'Select a measurement category (Length, Weight, Volume, Area, Speed, Data, Pressure, etc.).',
    'Enter the value to convert.',
    'Choose the source and target units for instant results.',
  ],
  faqs: [
    [
      'How are data storage units calculated?',
      'Data storage uses standard binary multiples (1 KB = 1,024 bytes, 1 MB = 1,024 KB, 1 GB = 1,024 MB).',
    ],
    [
      'Can I convert between different categories like kg and meters?',
      'No. Select a matching category from the mode bar to convert compatible units.',
    ],
  ],
};
