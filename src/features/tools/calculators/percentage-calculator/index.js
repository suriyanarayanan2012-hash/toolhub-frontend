import { Percent } from 'lucide-react';

const MODE_META = {
  of: {
    slug: 'percentage-calculator',
    label: 'What is X% of Y?',
    hint: 'Example: What is 20% of 500? → 100',
    aLabel: 'Percentage (X%)',
    bLabel: 'Total value (Y)',
    aPlaceholder: 'e.g. 20',
    bPlaceholder: 'e.g. 500',
  },
  is_what_pct: {
    slug: 'x-is-what-percentage-of-y',
    label: 'X is what % of Y?',
    hint: 'Example: 50 is what % of 200? → 25%',
    aLabel: 'Part value (X)',
    bLabel: 'Total value (Y)',
    aPlaceholder: 'e.g. 50',
    bPlaceholder: 'e.g. 200',
  },
  increase: {
    slug: 'percentage-increase-calculator',
    label: '% Increase',
    hint: 'Example: 100 to 150 → 50% increase',
    aLabel: 'Original value',
    bLabel: 'New value',
    aPlaceholder: 'e.g. 100',
    bPlaceholder: 'e.g. 150',
  },
  decrease: {
    slug: 'percentage-decrease-calculator',
    label: '% Decrease',
    hint: 'Example: 200 to 150 → 25% decrease',
    aLabel: 'Original value',
    bLabel: 'New value',
    aPlaceholder: 'e.g. 200',
    bPlaceholder: 'e.g. 150',
  },
  change: {
    slug: 'percentage-change-calculator',
    label: '% Change',
    hint: 'Example: 120 to 150 → +25% change',
    aLabel: 'Old value',
    bLabel: 'New value',
    aPlaceholder: 'e.g. 120',
    bPlaceholder: 'e.g. 150',
  },
  original: {
    slug: 'find-original-value-calculator',
    label: 'Original Value',
    hint: 'Example: 120 after 20% increase → 100',
    aLabel: 'Final value',
    bLabel: 'Percentage (%)',
    aPlaceholder: 'e.g. 520',
    bPlaceholder: 'e.g. 20',
  },
  add_sub: {
    slug: 'add-subtract-percentage-calculator',
    label: 'Add / Subtract %',
    hint: 'Example: 500 + 10% → 550',
    aLabel: 'Starting value',
    bLabel: 'Percentage (%)',
    aPlaceholder: 'e.g. 500',
    bPlaceholder: 'e.g. 10',
  },
  difference: {
    slug: 'percentage-difference-calculator',
    label: '% Difference',
    hint: 'Example: 100 and 120 → 18.18% difference',
    aLabel: 'First value (A)',
    bLabel: 'Second value (B)',
    aPlaceholder: 'e.g. 100',
    bPlaceholder: 'e.g. 120',
  },
};

const fmt = (n, decimals = 2) =>
  Number(n).toLocaleString(undefined, { maximumFractionDigits: decimals });

function buildResult(make) {
  const standard = make(2);
  const precise = make(4);
  if (JSON.stringify(standard) === JSON.stringify(precise)) return standard;
  return { ...standard, _precise: precise };
}

