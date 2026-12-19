import { Banknote } from 'lucide-react';

const MODE_META = {
  emi: {
    slug: 'emi-calculator',
    label: 'Calculate EMI',
    hint: 'Example: ₹10,00,000 at 9% for 5 years → monthly EMI & total interest',
  },
  loan_amount: {
    slug: 'loan-amount-calculator',
    label: 'Loan Amount',
    hint: 'Example: ₹15,000/mo EMI at 9% for 5 years → max loan amount',
  },
  tenure: {
    slug: 'loan-tenure-calculator',
    label: 'Loan Tenure',
    hint: 'Example: ₹5,00,000 loan with ₹12,000 EMI → repayment duration',
  },
  interest_rate: {
    slug: 'interest-rate-calculator',
    label: 'Interest Rate',
    hint: 'Example: ₹5,00,000 loan, ₹11,000 EMI, 5 years → annual rate %',
  },
  prepayment: {
    slug: 'loan-prepayment-calculator',
    label: 'Prepayment',
    hint: 'Example: Outstanding loan + ₹50,000 lump-sum → interest & months saved',
  },
  extra_emi: {
    slug: 'emi-with-extra-payment',
    label: 'Extra Monthly',
    hint: 'Example: Regular EMI + ₹2,000 extra/month → faster payoff savings',
  },
  balance_transfer: {
    slug: 'loan-balance-transfer-calculator',
    label: 'Balance Transfer',
    hint: 'Example: Compare existing 11% loan vs new 9% lender rate',
  },
  affordability: {
    slug: 'loan-affordability-calculator',
    label: 'Affordability',
    hint: 'Example: ₹60,000 income & ₹10,000 existing EMI → max eligible loan',
  },
};

const fmt = (n) => Number(n).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtWhole = (n) => Math.round(n).toLocaleString();

