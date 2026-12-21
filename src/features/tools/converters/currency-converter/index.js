import { Coins } from 'lucide-react';

// Built-in reference rates relative to 1 USD (fallback when backend rates aren't loaded)
const USD_RATES = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  INR: 84.5,
  AED: 3.6725,
  SAR: 3.75,
  JPY: 154.0,
  CAD: 1.4,
  AUD: 1.54,
  CHF: 0.88,
  CNY: 7.24,
  SGD: 1.34,
};

const currencies = Object.keys(USD_RATES);
let liveRatesState = null;
const historicalRatesByDate = new Map();

export function setLiveCurrencyRates(data) {
  if (data && data.rates && typeof data.rates === 'object') {
    liveRatesState = data;
  }
}

export function setHistoricalCurrencyRates(dateStr, data) {
  if (dateStr && data && data.rates && typeof data.rates === 'object') {
    historicalRatesByDate.set(dateStr, data);
  }
}

const MODE_HINTS = {
  standard: 'Example: 100 USD → INR, EUR, or GBP',
  multi: 'Example: 10,000 INR → USD, EUR, GBP, AED and SAR',
  compare: 'Compare one currency side-by-side against multiple currencies',
  historical: 'Check exchange rates for a selected past date',
  custom: 'Enter a manual bank, exchange counter, or business rate',
};

function parseTargets(raw, fallbackList) {
  const list = String(raw || '')
    .split(/[\s,]+/)
    .map((c) => c.trim().toUpperCase())
    .filter((c) => USD_RATES[c]);
  return list.length ? [...new Set(list)] : fallbackList;
}

export const currencyPairRoutes = [
  {
    slug: 'usd-to-inr-converter',
    mode: 'standard',
    name: 'USD to INR Converter',
    defaultValues: { from: 'USD', to: 'INR' },
    seoTitle: 'USD to INR Converter (Live Dollar Rate) | DailyTools Hub',
    seoDescription:
      'Convert US Dollars (USD) to Indian Rupees (INR) instantly using cached live rates or custom bank quotes.',
  },
  {
    slug: 'aed-to-inr-converter',
    mode: 'standard',
    name: 'AED to INR Converter',
    defaultValues: { from: 'AED', to: 'INR' },
    seoTitle: 'AED to INR Converter (Dubai Dirham Rate) | DailyTools Hub',
    seoDescription:
      'Convert UAE Dirhams (AED) to Indian Rupees (INR) quickly with live cached exchange rates.',
  },
  {
    slug: 'gbp-to-inr-converter',
    mode: 'standard',
    name: 'GBP to INR Converter',
    defaultValues: { from: 'GBP', to: 'INR' },
    seoTitle: 'GBP to INR Converter (British Pound Rate) | DailyTools Hub',
    seoDescription:
      'Convert British Pounds (GBP) to Indian Rupees (INR) accurately using live cached exchange rates in your browser.',
  },
  {
    slug: 'eur-to-inr-converter',
    mode: 'standard',
    name: 'EUR to INR Converter',
    defaultValues: { from: 'EUR', to: 'INR' },
    seoTitle: 'EUR to INR Converter (Euro to Rupee Rate) | DailyTools Hub',
    seoDescription:
      'Convert Euros (EUR) to Indian Rupees (INR) instantly with live cached mid-market rates.',
  },
];

