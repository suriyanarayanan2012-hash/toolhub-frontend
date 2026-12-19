export const articles = [
  {
    slug: 'how-to-calculate-percentages',
    title: 'How to Calculate Percentages: Complete Guide with Examples',
    description:
      'Learn percentage formulas, increase and decrease calculations, reverse percentages, and practical shortcuts for daily math.',
    category: 'Everyday math',
    readTime: '5 min read',
    updated: '2026-12-20',
    sections: [
      {
        heading: 'What does percentage mean in everyday math?',
        paragraphs: [
          'A percentage represents a fraction out of 100. Writing 25% is the exact same as writing 25/100 or 0.25. Because percentages put any ratio onto a shared 0-to-100 scale, they make it easy to compare discounts, tax rates, test marks, salary hikes, and financial returns at a glance.',
          'Mastering a few core percentage formulas eliminates guesswork in shopping, budgeting, and business reporting. Whenever you need instant verification, you can open our browser-based Percentage Calculator and switch between all eight calculation modes.',
        ],
      },
      {
        heading: 'Finding X% of a number (basic percentage formula)',
        paragraphs: [
          'To calculate X% of Y, multiply Y by X and divide the result by 100. In decimal form, simply move the decimal point of the percentage two places to the left and multiply.',
          'Worked example: What is 18% of 2,500? Multiply 2,500 × 0.18 = 450. This same formula applies when calculating GST tax amounts, sales commissions, or restaurant tips.',
        ],
      },
      {
        heading: 'Calculating percentage increase, decrease, and change',
        paragraphs: [
          'When comparing an old value against a new value, always subtract the starting value from the new value first to find the raw change. Next, divide that difference by the original starting value, and multiply by 100.',
          'Worked example: Suppose a monthly plan increases from 400 to 500. The difference is 500 − 400 = 100. Divide by the original 400 to get 0.25, then multiply by 100 for a 25% increase. If a price drops from 500 down to 400, divide −100 by 500 for a 20% decrease. Notice that the direction matters because the base value changed.',
        ],
      },
      {
        heading: 'How to find the original value before an increase or decrease',
        paragraphs: [
          'A common mistake happens when working backwards from a final price. If a bill is 1,180 after adding 18% tax, subtracting 18% from 1,180 gives 967.60—which is wrong because the 18% was calculated on the original 1,000, not on 1,180.',
          'Instead, divide the final value by (1 + rate/100) for increases, or by (1 − rate/100) for decreases. Dividing 1,180 by 1.18 recovers the true original amount of 1,000. Our Find Original Value mode and Reverse GST mode automate this step with a clear formula breakdown.',
        ],
      },
    ],
    related: [
      ['Percentage calculator', '/tools/percentage-calculator'],
      ['Percentage increase calculator', '/tools/percentage-increase-calculator'],
      ['Find original value calculator', '/tools/find-original-value-calculator'],
      ['Discount calculator', '/tools/discount-calculator'],
    ],
  },
  {
    slug: 'understanding-loan-emi',
    title: 'Understanding Loan EMI, Interest and Prepayment Savings',
    description:
      'See how loan principal, interest rate, tenure, and extra prepayments affect your monthly installment and total interest cost.',
    category: 'Personal finance',
    readTime: '6 min read',
    updated: '2026-12-20',
    sections: [
      {
        heading: 'What is an Equated Monthly Installment (EMI)?',
        paragraphs: [
          'An EMI is the fixed monthly payment a borrower sends to a bank or lender to pay down a home, car, education, or personal loan over a fixed number of months. Each monthly payment combines two parts: interest charged on the remaining principal balance, plus a portion that lowers the principal itself.',
          'In the early months of a long loan, interest makes up the largest share of your EMI because your outstanding balance is still high. As the principal gradually declines, each subsequent month allocates slightly more money toward principal and slightly less toward interest.',
        ],
      },
      {
        heading: 'How principal, rate, and tenure shape your total cost',
        paragraphs: [
          'Three variables determine every EMI: loan amount (P), monthly interest rate (r = annual rate ÷ 12 ÷ 100), and number of monthly installments (n). Raising the loan tenure lowers your monthly EMI, making cash flow easier, yet dramatically increases the total interest paid over the life of the loan.',
          'Worked example: A 10,00,000 loan at 9% annual interest for 5 years (60 months) requires about 20,758 per month and costs roughly 2,45,501 in interest. Extending the same loan to 10 years lowers the monthly EMI to around 12,668, while total interest jumps past 5,20,109—more than double.',
        ],
      },
      {
        heading: 'How prepayments and extra monthly payments save interest',
        paragraphs: [
          'Because loan interest is calculated monthly on your remaining principal, any extra lump-sum prepayment or additional monthly payment goes straight toward reducing principal. Reducing principal early eliminates years of compounding interest charges.',
          'Even paying an extra 2,000 every month or applying an annual bonus toward principal can shave many months off your loan tenure. Use our Prepayment Calculator, EMI with Extra Payment, Balance Transfer, and Loan Affordability modes to test scenarios before signing any loan agreement.',
        ],
      },
    ],
    related: [
      ['EMI calculator', '/tools/emi-calculator'],
      ['Prepayment calculator', '/tools/loan-prepayment-calculator'],
      ['Loan affordability calculator', '/tools/loan-affordability-calculator'],
      ['Balance transfer calculator', '/tools/loan-balance-transfer-calculator'],
    ],
  },
  {
    slug: 'image-size-and-compression-basics',
    title: 'How to Resize and Compress Images Without Losing Quality',
    description:
      'Learn how pixel dimensions, JPG, PNG, and WebP formats, and target KB compression keep photos sharp and lightweight.',
    category: 'Image optimization',
    readTime: '5 min read',
    updated: '2026-12-20',
    sections: [
      {
        heading: 'Why file size and dimensions both matter',
        paragraphs: [
          'Unoptimized smartphone and camera photos routinely weigh 3 MB to 8 MB and measure over 4,000 pixels wide. Uploading full-size originals slows down web pages, fails strict 100 KB or 200 KB portal limits on exam and government forms, and consumes extra mobile bandwidth.',
          'Two complementary adjustments shrink image weight cleanly: resizing pixel dimensions to match where the image will actually appear, and applying smart compression in the right file format.',
        ],
      },
      {
        heading: 'Choosing between JPG, PNG, and WebP',
        paragraphs: [
          'JPG (JPEG) uses lossy compression tuned for photographs and gradients, cutting megabyte files down to tens of kilobytes with minimal visible difference around 75–85% quality. PNG preserves lossless sharp edges, text screenshots, and transparent backgrounds, though file sizes remain larger for photos.',
          'WebP delivers modern browser support for both crisp graphics and photographs, typically creating files 25% to 35% smaller than comparable JPG or PNG images. When a website or portal requires a specific format, our Compress & Convert modes (like JPG to WebP or PNG to JPG) handle the conversion locally in your browser.',
        ],
      },
      {
        heading: 'Hitting strict 100 KB or 200 KB upload limits',
        paragraphs: [
          'Application forms often reject any upload larger than 100 KB or 200 KB. Guessing a quality percentage by trial and error takes multiple exports. Instead, use the Target File Size mode in our Image Compressor to test compression steps automatically until the file lands safely under your KB limit.',
          'Always keep a copy of your original high-resolution photo before downsizing, and use our Image Resizer when you need exact social media presets or pixel dimensions.',
        ],
      },
    ],
    related: [
      ['Image compressor', '/tools/image-compressor'],
      ['Target file size compressor', '/tools/compress-image-to-target-size'],
      ['Image resizer', '/tools/image-resizer'],
      ['JPG to WebP converter', '/tools/jpg-to-webp'],
    ],
  },
  {
    slug: 'gst-calculation-inclusive-vs-exclusive',
    title: 'GST Exclusive vs GST Inclusive: Reverse GST Formula Explained',
    description:
      'Understand how to add GST to a base price, extract tax from an MRP inclusive bill, and calculate exact CGST and SGST splits.',
    category: 'Tax & billing',
    readTime: '5 min read',
    updated: '2026-12-20',
    sections: [
      {
        heading: 'Adding GST to a base price (GST Exclusive)',
        paragraphs: [
          'When a quote or invoice lists a price "excluding GST", you calculate the Goods and Services Tax on top of the net price. Common GST slabs include 5%, 12%, 18%, and 28%, depending on the category of goods or services.',
          'Formula: GST Amount = (Base Price × GST%) ÷ 100, and Final Price = Base Price + GST Amount. For example, adding 18% GST to a 1,000 service produces 180 in tax (split into 90 CGST and 90 SGST for intra-state supply) and a total invoice of 1,180.',
        ],
      },
      {
        heading: 'Removing GST from a final price (Reverse GST / Inclusive)',
        paragraphs: [
          'Retail price tags and consumer receipts frequently show a GST-inclusive price. When filing returns or checking profit margins, you need to separate the taxable base value from the embedded tax component.',
          'Never multiply the inclusive price directly by 18%. Instead, divide by (1 + GST%/100): Taxable Value = Final Price ÷ (1 + Rate/100). On a 5,900 MRP at 18% GST, divide 5,900 by 1.18 to find the exact 5,000 taxable value and 900 GST amount.',
        ],
      },
      {
        heading: 'Avoid rounding errors on invoices',
        paragraphs: [
          'Line-by-line rounding can cause small 1-rupee discrepancies on multi-item bills. Always compute taxable value and tax to two decimal places first, then check CGST/SGST halves cleanly using our GST Calculator’s Add GST, Remove GST, and Reverse GST modes.',
        ],
      },
    ],
    related: [
      ['GST calculator', '/tools/gst-calculator'],
      ['Remove GST calculator', '/tools/remove-gst-calculator'],
      ['Reverse GST calculator', '/tools/reverse-gst-calculator'],
    ],
  },
  {
    slug: 'qr-code-best-practices-size-error-correction',
    title: 'QR Code Best Practices: Size, Error Correction and Wi-Fi Sharing',
    description:
      'Learn how to choose QR pixel dimensions, error correction levels (L, M, Q, H), quiet zones, and center logos that scan reliably.',
    category: 'Digital tools',
    readTime: '5 min read',
    updated: '2026-12-20',
    sections: [
      {
        heading: 'Why quiet zones and contrast determine scan speed',
        paragraphs: [
          'Every QR code relies on high contrast between dark modules and a light background plus an empty border called the quiet zone. Placing a dark foreground on a busy background or shrinking margins too tightly makes phone cameras struggle to detect the finder squares.',
          'For best results, stick to high-contrast foreground and background colors (dark navy or black on crisp white) and leave at least 2 to 4 modules of margin around the outer border.',
        ],
      },
      {
        heading: 'Choosing the right Error Correction Level (L, M, Q, H)',
        paragraphs: [
          'QR codes store redundant error-correction data so they still scan even if scratched, folded, or partially covered by a logo. Level L recovers up to 7% damage (compact codes for clean screens), Level M recovers 15% (best everyday default), Level Q recovers 25%, and Level H recovers up to 30% (essential whenever placing a logo in the center).',
        ],
      },
      {
        heading: 'Practical uses beyond website links',
        paragraphs: [
          'Modern QR codes streamline far more than URLs. Generate a Wi-Fi QR code for guests so nobody has to type a complex router password, create a vCard Contact QR for business cards, or set up pre-filled Email, Phone, SMS, and Location codes in seconds using our step-by-step QR Code Generator.',
        ],
      },
    ],
    related: [
      ['QR code generator', '/tools/qr-code-generator'],
      ['Wi-Fi QR code generator', '/tools/wifi-qr-code-generator'],
      ['Contact QR code generator', '/tools/contact-qr-code-generator'],
    ],
  },
  {
    slug: 'how-to-create-strong-passwords-and-passphrases',
    title: 'How to Create Strong Passwords, PINs and Memorable Passphrases',
    description:
      'Compare random passwords vs multi-word passphrases, understand entropy length, and learn safe browser-side password generation.',
    category: 'Security basics',
    readTime: '5 min read',
    updated: '2026-12-20',
    sections: [
      {
        heading: 'Why length beats clever word substitutions',
        paragraphs: [
          'Modern automated cracking tools test billions of combinations per second and recognize common tricks like swapping "a" for "@" or appending the current year. True password strength comes from length and genuine randomness (entropy).',
          'A 16-character random mix of uppercase, lowercase, digits, and symbols created by a cryptographic generator is vastly harder to crack than an 8-character word with one capital letter and an exclamation mark.',
        ],
      },
      {
        heading: 'When to use a Passphrase vs Strong Password vs PIN',
        paragraphs: [
          'Use 16+ character Strong Passwords for banking, email, and cloud accounts stored in a password manager. When you must type a password manually on a TV, laptop login, or shared device, a 4-word Passphrase like River-Coffee-Planet-72 provides high security while staying human-readable.',
          'For mobile locks, luggage locks, or smart door keypads, switch to our PIN Generator for quick 4-digit, 6-digit, or 8-digit numeric codes generated via `crypto.getRandomValues` directly in your browser.',
        ],
      },
      {
        heading: 'Never reuse passwords across websites',
        paragraphs: [
          'If one forum or shopping site suffers a data breach, attackers test those leaked credentials across every major email and payment service. Generate a unique password for every account—and if you manage team onboarding, our Bulk Password Generator exports clean TXT or CSV lists locally.',
        ],
      },
    ],
    related: [
      ['Password generator', '/tools/password-generator'],
      ['Passphrase generator', '/tools/passphrase-generator'],
      ['PIN generator', '/tools/pin-generator'],
      ['Bulk password generator', '/tools/bulk-password-generator'],
    ],
  },
  {
    slug: 'business-days-and-date-difference-guide',
    title: 'How to Calculate Business Days, Weekends and Exact Date Differences',
    description:
      'Learn how calendar days differ from Monday–Friday working days, when to include the end date, and how to add or subtract days.',
    category: 'Date & planning',
    readTime: '4 min read',
    updated: '2026-12-20',
    sections: [
      {
        heading: 'Calendar days vs business days (weekdays)',
        paragraphs: [
          'Shipping estimates, HR notice periods, contract deadlines, and invoice terms often specify "business days" rather than raw calendar days. While 14 calendar days equals two weeks, excluding Saturdays and Sundays leaves 10 working days.',
          'Manually counting weekdays across month boundaries and leap years easily introduces off-by-one mistakes. Our Business Days Calculator automatically separates Monday–Friday working days from weekend days between any two dates.',
        ],
      },
      {
        heading: 'Should you include or exclude the end date?',
        paragraphs: [
          'Elapsed duration (such as hotel nights or age calculations) usually excludes the end date: January 1 to January 8 is 7 nights. In contrast, inclusive schedules (like leave tracking or event passes from Monday through Friday) count both the start and end dates, adding 1 day.',
          'Using the Exclude / Include End Date toggle lets you switch between both conventions instantly without manual recalculation.',
        ],
      },
      {
        heading: 'Projecting future and past deadlines',
        paragraphs: [
          'When a warranty lasts 90 days or a project kicks off 45 days from today, use the Add Days to Date and Subtract Days modes to pinpoint the exact calendar date and day of week immediately.',
        ],
      },
    ],
    related: [
      ['Date difference calculator', '/tools/date-difference'],
      ['Business days calculator', '/tools/business-days-calculator'],
      ['Add days to date', '/tools/add-days-to-date'],
      ['Age calculator', '/tools/age-calculator'],
    ],
  },
  {
    slug: 'unit-and-currency-conversion-tips',
    title: 'Metric, Imperial and Currency Conversion Guide for Everyday Tasks',
    description:
      'Convert length, weight, cooking temperatures, binary data storage, and live currency exchange rates with accurate formulas.',
    category: 'Conversions',
    readTime: '5 min read',
    updated: '2026-12-20',
    sections: [
      {
        heading: 'Why metric and imperial conversions confuse people',
        paragraphs: [
          'Metric units scale neatly by powers of 10 (1 km = 1,000 m, 1 kg = 1,000 g), whereas imperial measurements use mixed factors (12 inches per foot, 16 ounces per pound, 5,280 feet per mile). Similarly, digital storage uses 1,024-byte binary steps (KB, MB, GB, TB) in operating systems.',
          'Keep conversions mistake-free by grouping compatible units together across Length, Weight, Volume, Area, Speed, Pressure, Energy, and Data Storage in our 20-category Unit Converter.',
        ],
      },
      {
        heading: 'Cooking temperatures and multi-unit checks',
        paragraphs: [
          'International recipes switch frequently between Celsius (°C) and Fahrenheit (°F). An oven set to 180°C equals roughly 356°F (a moderate baking oven). Our Cooking Temperature mode displays both the converted temperature and common baking/roasting guide ranges.',
        ],
      },
      {
        heading: 'Understanding live vs bank currency rates',
        paragraphs: [
          'Mid-market exchange rates represent the baseline rate between world currencies, updated periodically via central bank reference feeds. However, banks, travel cards, and airport kiosks add a small spread or service markup. Use our Standard and Multi-Currency modes for quick reference, or enter your exact bank quote in the Rate Calculator mode.',
        ],
      },
    ],
    related: [
      ['Unit converter', '/tools/unit-converter'],
      ['Currency converter', '/tools/currency-converter'],
      ['Temperature converter', '/tools/temperature-converter'],
      ['Cooking temperature converter', '/tools/cooking-temperature-converter'],
    ],
  },
];
