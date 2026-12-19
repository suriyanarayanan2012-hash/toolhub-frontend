import { Cake } from 'lucide-react';

const MODE_META = {
  age_now: {
    slug: 'age-calculator',
    label: 'Calculate Age',
    hint: 'Example: DOB 1995-08-15 → exact age in years, months & days',
  },
  age_on: {
    slug: 'age-on-specific-date',
    label: 'Age on Date',
    hint: 'Example: Find how old you will be on 2030-01-01',
  },
  next_birthday: {
    slug: 'next-birthday-calculator',
    label: 'Next Birthday',
    hint: 'Find how many days remain until your next birthday',
  },
  days_between: {
    slug: 'days-between-birthdays',
    label: 'Between Birthdays',
    hint: 'Compare two birth dates in years, months, weeks & days',
  },
  breakdown: {
    slug: 'age-in-days-weeks-months',
    label: 'Days, Weeks & Months',
    hint: 'Convert your age into total days, weeks, months & hours',
  },
  birth_year: {
    slug: 'birth-year-calculator',
    label: 'Birth Year',
    hint: 'Example: Age 30 → estimated birth year',
  },
};

function parseDate(iso) {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) {
    return null;
  }
  return dt;
}

function todayUtc() {
  const now = new Date();
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
}

function calendarDiff(start, end) {
  let y = end.getUTCFullYear() - start.getUTCFullYear();
  let m = end.getUTCMonth() - start.getUTCMonth();
  let d = end.getUTCDate() - start.getUTCDate();
  if (d < 0) {
    m--;
    d += new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), 0)).getUTCDate();
  }
  if (m < 0) {
    y--;
    m += 12;
  }
  return { y, m, d };
}