export default {
  key: 'currency',
  slug: 'currency-converter',
  name: 'Currency converter',
  category: 'Converters',
  tone: 'green',
  icon: Coins,
  livePreview: true,
  description:
    'Convert currencies, compare multiple rates at once, check historical dates, or apply custom bank rates.',
  seo: 'Convert between world currencies using live cached rates, multi-currency conversion, side-by-side comparison, historical dates, or custom exchange rates.',
  longDescription:
    'Switch between Standard, Multi-Currency, Currency Comparison, Historical Date, and Custom Rate Calculator modes—served through your own backend rate cache with zero browser-side third-party API calls.',
  fields: [
    {
      name: 'mode',
      label: 'Select conversion mode',
      type: 'pills',
      default: 'standard',
      hint: (v) => MODE_HINTS[v.mode || 'standard'],
      options: [
        { value: 'standard', label: 'Standard', slug: 'currency-converter' },
        { value: 'multi', label: 'Multi-Currency', slug: 'multi-currency-converter' },
        { value: 'compare', label: 'Comparison', slug: 'currency-comparison' },
        { value: 'historical', label: 'Historical', slug: 'historical-currency-converter' },
        { value: 'custom', label: 'Rate Calculator', slug: 'currency-rate-calculator' },
      ],
    },
    { name: 'amount', label: 'Amount', placeholder: 'e.g. 100' },
    {
      name: 'from',
      label: 'From currency',
      type: 'select',
      default: 'USD',
      options: currencies.map((x) => ({ value: x, label: x })),
    },
    {
      name: 'to',
      label: 'To currency',
      type: 'select',
      default: 'INR',
      visible: (v) => ['standard', 'historical', 'custom'].includes(v.mode || 'standard'),
      options: currencies.map((x) => ({ value: x, label: x })),
    },
    {
      name: 'targets',
      label: 'Target currencies (comma separated)',
      placeholder: 'USD, EUR, GBP, AED, SAR',
      default: 'USD, EUR, GBP, AED, SAR',
      wide: true,
      visible: (v) => v.mode === 'multi' || v.mode === 'compare',
    },
    {
      name: 'date',
      label: 'Past date',
      type: 'date',
      default: '2025-01-15',
      wide: true,
      visible: (v) => v.mode === 'historical',
    },
    {
      name: 'customRate',
      label: (v) => `Custom rate (1 ${v.from || 'USD'} = ? ${v.to || 'INR'})`,
      placeholder: 'e.g. 85.25',
      required: (v) => v.mode === 'custom',
      wide: true,
      visible: (v) => v.mode === 'custom',
    },
  ],
  action: 'Convert currency',
  run: ({
    mode = 'standard',
    amount,
    from = 'USD',
    to = 'INR',
    targets = 'USD, EUR, GBP, AED, SAR',
    date = '',
    customRate,
  }) => {
    const n = Number(amount);
    if (!Number.isFinite(n) || n < 0) throw Error('Enter a valid amount.');

    const histEntry = mode === 'historical' && date ? historicalRatesByDate.get(date) : null;
    const activeRates = histEntry?.rates || liveRatesState?.rates || USD_RATES;
    if (!activeRates[from]) throw Error('Select supported currencies.');

    const sourceLabel =
      mode === 'custom'
        ? 'Custom rate'
        : mode === 'historical'
          ? histEntry?.source || 'Loading historical rate...'
          : liveRatesState?.isLive
            ? `Live rate (${liveRatesState.source})`
            : 'Built-in reference rate';

    if (mode === 'multi') {
      const list = parseTargets(targets, ['USD', 'EUR', 'GBP', 'AED', 'SAR']);
      const out = {
        'Base amount': `${n.toLocaleString(undefined, { maximumFractionDigits: 2 })} ${from}`,
      };
      for (const code of list) {
        const rate = code === from ? 1 : activeRates[code] / activeRates[from];
        const converted = n * rate;
        out[code] = `${converted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${code}`;
      }
      out.Source = sourceLabel;
      return out;
    }

    if (mode === 'compare') {
      const list = parseTargets(targets, ['USD', 'EUR', 'GBP', 'AED', 'SAR']);
      const out = {
        'Base amount': `${n.toLocaleString(undefined, { maximumFractionDigits: 2 })} ${from}`,
      };
      for (const code of list) {
        const rate = code === from ? 1 : activeRates[code] / activeRates[from];
        const converted = n * rate;
        out[`${from} → ${code}`] = `${converted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${code} (1 ${from} = ${rate.toFixed(4)} ${code})`;
      }
      out.Source = sourceLabel;
      return out;
    }

    if (!activeRates[to]) throw Error('Select supported currencies.');
    const hasCustom = customRate !== undefined && customRate !== '' && customRate !== null;
    const useCustom = mode === 'custom' || hasCustom;
    const rate = useCustom
      ? Number(customRate)
      : from === to
        ? 1
        : activeRates[to] / activeRates[from];

    if (!Number.isFinite(rate) || rate <= 0) {
      throw Error('Enter a valid positive custom exchange rate.');
    }

    const converted = n * rate;
    const out = {
      Result: `${converted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${to}`,
      'Exchange rate': `1 ${from} = ${rate.toFixed(4)} ${to}`,
    };
    if (mode === 'custom') {
      out['Inverse rate'] = `1 ${to} = ${(1 / rate).toFixed(4)} ${from}`;
    }
    if (mode === 'historical' && date) {
      out['Rate date'] = histEntry?.date || date;
    }
    out.Source = hasCustom ? 'Custom rate' : sourceLabel;
    return out;
  },
  steps: [
    'Select a conversion mode (Standard, Multi-Currency, Comparison, Historical, or Rate Calculator).',
    'Enter the amount and choose the source currency.',
    'Select target currencies, a past date, or your custom exchange rate to see instant results.',
  ],
  faqs: [
    [
      'Where do the live and historical exchange rates come from?',
      'Your backend fetches ECB reference rates via Frankfurter, caches them in MongoDB for 6 hours, and applies any Admin overrides—so your browser never calls third-party APIs directly.',
    ],
    [
      'How do I get an exact bank or card conversion?',
      'Switch to the Rate Calculator mode and enter your bank or exchange counter’s quoted rate.',
    ],
  ],
};