function calcEmi(p, r, n) {
  return r === 0 ? p / n : (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

function calcTenureMonths(p, r, emi) {
  if (r === 0) return p / emi;
  if (emi <= p * r) {
    throw Error('Monthly EMI must be higher than the first month interest to pay off the loan.');
  }
  return Math.log(emi / (emi - p * r)) / Math.log(1 + r);
}

function formatMonths(totalMonths) {
  const rounded = Math.max(1, Math.ceil(totalMonths));
  const yrs = Math.floor(rounded / 12);
  const mos = rounded % 12;
  const parts = [];
  if (yrs > 0) parts.push(`${yrs} ${yrs === 1 ? 'year' : 'years'}`);
  if (mos > 0) parts.push(`${mos} ${mos === 1 ? 'month' : 'months'}`);
  return `${parts.join(' ')} (${rounded} mos)`;
}

function simulatePayoff(p, r, monthlyPay) {
  let bal = p;
  let months = 0;
  let totalInterest = 0;
  while (bal > 0.01 && months < 1200) {
    const interest = bal * r;
    if (monthlyPay <= interest) {
      throw Error('Monthly payment is too low to cover monthly interest.');
    }
    const payment = Math.min(monthlyPay, bal + interest);
    totalInterest += interest;
    bal = bal + interest - payment;
    months++;
  }
  return { months, totalInterest };
}

export const emiPresetRoutes = [
  {
    slug: 'home-loan-emi-calculator',
    mode: 'emi',
    name: 'Home Loan EMI Calculator',
    defaultValues: { principal: '4000000', rate: '8.7', years: '20' },
    seoTitle: 'Home Loan EMI Calculator (Monthly Installment & Interest) | DailyTools Hub',
    seoDescription:
      'Calculate monthly Home Loan EMI, total interest payable, and principal breakdown cleanly in your browser.',
  },
  {
    slug: 'car-loan-emi-calculator',
    mode: 'emi',
    name: 'Car Loan EMI Calculator',
    defaultValues: { principal: '1000000', rate: '9.2', years: '5' },
    seoTitle: 'Car Loan EMI Calculator (Auto Loan Monthly EMI) | DailyTools Hub',
    seoDescription:
      'Estimate monthly Car Loan EMI, total interest cost, and full auto loan repayment schedule instantly.',
  },
  {
    slug: 'personal-loan-emi-calculator',
    mode: 'emi',
    name: 'Personal Loan EMI Calculator',
    defaultValues: { principal: '500000', rate: '12', years: '3' },
    seoTitle: 'Personal Loan EMI Calculator (Quick EMI & Interest Check) | DailyTools Hub',
    seoDescription:
      'Calculate Personal Loan monthly EMI and total interest cost across any tenure and bank interest rate.',
  },
  {
    slug: 'education-loan-emi-calculator',
    mode: 'emi',
    name: 'Education Loan EMI Calculator',
    defaultValues: { principal: '1000000', rate: '10', years: '7' },
    seoTitle: 'Education Loan EMI Calculator (Student Loan Repayment) | DailyTools Hub',
    seoDescription:
      'Estimate monthly Education Loan EMI and total interest cost for higher studies in India or abroad.',
  },
];

export default {
  key: 'emi',
  slug: 'emi-calculator',
  name: 'EMI calculator',
  category: 'Calculators',
  tone: 'green',
  icon: Banknote,
  description:
    'Calculate loan EMI, eligible loan amount, tenure, interest rate, prepayment savings, balance transfer, and affordability.',
  seo: 'Free 8-in-1 EMI calculator: monthly EMI, loan amount, tenure, interest rate estimator, prepayment savings, extra EMI, balance transfer, and loan affordability.',
  longDescription:
    'Estimate monthly loan payments, find how much you can borrow, compare balance transfer offers, and see how prepayments or extra monthly payments reduce your interest — all locally in your browser.',
  fields: [
    {
      name: 'mode',
      label: 'Select calculation type',
      type: 'pills',
      default: 'emi',
      options: Object.entries(MODE_META).map(([value, m]) => ({
        value,
        label: m.label,
        slug: m.slug,
      })),
      hint: (v) => (MODE_META[v.mode || 'emi'] || MODE_META.emi).hint,
    },
    {
      name: 'principal',
      label: (v) =>
        v.mode === 'prepayment' || v.mode === 'balance_transfer'
          ? 'Outstanding loan amount'
          : 'Loan amount',
      placeholder: 'e.g. 1000000',
      min: 0.01,
      visible: (v) => (v.mode || 'emi') !== 'loan_amount' && v.mode !== 'affordability',
    },
    {
      name: 'emi',
      label: (v) => (v.mode === 'loan_amount' ? 'Affordable monthly EMI' : 'Monthly EMI'),
      placeholder: 'e.g. 15000',
      min: 1,
      visible: (v) =>
        v.mode === 'loan_amount' || v.mode === 'tenure' || v.mode === 'interest_rate',
    },
    {
      name: 'income',
      label: 'Monthly net income',
      placeholder: 'e.g. 60000',
      min: 1,
      visible: (v) => v.mode === 'affordability',
    },
    {
      name: 'existingEmi',
      label: 'Existing monthly EMIs',
      placeholder: 'e.g. 10000',
      default: 0,
      min: 0,
      required: false,
      visible: (v) => v.mode === 'affordability',
    },
    {
      name: 'rate',
      label: (v) =>
        v.mode === 'balance_transfer' ? 'Current interest rate (%)' : 'Annual interest rate (%)',
      placeholder: (v) => (v.mode === 'balance_transfer' ? 'e.g. 11' : 'e.g. 9'),
      min: 0,
      max: 100,
      visible: (v) => v.mode !== 'interest_rate',
    },
    {
      name: 'newRate',
      label: 'New lender rate (%)',
      placeholder: 'e.g. 9',
      min: 0,
      max: 100,
      visible: (v) => v.mode === 'balance_transfer',
    },
    {
      name: 'years',
      label: (v) =>
        v.mode === 'prepayment' || v.mode === 'balance_transfer'
          ? 'Remaining tenure (years)'
          : 'Loan term (years)',
      placeholder: (v) => (v.mode === 'affordability' ? 'e.g. 10' : 'e.g. 5'),
      min: 0.01,
      max: 50,
      visible: (v) => v.mode !== 'tenure',
    },
    {
      name: 'extra',
      label: (v) =>
        v.mode === 'prepayment' ? 'One-time prepayment amount' : 'Extra monthly payment',
      placeholder: (v) => (v.mode === 'prepayment' ? 'e.g. 50000' : 'e.g. 2000'),
      min: 1,
      visible: (v) => v.mode === 'prepayment' || v.mode === 'extra_emi',
    },
  ],
  action: 'Calculate EMI',
  run: ({
    mode = 'emi',
    principal,
    emi,
    income,
    existingEmi = 0,
    rate,
    newRate,
    years,
    extra,
  }) => {
    switch (mode) {
      case 'emi': {
        const p = Number(principal);
        const r = Number(rate) / 1200;
        const n = Number(years) * 12;
        if (!(p > 0 && n > 0 && Number.isFinite(r) && r >= 0)) {
          throw Error('Enter a positive loan amount, valid interest rate, and term.');
        }
        const monthly = calcEmi(p, r, n);
        const totalPay = monthly * n;
        const totalInt = totalPay - p;
        return {
          'Monthly EMI': fmt(monthly),
          'Total payment': fmt(totalPay),
          'Total interest': fmt(totalInt),
          _note: `For a loan of ${fmtWhole(p)} at ${rate}% for ${years} years, your monthly EMI is ${fmt(monthly)} with ${fmt(totalInt)} in total interest.`,
        };
      }
      case 'loan_amount': {
        const e = Number(emi);
        const r = Number(rate) / 1200;
        const n = Number(years) * 12;
        if (!(e > 0 && n > 0 && Number.isFinite(r) && r >= 0)) {
          throw Error('Enter a positive EMI, valid interest rate, and term.');
        }
        const p = r === 0 ? e * n : (e * (Math.pow(1 + r, n) - 1)) / (r * Math.pow(1 + r, n));
        const totalPay = e * n;
        return {
          'Maximum loan amount': fmt(p),
          'Total payment': fmt(totalPay),
          'Total interest': fmt(totalPay - p),
          _note: `An EMI of ${fmt(e)} at ${rate}% for ${years} years supports a loan of up to ${fmt(p)}.`,
        };
      }
      case 'tenure': {
        const p = Number(principal);
        const e = Number(emi);
        const r = Number(rate) / 1200;
        if (!(p > 0 && e > 0 && Number.isFinite(r) && r >= 0)) {
          throw Error('Enter a positive loan amount, EMI, and valid interest rate.');
        }
        const months = calcTenureMonths(p, r, e);
        const totalPay = e * months;
        return {
          'Loan tenure': formatMonths(months),
          'Total interest': fmt(totalPay - p),
          'Total payment': fmt(totalPay),
          _note: `At ${rate}% annual interest, paying ${fmt(e)}/month repays ${fmtWhole(p)} in ${formatMonths(months)}.`,
        };
      }
      case 'interest_rate': {
        const p = Number(principal);
        const e = Number(emi);
        const n = Number(years) * 12;
        if (!(p > 0 && e > 0 && n > 0)) {
          throw Error('Enter positive values for loan amount, EMI, and tenure.');
        }
        const totalPay = e * n;
        if (totalPay < p - 0.01) {
          throw Error('Total repayment (EMI × months) cannot be less than the loan amount.');
        }
        let annRate = 0;
        if (totalPay > p + 0.01) {
          let lo = 0;
          let hi = 1; // up to 1200% APR
          for (let i = 0; i < 80; i++) {
            const mid = (lo + hi) / 2;
            const guess = calcEmi(p, mid, n);
            if (guess < e) lo = mid;
            else hi = mid;
          }
          annRate = ((lo + hi) / 2) * 1200;
        }
        return {
          'Annual interest rate': `${annRate.toFixed(2)}%`,
          'Total interest': fmt(Math.max(0, totalPay - p)),
          'Total payment': fmt(totalPay),
          _note: `A ${fmtWhole(p)} loan repaid at ${fmt(e)}/month over ${years} years corresponds to an annual rate of ${annRate.toFixed(2)}%.`,
        };
      }
      case 'prepayment': {
        const p = Number(principal);
        const r = Number(rate) / 1200;
        const n = Number(years) * 12;
        const prepay = Number(extra);
        if (!(p > 0 && n > 0 && prepay > 0 && Number.isFinite(r) && r >= 0)) {
          throw Error('Enter positive loan, tenure, prepayment, and valid interest rate.');
        }
        if (prepay >= p) {
          const origEmi = calcEmi(p, r, n);
          const origInt = origEmi * n - p;
          return {
            'Interest saved': fmt(origInt),
            'Tenure reduced': formatMonths(n),
            'New remaining tenure': 'Paid off in full',
            _note: `Your prepayment covers the entire ${fmtWhole(p)} balance, closing the loan immediately and saving ${fmt(origInt)} in interest.`,
          };
        }
        const origEmi = calcEmi(p, r, n);
        const origInt = origEmi * n - p;
        const newP = p - prepay;
        const newMonths = calcTenureMonths(newP, r, origEmi);
        const newInt = origEmi * newMonths - newP;
        const saved = Math.max(0, origInt - newInt);
        const monthsSaved = Math.max(0, n - newMonths);
        return {
          'Interest saved': fmt(saved),
          'Tenure reduced': `${Math.round(monthsSaved)} months`,
          'New remaining tenure': formatMonths(newMonths),
          'Monthly EMI': fmt(origEmi),
          _note: `A lump-sum prepayment of ${fmtWhole(prepay)} saves ${fmt(saved)} in interest and cuts ${Math.round(monthsSaved)} months off your loan.`,
        };
      }
      case 'extra_emi': {
        const p = Number(principal);
        const r = Number(rate) / 1200;
        const n = Number(years) * 12;
        const add = Number(extra);
        if (!(p > 0 && n > 0 && add > 0 && Number.isFinite(r) && r >= 0)) {
          throw Error('Enter positive loan, tenure, extra payment, and valid interest rate.');
        }
        const origEmi = calcEmi(p, r, n);
        const origInt = origEmi * n - p;
        const newPay = origEmi + add;
        const sim = simulatePayoff(p, r, newPay);
        const saved = Math.max(0, origInt - sim.totalInterest);
        const monthsSaved = Math.max(0, Math.round(n) - sim.months);
        return {
          'Interest saved': fmt(saved),
          'Tenure reduced': `${monthsSaved} months`,
          'New tenure': formatMonths(sim.months),
          'New monthly payment': fmt(newPay),
          _note: `Adding ${fmtWhole(add)}/month to your ${fmt(origEmi)} EMI saves ${fmt(saved)} in interest and finishes ${monthsSaved} months early.`,
        };
      }
      case 'balance_transfer': {
        const p = Number(principal);
        const r1 = Number(rate) / 1200;
        const r2 = Number(newRate) / 1200;
        const n = Number(years) * 12;
        if (!(p > 0 && n > 0 && Number.isFinite(r1) && r1 >= 0 && Number.isFinite(r2) && r2 >= 0)) {
          throw Error('Enter valid outstanding loan, both rates, and remaining tenure.');
        }
        const emi1 = calcEmi(p, r1, n);
        const emi2 = calcEmi(p, r2, n);
        const int1 = emi1 * n - p;
        const int2 = emi2 * n - p;
        const monthlyDiff = emi1 - emi2;
        const totalSaved = int1 - int2;
        return {
          'Total interest saved': fmt(totalSaved),
          'Monthly EMI savings': fmt(monthlyDiff),
          'Current vs New EMI': `${fmt(emi1)} → ${fmt(emi2)}`,
          _note:
            totalSaved >= 0
              ? `Switching from ${rate}% to ${newRate}% lowers your EMI by ${fmt(monthlyDiff)}/month and saves ${fmt(totalSaved)} in interest.`
              : `At ${newRate}%, the new rate is higher than ${rate}% and would cost ${fmt(Math.abs(totalSaved))} more in interest.`,
        };
      }
      case 'affordability': {
        const inc = Number(income);
        const ex = Number(existingEmi || 0);
        const r = Number(rate) / 1200;
        const n = Number(years) * 12;
        if (!(inc > 0 && ex >= 0 && n > 0 && Number.isFinite(r) && r >= 0)) {
          throw Error('Enter a valid monthly income, existing EMIs, interest rate, and tenure.');
        }
        const maxEmi = inc * 0.5 - ex;
        if (maxEmi <= 0) {
          throw Error('Existing EMIs exceed 50% of your monthly income.');
        }
        const maxLoan =
          r === 0 ? maxEmi * n : (maxEmi * (Math.pow(1 + r, n) - 1)) / (r * Math.pow(1 + r, n));
        return {
          'Affordable loan': fmt(maxLoan),
          'Max monthly EMI': fmt(maxEmi),
          'Total interest': fmt(maxEmi * n - maxLoan),
          _note: `Using a 50% income-to-EMI ratio (${fmt(inc * 0.5)} − ${fmt(ex)} existing EMI), you can comfortably afford a loan of ${fmt(maxLoan)}.`,
        };
      }
      default:
        throw Error('Choose a valid EMI calculation mode.');
    }
  },
  steps: [
    'Tap any of the 8 EMI modes (Calculate EMI, Loan Amount, Tenure, Interest Rate, Prepayment, Extra Monthly, Balance Transfer, or Affordability).',
    'Enter your loan figures using the dynamic labels.',
    'Select Calculate EMI to view the payment breakdown, savings, and summary.',
  ],
  faqs: [
    [
      'What does EMI stand for?',
      'EMI means Equated Monthly Installment — a fixed monthly payment combining principal and interest.',
    ],
    [
      'How does prepayment or extra monthly payment save money?',
      'Extra payments go directly toward reducing your loan principal, which lowers future interest charges and shortens the loan tenure.',
    ],
    [
      'How is loan affordability estimated?',
      'Lenders typically allow total EMIs up to ~50% of net monthly income minus any existing EMI commitments.',
    ],
  ],
};
