import { KeyRound } from 'lucide-react';

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()-_=+[]{}?';
const AMBIGUOUS = /[0O1lI]/g;

const WORDS = [
  'River', 'Coffee', 'Planet', 'Forest', 'Silver', 'Meadow', 'Canyon', 'Harbor',
  'Summit', 'Breeze', 'Lantern', 'Compass', 'Timber', 'Glacier', 'Falcon', 'Marble',
  'Pebble', 'Orchard', 'Horizon', 'Beacon', 'velvet', 'Thunder', 'Coral', 'Anchor',
  'Cedar', 'Quartz', 'Spark', 'Winter', 'Autumn', 'Willow', 'Bridge', 'Castle',
  'Cloud', 'Desert', 'Emerald', 'Garden', 'Island', 'Jungle', 'Lagoon', 'Mirror',
  'Nectar', 'Ocean', 'Prairie', 'Rocket', 'Shadow', 'Temple', 'Valley', 'Zephyr',
  'Amber', 'Blossom', 'Cobalt', 'Dolphin', 'Echo', 'Feather', 'Granite', 'Harvest',
  'Indigo', 'Jasper', 'Kestrel', 'Lotus', 'Monarch', 'Nimbus', 'Olive', 'Phoenix',
];

const MODE_META = {
  strong: {
    slug: 'password-generator',
    label: 'Strong Password',
    hint: 'Uppercase, lowercase, numbers, and symbols (e.g. G7#mP9!xQ2@v)',
  },
  simple: {
    slug: 'simple-password-generator',
    label: 'Simple Password',
    hint: 'Easy-to-type letters and numbers without symbols (e.g. K8mP4xR9tB)',
  },
  pin: {
    slug: 'pin-generator',
    label: 'PIN Generator',
    hint: 'Random numeric PINs: 4-digit, 6-digit, 8-digit, or custom length',
  },
  passphrase: {
    slug: 'passphrase-generator',
    label: 'Passphrase',
    hint: 'Memorable random word passphrases (e.g. River-Coffee-Planet-72)',
  },
  custom: {
    slug: 'custom-password-generator',
    label: 'Custom',
    hint: 'Pick your own character types, length, and ambiguity filter',
  },
  bulk: {
    slug: 'bulk-password-generator',
    label: 'Bulk Generator',
    hint: 'Generate multiple unique passwords and download as TXT or CSV',
  },
};

function cryptoRandInt(max) {
  const limit = Math.floor(0x100000000 / max) * max;
  const buf = new Uint32Array(1);
  let v;
  do {
    crypto.getRandomValues(buf);
    v = buf[0];
  } while (v >= limit);
  return v % max;
}