export default {
  key: 'percentage',
  slug: 'percentage-calculator',
  name: 'Percentage calculator',
  category: 'Calculators',
  tone: 'blue',
  icon: Percent,
  description: 'Calculate percentages, % increase, % decrease, % change, original value and more.',
  seo: 'Free all-in-one percentage calculator with 8 modes: find X% of Y, what % X is of Y, percentage increase, decrease, change, difference, original value, and add/subtract %.',
  longDescription:
    'Use this 8-in-1 percentage calculator to solve everyday math, discounts, exam marks, salary hikes, profit or loss percentages, and price changes directly in your browser.',
  action: 'Calculate',
  fields: [
    {
      name: 'mode',
      label: 'Select calculation type',
      type: 'pills',
      default: 'of',
      options: Object.entries(MODE_META).map(([value, m]) => ({
        value,
        label: m.label,
        slug: m.slug,
      })),
      hint: (v) => (MODE_META[v.mode || 'of'] || MODE_META.of).hint,
    },
    {
      name: 'direction',
      label: (v) => (v.mode === 'original' ? 'Price / value was' : 'Operation'),
      type: 'segmented',
      default: 'add',
      visible: (v) => v.mode === 'original' || v.mode === 'add_sub',
      options: [
        { value: 'add', label: '+ Increase / Add' },
        { value: 'sub', label: '− Decrease / Subtract' },
      ],
    },
    {
      name: 'amount',
      label: (v) => (MODE_META[v.mode || 'of'] || MODE_META.of).aLabel,
      placeholder: (v) => (MODE_META[v.mode || 'of'] || MODE_META.of).aPlaceholder,
    },
    {
      name: 'value',
      label: (v) => (MODE_META[v.mode || 'of'] || MODE_META.of).bLabel,
      placeholder: (v) => (MODE_META[v.mode || 'of'] || MODE_META.of).bPlaceholder,
    },
  ],
  run: ({ mode = 'of', direction = 'add', amount, value }) => {
    const a = Number(amount);
    const b = Number(value);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
      throw Error('Enter valid numbers in both fields.');
    }

    switch (mode) {
      case 'of': {
        const res = (a * b) / 100;
        return buildResult((d) => ({
          Result: fmt(res, d),
          Calculation: `${fmt(a, d)}% of ${fmt(b, d)}`,
          Formula: `(${fmt(a, d)} ÷ 100) × ${fmt(b, d)} = ${fmt(res, d)}`,
          _note: `${fmt(a, d)}% of ${fmt(b, d)} equals ${fmt(res, d)}.`,
        }));
      }
      case 'is_what_pct': {
        if (b === 0) throw Error('Total value cannot be zero.');
        const pct = (a / b) * 100;
        return buildResult((d) => ({
          Result: `${pct.toFixed(d)}%`,
          Calculation: `${fmt(a, d)} out of ${fmt(b, d)}`,
          Formula: `(${fmt(a, d)} ÷ ${fmt(b, d)}) × 100 = ${pct.toFixed(d)}%`,
          _note: `${fmt(a, d)} represents ${pct.toFixed(d)}% of ${fmt(b, d)}.`,
        }));
      }
      case 'increase': {
        if (a === 0) throw Error('Original value cannot be zero.');
        if (b < a) throw Error('New value is smaller than original — use % Decrease or % Change.');
        const pct = ((b - a) / Math.abs(a)) * 100;
        return buildResult((d) => ({
          Result: `${pct.toFixed(d)}% increase`,
          'Increase amount': `+${fmt(b - a, d)}`,
          Formula: `((${fmt(b, d)} − ${fmt(a, d)}) ÷ ${fmt(Math.abs(a), d)}) × 100 = ${pct.toFixed(d)}%`,
          _note: `Increasing from ${fmt(a, d)} to ${fmt(b, d)} is a ${pct.toFixed(d)}% increase (+${fmt(b - a, d)}).`,
        }));
      }
      case 'decrease': {
        if (a === 0) throw Error('Original value cannot be zero.');
        if (b > a) throw Error('New value is larger than original — use % Increase or % Change.');
        const pct = ((a - b) / Math.abs(a)) * 100;
        return buildResult((d) => ({
          Result: `${pct.toFixed(d)}% decrease`,
          'Decrease amount': `−${fmt(a - b, d)}`,
          Formula: `((${fmt(a, d)} − ${fmt(b, d)}) ÷ ${fmt(Math.abs(a), d)}) × 100 = ${pct.toFixed(d)}%`,
          _note: `Decreasing from ${fmt(a, d)} to ${fmt(b, d)} is a ${pct.toFixed(d)}% decrease (−${fmt(a - b, d)}).`,
        }));
      }
      case 'change': {
        if (a === 0) throw Error('Starting value cannot be zero.');
        const pct = ((b - a) / Math.abs(a)) * 100;
        const sign = pct > 0 ? '+' : '';
        const diff = b - a;
        return buildResult((d) => ({
          Result: `${sign}${pct.toFixed(d)}% change`,
          Difference: `${diff > 0 ? '+' : ''}${fmt(diff, d)}`,
          Formula: `((${fmt(b, d)} − ${fmt(a, d)}) ÷ ${fmt(Math.abs(a), d)}) × 100 = ${sign}${pct.toFixed(d)}%`,
          _note: `Moving from ${fmt(a, d)} to ${fmt(b, d)} is a ${sign}${pct.toFixed(d)}% change (${diff > 0 ? '+' : ''}${fmt(diff, d)}).`,
        }));
      }
      case 'original': {
        if (direction === 'sub' && b >= 100) {
          throw Error('Decrease percentage must be less than 100% to find the original value.');
        }
        const factor = direction === 'sub' ? 1 - b / 100 : 1 + b / 100;
        if (factor <= 0) throw Error('Enter a valid percentage that leaves a positive factor.');
        const orig = a / factor;
        const changeAmt = Math.abs(a - orig);
        const origLabel =
          direction === 'sub'
            ? 'Original Value (before decrease)'
            : 'Original Value (before increase)';
        const amtLabel = direction === 'sub' ? 'Decrease amount' : 'Increase amount';
        return buildResult((d) => ({
          [origLabel]: fmt(orig, d),
          [amtLabel]: `${direction === 'sub' ? '−' : '+'}${fmt(changeAmt, d)}`,
          'Final value': fmt(a, d),
          Formula: `${fmt(a, d)} ÷ ${fmt(factor, 4)} = ${fmt(orig, d)}`,
          _note:
            direction === 'sub'
              ? `A final value of ${fmt(a, d)} after a ${fmt(b, d)}% decrease comes from an original value of ${fmt(orig, d)} (−${fmt(changeAmt, d)}).`
              : `A final value of ${fmt(a, d)} after a ${fmt(b, d)}% increase comes from an original value of ${fmt(orig, d)} (+${fmt(changeAmt, d)}).`,
        }));
      }
      case 'add_sub': {
        const delta = (a * b) / 100;
        const res = direction === 'sub' ? a - delta : a + delta;
        return buildResult((d) => ({
          Result: fmt(res, d),
          [`${direction === 'sub' ? 'Subtracted' : 'Added'} (${fmt(b, d)}%)`]: `${direction === 'sub' ? '−' : '+'}${fmt(delta, d)}`,
          Formula: `${fmt(a, d)} ${direction === 'sub' ? '−' : '+'} ${fmt(delta, d)} = ${fmt(res, d)}`,
          _note: `${direction === 'sub' ? 'Subtracting' : 'Adding'} ${fmt(b, d)}% (${fmt(delta, d)}) ${direction === 'sub' ? 'from' : 'to'} ${fmt(a, d)} gives ${fmt(res, d)}.`,
        }));
      }
      case 'difference': {
        const avg = (Math.abs(a) + Math.abs(b)) / 2;
        if (avg === 0) throw Error('Both values cannot be zero.');
        const pct = (Math.abs(a - b) / avg) * 100;
        return buildResult((d) => ({
          Result: `${pct.toFixed(d)}% difference`,
          'Absolute difference': fmt(Math.abs(a - b), d),
          Formula: `(${fmt(Math.abs(a - b), d)} ÷ ${fmt(avg, d)}) × 100 = ${pct.toFixed(d)}%`,
          _note: `The percentage difference between ${fmt(a, d)} and ${fmt(b, d)} is ${pct.toFixed(d)}% relative to their average (${fmt(avg, d)}).`,
        }));
      }
      default:
        throw Error('Choose a valid calculation mode.');
    }
  },
  steps: [
    'Tap any of the 8 calculation types (such as X% of Y, % Increase, % Decrease, or Original Value).',
    'Enter your numbers using the updated field labels and example hint.',
    'Select Calculate to see the answer, formula, explanation, and optional 4-decimal precision.',
  ],
  faqs: [
    [
      'How do I calculate X% of a number?',
      'Multiply the number by the percentage and divide by 100. For example, 20% of 500 is (20 ÷ 100) × 500 = 100.',
    ],
    [
      'What is the difference between percentage change and percentage difference?',
      'Percentage change compares a new value to an old starting value (directional), while percentage difference compares two values against their average (non-directional).',
    ],
    [
      'How do I find the original price before a percentage increase or discount?',
      'Select Original Value, enter the final price and percentage, choose Increase or Decrease, and divide the final value by (1 + %/100) or (1 − %/100). Note that decrease percentage must be less than 100%.',
    ],
    [
      'Can I use this for exam marks, salary hikes, or profit/loss?',
      'Yes — use "X is what % of Y?" for exam marks, "% Increase" for salary hikes, and "% Change" for profit or loss.',
    ],
  ],
};
