import { Tag } from 'lucide-react';
export default {
  key: 'discount',
  slug: 'discount-calculator',
  name: 'Discount calculator',
  category: 'Calculators',
  tone: 'pink',
  icon: Tag,
  description: 'See the savings and final price after a discount.',
  seo: 'Calculate your sale price and savings from a discount percentage.',
  longDescription: 'Find the amount saved and final price after applying a percentage discount.',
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
    'Enter the original price.',
    'Enter the discount percentage.',
    'Select Calculate discount.',
  ],
  faqs: [
    ['How do I find a sale price?', 'Multiply the original price by one minus the discount rate.'],
    [
      'Can I calculate a discount above 100%?',
      'No. A discount cannot exceed the full original price.',
    ],
  ],
};
