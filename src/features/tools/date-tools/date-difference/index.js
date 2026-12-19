import { CalendarDays } from 'lucide-react';

const MODE_META = {
  difference: {
    slug: 'date-difference',
    label: 'Date Difference',
    hint: 'Years, months, weeks, days, weekdays, and weekends between two dates',
  },
  days: {
    slug: 'days-between-dates',
    label: 'Days Between Dates',
    hint: 'Exact total calendar days, weeks, and hours between two dates',
  },
  add: {
    slug: 'add-days-to-date',
    label: 'Add Days to Date',
    hint: 'Find a future date by adding days to a starting date',
  },
  subtract: {
    slug: 'subtract-days-from-date',
    label: 'Subtract Days',
    hint: 'Find a past date by subtracting days from a starting date',
  },
  business: {
    slug: 'business-days-calculator',
    label: 'Business Days',
    hint: 'Count working days (Monday–Friday) excluding weekends',
  },
  weekends: {
    slug: 'include-exclude-weekends',
    label: 'Weekdays vs Weekends',
    hint: 'Compare total calendar days, weekdays, and weekend days',
  },
  age: {
    slug: 'age-duration-calculator',
    label: 'Age Duration',
    hint: 'Calculate exact duration between a birth date and another date',
  },
};

function parseUtcDate(str) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(str || ''))) {
    throw Error('Choose a valid date.');
  }
  const d = new Date(`${str}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) throw Error('Choose a valid date.');
  return d;
}

function formatUtcDate(d) {
  return d.toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

function countWeekdaysAndWeekends(startDate, endDate, includeEnd) {
  const minTime = Math.min(startDate.getTime(), endDate.getTime());
  const maxTime = Math.max(startDate.getTime(), endDate.getTime());
  const totalDays = Math.round((maxTime - minTime) / 86400000) + (includeEnd ? 1 : 0);

  let weekdays = 0;
  let weekends = 0;
  for (let i = 0; i < totalDays; i += 1) {
    const cur = new Date(minTime + i * 86400000);
    const dow = cur.getUTCDay();
    if (dow === 0 || dow === 6) weekends += 1;
    else weekdays += 1;
  }
  return { totalDays, weekdays, weekends };
}

function exactYmdBreakdown(d1, d2) {
  const earlier = d1 <= d2 ? new Date(d1.getTime()) : new Date(d2.getTime());
  const later = d1 <= d2 ? new Date(d2.getTime()) : new Date(d1.getTime());

  let years = later.getUTCFullYear() - earlier.getUTCFullYear();
  let months = later.getUTCMonth() - earlier.getUTCMonth();
  let days = later.getUTCDate() - earlier.getUTCDate();

  if (days < 0) {
    months -= 1;
    const prevMonth = new Date(Date.UTC(later.getUTCFullYear(), later.getUTCMonth(), 0));
    days += prevMonth.getUTCDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return { years, months, days };
}

export default {
  key: 'dateDifference',
  slug: 'date-difference',
  name: 'Date difference calculator',
  category: 'Date tools',
  tone: 'blue',
  icon: CalendarDays,
  livePreview: true,
  swapDates: true,
  description:
    'Calculate days, weeks, months, years, business days, and add or subtract days from any date.',
  seo: 'Free date difference calculator: days between dates, business days calculator, add or subtract days, weekdays vs weekends, and age duration.',
  longDescription:
    'Calculate exact calendar days, business days, and year-month-day breakdowns between two dates, or add and subtract days from any date in your browser.',
  fields: [
    {
      name: 'mode',
      label: 'Select calculation mode',
      type: 'pills',
      default: 'difference',
      options: Object.entries(MODE_META).map(([value, m]) => ({
        value,
        label: m.label,
        slug: m.slug,
      })),
      hint: (v) => (MODE_META[v.mode || 'difference'] || MODE_META.difference).hint,
    },
    {
      name: 'start',
      label: (v) => (v.mode === 'age' ? 'Birth date' : 'Start date'),
      type: 'date',
    },
    {
      name: 'end',
      label: (v) => (v.mode === 'age' ? 'Target date' : 'End date'),
      type: 'date',
      visible: (v) => !['add', 'subtract'].includes(v.mode),
    },
    {
      name: 'daysOffset',
      label: (v) => (v.mode === 'subtract' ? 'Days to subtract' : 'Days to add'),
      type: 'number',
      default: 30,
      min: 0,
      max: 100000,
      visible: (v) => ['add', 'subtract'].includes(v.mode),
    },
    {
      name: 'includeEnd',
      label: 'End date',
      type: 'segmented',
      default: 'no',
      options: [
        { value: 'no', label: 'Exclude end date' },
        { value: 'yes', label: 'Include end date (+1)' },
      ],
      visible: (v) => !['add', 'subtract'].includes(v.mode),
    },
  ],
  action: 'Calculate difference',
  run: ({
    mode = 'difference',
    start,
    end,
    daysOffset = 30,
    includeEnd = 'no',
  }) => {
    const a = parseUtcDate(start);

    if (mode === 'add' || mode === 'subtract') {
      const offset = Number(daysOffset);
      if (!Number.isInteger(offset) || offset < 0) {
        throw Error('Enter a valid non-negative number of days.');
      }
      const delta = mode === 'subtract' ? -offset : offset;
      const target = new Date(a.getTime() + delta * 86400000);
      return {
        'Result date': formatUtcDate(target),
        'ISO date': target.toISOString().slice(0, 10),
        'Start date': formatUtcDate(a),
        Offset: `${mode === 'subtract' ? '−' : '+'}${offset.toLocaleString()} days`,
      };
    }

    const b = parseUtcDate(end);
    const inc = includeEnd === 'yes';
    const { totalDays, weekdays, weekends } = countWeekdaysAndWeekends(a, b, inc);
    const weeks = Math.floor(totalDays / 7);
    const remDays = totalDays % 7;
    const ymd = exactYmdBreakdown(a, b);

    if (mode === 'days') {
      return {
        Days: totalDays,
        'Weeks & days': `${weeks} weeks, ${remDays} days`,
        Hours: (totalDays * 24).toLocaleString(),
        Minutes: (totalDays * 1440).toLocaleString(),
      };
    }

    if (mode === 'business') {
      return {
        'Business days (Mon–Fri)': weekdays,
        'Weekend days (Sat–Sun)': weekends,
        'Total calendar days': totalDays,
      };
    }

    if (mode === 'weekends') {
      return {
        'With weekends (Calendar)': `${totalDays} days`,
        'Without weekends (Weekdays)': `${weekdays} days`,
        'Weekend days': `${weekends} days`,
      };
    }

    if (mode === 'age') {
      return {
        Duration: `${ymd.years} years, ${ymd.months} months, ${ymd.days} days`,
        'Total days': totalDays.toLocaleString(),
        'Total weeks': `${weeks.toLocaleString()} weeks, ${remDays} days`,
      };
    }

    // Default: difference mode (keeps .Days numeric for unit tests)
    return {
      Days: totalDays,
      'Exact duration': `${ymd.years} years, ${ymd.months} months, ${ymd.days} days`,
      Weeks: `${weeks} weeks, ${remDays} days (${(totalDays / 7).toFixed(2)})`,
      'Approx. months': (totalDays / 30.4375).toFixed(2),
      'Weekdays (Mon–Fri)': weekdays,
      'Weekends (Sat–Sun)': weekends,
    };
  },
  steps: [
    'Select a mode (Date Difference, Days Between Dates, Add/Subtract Days, Business Days, Weekends, or Age Duration).',
    'Pick your start and end dates (or days to add/subtract), and choose whether to include the end date.',
    'View the instant breakdown and copy or reset anytime.',
  ],
  faqs: [
    ['Does date order matter?', 'No. Two-date modes always return the positive elapsed duration, and you can use Swap dates anytime.'],
    [
      'How are business days calculated?',
      'Business days count Monday through Friday between the selected dates, excluding Saturdays and Sundays.',
    ],
  ],
};