const unit = (n, label) => `${n} ${label}${n === 1 ? '' : 's'}`;
const fmtDate = (d) =>
  d.toLocaleDateString(undefined, {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
const fmtWeekday = (d) => d.toLocaleDateString(undefined, { timeZone: 'UTC', weekday: 'long' });

export const agePresetRoutes = [
  {
    slug: 'govt-exam-age-calculator',
    mode: 'age_on',
    name: 'Govt Exam Age Limit Calculator (TNPSC / UPSC / SSC)',
    defaultValues: { at: '2026-07-01' },
    seoTitle: 'Govt Exam Age Calculator (TNPSC, UPSC, SSC Age Cutoff Check) | DailyTools Hub',
    seoDescription:
      'Calculate your exact age in years, months, and days on any TNPSC, UPSC, SSC, or IBPS exam notification cutoff date.',
  },
];

export default {
  key: 'age',
  slug: 'age-calculator',
  name: 'Age calculator',
  category: 'Calculators',
  tone: 'purple',
  icon: Cake,
  description:
    'Calculate exact age, age on a specific date, next birthday countdown, days between birthdays, and birth year.',
  seo: 'Free 6-in-1 age calculator: exact age from date of birth, age on any date, next birthday countdown, days between two birthdays, age in days/weeks/months, and birth year estimator.',
  longDescription:
    'Calculate your exact age in years, months, and days, check your age on a future or past date, count down to your next birthday, compare two birthdays, or estimate a birth year — all locally in your browser.',
  fields: [
    {
      name: 'mode',
      label: 'Select calculation type',
      type: 'pills',
      default: 'age_now',
      options: Object.entries(MODE_META).map(([value, m]) => ({
        value,
        label: m.label,
        slug: m.slug,
      })),
      hint: (v) => (MODE_META[v.mode || 'age_now'] || MODE_META.age_now).hint,
    },
    {
      name: 'birth',
      label: (v) => (v.mode === 'days_between' ? 'First birth date' : 'Date of birth'),
      type: 'date',
      wide: (v) => v.mode !== 'age_on' && v.mode !== 'days_between',
      visible: (v) => (v.mode || 'age_now') !== 'birth_year',
    },
    {
      name: 'at',
      label: 'Calculate age on',
      type: 'date',
      visible: (v) => v.mode === 'age_on',
    },
    {
      name: 'secondBirth',
      label: 'Second birth date',
      type: 'date',
      visible: (v) => v.mode === 'days_between',
    },
    {
      name: 'ageYears',
      label: 'Current age (years)',
      type: 'number',
      min: 0,
      max: 150,
      step: 1,
      placeholder: 'e.g. 30',
      visible: (v) => v.mode === 'birth_year',
    },
    {
      name: 'birthdayPassed',
      label: 'Birthday this year',
      type: 'segmented',
      default: 'yes',
      visible: (v) => v.mode === 'birth_year',
      options: [
        { value: 'yes', label: 'Already passed' },
        { value: 'no', label: 'Not yet' },
      ],
    },
  ],
  action: 'Calculate age',
  run: ({
    mode = 'age_now',
    birth,
    at,
    secondBirth,
    ageYears,
    birthdayPassed = 'yes',
    today,
  }) => {
    const refToday = today ? parseDate(today) : todayUtc();

    if (mode === 'birth_year') {
      const age = Number(ageYears);
      if (!Number.isInteger(age) || age < 0 || age > 150) {
        throw Error('Enter a valid whole-number age between 0 and 150.');
      }
      const currentYear = refToday.getUTCFullYear();
      const estimated = birthdayPassed === 'no' ? currentYear - age - 1 : currentYear - age;
      return {
        'Estimated birth year': String(estimated),
        'Possible range': `${currentYear - age - 1} – ${currentYear - age}`,
        _note:
          birthdayPassed === 'no'
            ? `If you are ${age} and your birthday has not passed yet in ${currentYear}, your birth year is ${estimated}.`
            : `If you are ${age} and your birthday has already passed in ${currentYear}, your birth year is ${estimated}.`,
      };
    }

    const a = parseDate(birth);
    if (!a) throw Error('Choose a valid date of birth.');

    if (mode === 'age_now' || mode === 'age_on') {
      const target = mode === 'age_on' ? parseDate(at) : refToday;
      if (!target) throw Error('Choose a valid target date.');
      if (a > target) throw Error('Date of birth must be before the target date.');
      const { y, m, d } = calendarDiff(a, target);
      const totalDays = Math.round((target - a) / 86400000);
      if (mode === 'age_now' && !at) {
        return {
          'Exact age': `${unit(y, 'year')}, ${unit(m, 'month')}, ${unit(d, 'day')}`,
          'Total days': totalDays.toLocaleString(),
          'Born on': fmtWeekday(a),
          _note: `Born on ${fmtDate(a)} (${fmtWeekday(a)}) — ${totalDays.toLocaleString()} days old today.`,
        };
      }
      return {
        'Exact age': `${unit(y, 'year')}, ${unit(m, 'month')}, ${unit(d, 'day')}`,
        'Total days': totalDays.toLocaleString(),
        'Target date': fmtDate(target),
        _note: `On ${fmtDate(target)}, the age from ${fmtDate(a)} is ${unit(y, 'year')}, ${unit(m, 'month')}, and ${unit(d, 'day')}.`,
      };
    }

    if (mode === 'next_birthday') {
      if (a > refToday) throw Error('Date of birth cannot be in the future.');
      const curYear = refToday.getUTCFullYear();
      const bMonth = a.getUTCMonth();
      const bDay = a.getUTCDate();
      const makeBirthday = (yr) => {
        const lastDay = new Date(Date.UTC(yr, bMonth + 1, 0)).getUTCDate();
        return new Date(Date.UTC(yr, bMonth, Math.min(bDay, lastDay)));
      };
      let next = makeBirthday(curYear);
      if (next < refToday) next = makeBirthday(curYear + 1);
      const daysLeft = Math.round((next - refToday) / 86400000);
      const turning = next.getUTCFullYear() - a.getUTCFullYear();
      return {
        'Next birthday': daysLeft === 0 ? 'Today!' : `In ${unit(daysLeft, 'day')}`,
        'Birthday date': `${fmtDate(next)} (${fmtWeekday(next)})`,
        'Turning age': `${unit(turning, 'year')} old`,
        _note:
          daysLeft === 0
            ? `Happy Birthday! You turn ${turning} today (${fmtDate(next)}).`
            : `Your next birthday is on ${fmtWeekday(next)}, ${fmtDate(next)} (${unit(daysLeft, 'day')} left), when you turn ${turning}.`,
      };
    }

    if (mode === 'days_between') {
      const b = parseDate(secondBirth);
      if (!b) throw Error('Choose a valid second birth date.');
      const [start, end] = a <= b ? [a, b] : [b, a];
      const { y, m, d } = calendarDiff(start, end);
      const totalDays = Math.round((end - start) / 86400000);
      const weeks = Math.floor(totalDays / 7);
      const remDays = totalDays % 7;
      return {
        'Age difference': `${unit(y, 'year')}, ${unit(m, 'month')}, ${unit(d, 'day')}`,
        'Total days': totalDays.toLocaleString(),
        'Total weeks': `${weeks.toLocaleString()}w ${remDays}d`,
        _note: `Between ${fmtDate(start)} and ${fmtDate(end)} there are ${totalDays.toLocaleString()} days (${unit(y, 'year')}, ${unit(m, 'month')}, ${unit(d, 'day')}).`,
      };
    }

    if (mode === 'breakdown') {
      if (a > refToday) throw Error('Date of birth cannot be in the future.');
      const { y, m } = calendarDiff(a, refToday);
      const totalDays = Math.round((refToday - a) / 86400000);
      const totalWeeks = Math.floor(totalDays / 7);
      const remDays = totalDays % 7;
      const totalMonths = y * 12 + m;
      const totalHours = totalDays * 24;
      return {
        'Total days': totalDays.toLocaleString(),
        'Total weeks': `${totalWeeks.toLocaleString()}w ${remDays}d`,
        'Total months': totalMonths.toLocaleString(),
        'Total hours': totalHours.toLocaleString(),
        _note: `You have lived ${totalDays.toLocaleString()} days (${totalMonths.toLocaleString()} months, or ~${totalHours.toLocaleString()} hours).`,
      };
    }

    throw Error('Choose a valid age calculation mode.');
  },
  steps: [
    'Tap any of the 6 modes (Calculate Age, Age on Date, Next Birthday, Between Birthdays, Days/Weeks/Months, or Birth Year).',
    'Select your date of birth (or enter your age for Birth Year).',
    'Select Calculate age to see the breakdown, formula, and summary.',
  ],
  faqs: [
    [
      'Does the calculator account for leap years?',
      'Yes. Exact calendar month lengths and leap years (including February 29 birthdays) are handled automatically.',
    ],
    [
      'How is the next birthday countdown calculated?',
      'It finds the next upcoming occurrence of your birth month and day from today and counts the exact calendar days remaining.',
    ],
    [
      'How does the Birth Year estimator work?',
      'It subtracts your current age from the current year, or subtracts an extra year if your birthday has not occurred yet this year.',
    ],
  ],
};
