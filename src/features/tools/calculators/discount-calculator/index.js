import { Tag } from 'lucide-react';
export default {
  key: 'discount',
  slug: 'discount-calculator',
  name: 'Discount calculator',
  category: 'Calculators',
  tone: 'pink',
  icon: Tag,
  description: 'Calculate exact discount savings, sale percentage off, and final payable price.',
  seo: 'Free online discount calculator: find instant price savings, percentage off, and final sale price after discount.',
  longDescription:
    'Find the exact rupee or dollar amount saved and the final sale price after applying any percentage discount. Ideal for shopping offers, seasonal store markdowns, promo coupons, and wholesale trade discounts without manual percentage errors.',
  fields: [
    { name: 'price', label: 'Original price', placeholder: 'e.g. 79.99', min: 0 },
    { name: 'discount', label: 'Discount (%)', placeholder: 'e.g. 20', min: 0, max: 100 },
  ],
  action: 'Calculate discount',
  run: ({ price, discount }) => {
    const p = +price,
      d = +discount;
    if (!(p >= 0 && d >= 0 && d <= 100))
      throw Error('Enter a price and a discount from 0 to 100%.');
    return {
      'You save': ((p * d) / 100).toFixed(2),
      'Final price': (p * (1 - d / 100)).toFixed(2),
    };
  },
  steps: [
    'Enter the original marked price (MRP or list price) before any discount.',
    'Enter the discount percentage offered (from 0% up to 100%).',
    'Select Calculate discount to view exact money saved and final payable price.',
  ],
  faqs: [
    [
      'How do I find a sale price after a percentage discount?',
      'Multiply the original price by (1 - discount / 100). For example, a 25% discount on ₹2,000 saves ₹500 and leaves a final price of ₹1,500.',
    ],
    [
      'Can I calculate a discount above 100%?',
      'No. A percentage discount is capped at 100%, where the item becomes completely free.',
    ],
    [
      'How should I calculate stacked discounts like 20% + 10%?',
      'Apply the first 20% discount to the original price, then run the calculator again with 10% on the reduced price—giving 28% total savings.',
    ],
  ],
};
