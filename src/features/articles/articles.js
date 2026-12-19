export const articles = [
  {
    slug: 'how-to-calculate-percentages',
    title: 'How to Calculate Percentages: A Simple Guide',
    description:
      'Learn the percentage formula, see worked examples, and avoid common calculation mistakes.',
    category: 'Everyday math',
    readTime: '4 min read',
    updated: '2026-12-15',
    sections: [
      {
        heading: 'The percentage formula',
        paragraphs: [
          'A percentage describes a part out of 100. To find a percentage of a number, multiply the number by the percentage and divide by 100.',
          'For example, 15% of 240 is 240 × 15 ÷ 100, which equals 36.',
        ],
      },
      {
        heading: 'How to find percentage change',
        paragraphs: [
          'Subtract the starting value from the new value, divide the difference by the absolute starting value, then multiply by 100.',
          'If a price rises from 80 to 100, the change is (100 − 80) ÷ 80 × 100 = 25%. A negative result means the value decreased.',
        ],
      },
      {
        heading: 'A quick way to check your answer',
        paragraphs: [
          'Convert the percentage to a decimal by dividing by 100. Then multiply. For 15%, use 0.15; 0.15 × 240 is 36.',
          'For percentage change, always compare against the starting value. Switching the starting and ending values changes the result.',
        ],
      },
    ],
    related: [
      ['Percentage calculator', '/tools/percentage-calculator'],
      ['Discount calculator', '/tools/discount-calculator'],
    ],
  },
  {
    slug: 'understanding-loan-emi',
    title: 'Understanding Loan EMI and Interest',
    description:
      'See how loan amount, interest rate and term affect your monthly payment and total cost.',
    category: 'Personal finance basics',
    readTime: '5 min read',
    updated: '2026-12-15',
    sections: [
      {
        heading: 'What is an EMI?',
        paragraphs: [
          'An equated monthly installment is a regular payment that repays both loan principal and interest over a set term. Early payments generally include more interest; later payments repay more principal.',
        ],
      },
      {
        heading: 'What changes your monthly payment?',
        paragraphs: [
          'A larger principal, a higher interest rate, or a longer term changes the payment in different ways. Extending the term can lower each payment while increasing total interest paid.',
          'The standard estimate assumes a fixed rate and equal monthly periods. Fees, variable rates and payment timing can change a real loan schedule.',
        ],
      },
      {
        heading: 'Compare total cost, not only the payment',
        paragraphs: [
          'When comparing offers, review the monthly payment, total repayment and total interest together. Confirm fees and rate terms with the lender before making a decision.',
        ],
      },
    ],
    related: [['EMI calculator', '/tools/emi-calculator']],
  },
  {
    slug: 'image-size-and-compression-basics',
    title: 'Image Size and Compression: A Practical Primer',
    description:
      'Learn how image dimensions, file types and quality settings affect file size and clarity.',
    category: 'Image basics',
    readTime: '4 min read',
    updated: '2026-12-15',
    sections: [
      {
        heading: 'Dimensions and file size',
        paragraphs: [
          'Image dimensions describe the number of pixels across and down. Larger dimensions can preserve detail for larger displays, but usually need more storage. Match dimensions to the intended use.',
        ],
      },
      {
        heading: 'Choose a suitable format',
        paragraphs: [
          'JPEG is commonly used for photographs and supports lossy compression. PNG keeps sharp edges and transparency but can be larger. WebP is supported by modern browsers and can reduce file size for many images.',
        ],
      },
      {
        heading: 'Compress with care',
        paragraphs: [
          'Lower quality settings often reduce file size, but repeated lossy exports can add visible artifacts. Keep an original copy, then check the result at its intended display size.',
        ],
      },
    ],
    related: [
      ['Image resizer', '/tools/image-resizer'],
      ['Image compressor', '/tools/image-compressor'],
    ],
  },
];