function pickChar(pool) {
  return pool[cryptoRandInt(pool.length)];
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = cryptoRandInt(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function generateFromPools(length, pools) {
  const combined = pools.join('');
  if (!combined.length) throw Error('Select at least one character type.');
  const chars = [];
  for (const pool of pools) {
    if (chars.length < length) chars.push(pickChar(pool));
  }
  while (chars.length < length) {
    chars.push(pickChar(combined));
  }
  return shuffleArray(chars).join('');
}

export default {
  key: 'password',
  slug: 'password-generator',
  name: 'Password generator',
  category: 'Generators',
  tone: 'pink',
  icon: KeyRound,
  description:
    'Generate strong passwords, simple passwords, numeric PINs, passphrases, custom rules, or bulk TXT/CSV lists.',
  seo: 'Free cryptographic password generator: strong passwords, simple alphanumeric, 4/6/8-digit PINs, passphrases, custom rules, and bulk TXT/CSV export.',
  longDescription:
    'Generate secure passwords locally using your browser’s cryptographic random generator (`crypto.getRandomValues`). Nothing is ever sent to a server or stored.',
  fields: [
    {
      name: 'mode',
      label: 'Select generator mode',
      type: 'pills',
      default: 'strong',
      options: Object.entries(MODE_META).map(([value, m]) => ({
        value,
        label: m.label,
        slug: m.slug,
      })),
      hint: (v) => (MODE_META[v.mode || 'strong'] || MODE_META.strong).hint,
    },
    {
      name: 'length',
      label: 'Password length',
      type: 'number',
      default: 16,
      min: 4,
      max: 128,
      visible: (v) => ['strong', 'simple', 'custom', 'bulk'].includes(v.mode || 'strong'),
    },
    {
      name: 'symbols',
      label: 'Include symbols',
      type: 'select',
      default: 'yes',
      options: [
        { value: 'yes', label: 'Yes (!@#$...)' },
        { value: 'no', label: 'No' },
      ],
      visible: (v) => ['strong', 'bulk'].includes(v.mode || 'strong'),
    },
    {
      name: 'pinPreset',
      label: 'PIN length',
      type: 'chips',
      default: '4',
      options: [
        { value: '4', label: '4-digit PIN' },
        { value: '6', label: '6-digit PIN' },
        { value: '8', label: '8-digit PIN' },
        { value: 'custom', label: 'Custom length' },
      ],
      visible: (v) => v.mode === 'pin',
    },
    {
      name: 'pinLength',
      label: 'Custom PIN length',
      type: 'number',
      default: 10,
      min: 3,
      max: 24,
      wide: true,
      visible: (v) => v.mode === 'pin' && v.pinPreset === 'custom',
    },
    {
      name: 'wordCount',
      label: 'Number of words',
      type: 'number',
      default: 3,
      min: 3,
      max: 10,
      visible: (v) => v.mode === 'passphrase',
    },
    {
      name: 'separator',
      label: 'Word separator',
      type: 'select',
      default: '-',
      options: [
        { value: '-', label: 'Hyphen (-)' },
        { value: '_', label: 'Underscore (_)' },
        { value: '.', label: 'Dot (.)' },
        { value: ' ', label: 'Space' },
      ],
      visible: (v) => v.mode === 'passphrase',
    },
    {
      name: 'addNumber',
      label: 'Add random number suffix',
      type: 'segmented',
      default: 'yes',
      options: [
        { value: 'yes', label: 'Yes (e.g. -72)' },
        { value: 'no', label: 'Words only' },
      ],
      visible: (v) => v.mode === 'passphrase',
    },
    {
      name: 'customRules',
      label: 'Character options',
      type: 'checkbox-group',
      required: false,
      options: [
        { name: 'includeUpper', label: 'Uppercase (A–Z)' },
        { name: 'includeLower', label: 'Lowercase (a–z)' },
        { name: 'includeNumbers', label: 'Numbers (0–9)' },
        { name: 'includeSymbols', label: 'Symbols (!@#$...)' },
        { name: 'excludeAmbiguous', label: 'Avoid 0, O, 1, l, I' },
      ],
      visible: (v) => v.mode === 'custom',
    },
    {
      name: 'bulkCount',
      label: 'How many passwords',
      type: 'number',
      default: 10,
      min: 2,
      max: 100,
      visible: (v) => v.mode === 'bulk',
    },
    {
      name: 'exportFormat',
      label: 'Download format',
      type: 'segmented',
      default: 'txt',
      options: [
        { value: 'txt', label: 'TXT (.txt)' },
        { value: 'csv', label: 'CSV (.csv)' },
      ],
      visible: (v) => v.mode === 'bulk',
    },
  ],
  action: 'Generate password',
  run: ({
    mode = 'strong',
    length = 16,
    symbols = 'yes',
    pinPreset = '4',
    pinLength = 10,
    wordCount = 3,
    separator = '-',
    addNumber = 'yes',
    includeUpper = true,
    includeLower = true,
    includeNumbers = true,
    includeSymbols = false,
    excludeAmbiguous = false,
    bulkCount = 10,
    exportFormat = 'txt',
  }) => {
    if (mode === 'pin') {
      const len = pinPreset === 'custom' ? Number(pinLength) : Number(pinPreset);
      if (!Number.isInteger(len) || len < 3 || len > 24) {
        throw Error('Choose a PIN length between 3 and 24 digits.');
      }
      return Array.from({ length: len }, () => pickChar(NUMBERS)).join('');
    }

    if (mode === 'passphrase') {
      const count = Number(wordCount);
      if (!Number.isInteger(count) || count < 3 || count > 10) {
        throw Error('Choose between 3 and 10 words.');
      }
      const chosen = Array.from({ length: count }, () => {
        const w = WORDS[cryptoRandInt(WORDS.length)];
        return w.charAt(0).toUpperCase() + w.slice(1);
      });
      if (addNumber === 'yes') {
        chosen.push(String(10 + cryptoRandInt(90)));
      }
      return chosen.join(separator);
    }

    if (mode === 'simple') {
      const n = Number(length);
      if (!Number.isInteger(n) || n < 4 || n > 128) {
        throw Error('Choose a password length from 4 to 128.');
      }
      return generateFromPools(n, [
        UPPER.replace(AMBIGUOUS, ''),
        LOWER.replace(AMBIGUOUS, ''),
        NUMBERS.replace(AMBIGUOUS, ''),
      ]);
    }

    if (mode === 'custom') {
      const n = Number(length);
      if (!Number.isInteger(n) || n < 4 || n > 128) {
        throw Error('Choose a password length from 4 to 128.');
      }
      const clean = (s) => (excludeAmbiguous ? s.replace(AMBIGUOUS, '') : s);
      const pools = [];
      if (includeUpper) pools.push(clean(UPPER));
      if (includeLower) pools.push(clean(LOWER));
      if (includeNumbers) pools.push(clean(NUMBERS));
      if (includeSymbols) pools.push(SYMBOLS);
      if (!pools.length) {
        throw Error('Select at least one character type (Uppercase, Lowercase, Numbers, or Symbols).');
      }
      return generateFromPools(n, pools);
    }

    if (mode === 'bulk') {
      const n = Number(length);
      const count = Number(bulkCount);
      if (!Number.isInteger(n) || n < 4 || n > 128) {
        throw Error('Choose a password length from 4 to 128.');
      }
      if (!Number.isInteger(count) || count < 2 || count > 100) {
        throw Error('Choose between 2 and 100 passwords.');
      }
      const pools = [
        UPPER.replace(AMBIGUOUS, ''),
        LOWER.replace(AMBIGUOUS, ''),
        NUMBERS.replace(AMBIGUOUS, ''),
      ];
      if (symbols === 'yes') pools.push(SYMBOLS);

      const set = new Set();
      let attempts = 0;
      while (set.size < count && attempts < count * 10) {
        set.add(generateFromPools(n, pools));
        attempts += 1;
      }
      const list = [...set];
      const isCsv = exportFormat === 'csv';
      const fileText = isCsv
        ? `index,password\n${list.map((p, i) => `${i + 1},"${p.replace(/"/g, '""')}"`).join('\n')}`
        : list.join('\n');
      const blob = new Blob([fileText], {
        type: isCsv ? 'text/csv;charset=utf-8' : 'text/plain;charset=utf-8',
      });
      return {
        download: URL.createObjectURL(blob),
        filename: `passwords.${isCsv ? 'csv' : 'txt'}`,
        _downloadLabel: `Download ${isCsv ? 'CSV' : 'TXT'}`,
        'Generated count': `${list.length} unique passwords`,
        Passwords: list.join('\n'),
      };
    }

    // Strong mode (default; compatible with direct calls)
    const n = Number(length);
    if (!Number.isInteger(n) || n < 4 || n > 128) {
      throw Error('Choose a password length from 4 to 128.');
    }
    const pools = [
      UPPER.replace(AMBIGUOUS, ''),
      LOWER.replace(AMBIGUOUS, ''),
      NUMBERS.replace(AMBIGUOUS, ''),
    ];
    if (symbols === 'yes') pools.push(SYMBOLS);
    return generateFromPools(n, pools);
  },
  steps: [
    'Choose a generator mode (Strong, Simple, PIN, Passphrase, Custom, or Bulk).',
    'Adjust length, word count, or character rules.',
    'Select Generate password, then copy or download the result.',
  ],
  faqs: [
    [
      'Is any generated password saved or sent over the network?',
      'No. All passwords, PINs, and passphrases are generated locally in your browser using `crypto.getRandomValues`.',
    ],
    [
      'How do I export multiple passwords?',
      'Switch to Bulk Generator, set how many passwords you need, pick TXT or CSV, and click Download.',
    ],
  ],
};
