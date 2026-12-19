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
  {
    slug: 'govt-exam-passport-photo-resize-kb-guide',
    title: 'How to Resize & Compress Photos to 20KB, 50KB, or 100KB for Govt Exams & Passports',
    description:
      'Step-by-step dimensions, DPI, and KB size checklist for TNPSC, UPSC, SSC, Passport, PAN card, and visa portal uploads without blurry rejection.',
    category: 'Image optimization',
    readTime: '6 min read',
    updated: '2026-12-20',
    sections: [
      {
        heading: 'Why online exam and passport portals reject valid photos',
        paragraphs: [
          'Applying for government exams such as TNPSC, UPSC, SSC, IBPS, or submitting passport, visa, PAN card, and driving license forms often stalls at one frustrating step: the photo or signature upload rejects your smartphone file. Phone cameras capture 3 MB to 8 MB images at 4000 × 3000 pixels, whereas application portals enforce strict limits—frequently 20 KB to 50 KB for passport photos and 10 KB to 20 KB for scanned signatures.',
        ],
      },
      {
        heading: 'Common photo & signature size standards in India & abroad',
        paragraphs: [
          'Before resizing, always read the exact pixel and KB notification on your application PDF. Most Indian competitive exam portals specify JPG/JPEG format only, roughly 3.5 cm × 4.5 cm (about 200 × 230 px or 275 × 355 px at 200 DPI) for headshots, and 140 × 60 px or 3.5 cm × 1.5 cm for handwritten signatures on clean white paper. Passport Seva and international visa forms (such as US DS-160 600 × 600 px square photos) prioritize square or vertical aspect ratios with plain white or light backgrounds and zero shadows behind the ears.',
        ],
      },
      {
        heading: 'Why shrinking pixel dimensions first beats heavy compression',
        paragraphs: [
          'If you leave an image at 4000 pixels wide and force a compressor down to 40 KB, severe JPG blocking artifacts turn facial features and inked signatures muddy. Instead, resize dimensions first (for example, 400 × 500 px or the exact portal width and height) while keeping the aspect ratio locked, and then run Target File Size compression set to 45 KB (just below a 50 KB limit) or 90 KB (just below 100 KB). Smaller pixel grids require dramatically fewer bits per pixel, keeping eyes, glasses, and pen strokes crisp even under 30 KB.',
        ],
      },
      {
        heading: 'Fixing signature contrast and scanning lighting mistakes',
        paragraphs: [
          'Signatures photographed on warm indoor lighting often come out gray or slightly skewed. Always write on bright unruled white paper using black or dark blue ballpoint ink, crop tightly around the signature leaving minimal empty border, and convert PNG screenshots to JPG before compressing. PNG retains lossless pixel data and rarely fits inside 15 KB–20 KB limits, whereas JPG drops excess background data smoothly while keeping ink legible.',
        ],
      },
      {
        heading: 'Step-by-step verification checklist before final upload',
        paragraphs: [
          'First verify the file extension (.jpg vs .jpeg—never rename a .png extension manually without re-encoding). Second confirm pixel width/height in our Image Resizer (Resize by Dimensions), leaving an extra 5% buffer under the maximum allowed KB (for instance, target 47 KB for a 50 KB cap or 190 KB for a 200 KB cap). Third zoom in at 100% preview to confirm clear focus, neutral expression, and zero blurry pixelation before clicking Submit.',
          'Finally, if you are uploading a batch of documents—such as Aadhaar, marksheets, caste certificate, and passport photo together—process them all in one session using Bulk Image Compressor and download a single organized ZIP archive. Keeping both a crisp 50 KB photo and a 15 KB signature ready in JPG saves last-minute server timeout frustration on exam deadline days when government portals slow down under heavy traffic.',
        ],
      },
    ],
    related: [
      ['Image compressor', '/tools/image-compressor'],
      ['Target file size compressor', '/tools/target-file-size-image-compressor'],
      ['Image resizer', '/tools/image-resizer'],
      ['Compress by dimensions', '/tools/compress-by-dimensions'],
    ],
  },
  {
    slug: 'home-loan-balance-transfer-and-prepayment-savings',
    title: 'Home Loan Balance Transfer & Prepayment Guide: Save Lakhs in Interest',
    description:
      'Compare switching from 11% to 9% interest vs making extra annual prepayments, factor in processing fees, and slash years off your home or personal loan.',
    category: 'Personal finance',
    readTime: '6 min read',
    updated: '2026-12-20',
    sections: [
      {
        heading: 'Why small interest rate differences compound into huge amounts',
        paragraphs: [
          'Most borrowers compare EMIs monthly and overlook how small rate gaps multiply over 10 to 20 years. On a ₹40,00,000 home loan for 20 years, paying 10.5% instead of 8.8% adds nearly ₹4,400 every month—which totals more than ₹10,50,000 in extra interest over the full loan lifecycle. Understanding when to refinance through a Balance Transfer and when to shrink principal via Prepayment puts lakhs of rupees back in your pocket.',
        ],
      },
      {
        heading: 'How a loan balance transfer works (and when it pays off)',
        paragraphs: [
          'A balance transfer moves your remaining principal from an existing lender charging a higher rate (for example, 11%) to a new bank offering a lower rate (say 8.75% or 9%). However, lenders charge processing fees (typically 0.5% to 1% plus GST), legal valuation fees, and stamp duty in some states. As a rule of thumb, balance transfers deliver maximum savings during the first half of your tenure when remaining principal is high and the interest spread is at least 0.75% to 1% after subtracting switching costs.',
        ],
      },
      {
        heading: 'Power of annual lump-sum prepayments vs extra monthly EMI',
        paragraphs: [
          'Unlike regular EMIs—where early payments go mostly toward interest—every rupee paid as a direct prepayment goes 100% toward reducing principal. On a ₹25,00,000 loan at 9% for 15 years, making a single ₹1,00,000 prepayment in year two saves multiple times that amount in compounded future interest and cuts well over a full year of EMIs. Even if you cannot spare large lump sums, paying ₹2,000 to ₹5,000 extra each month or adding one extra EMI per year using annual bonuses produces dramatic tenure compression.',
        ],
      },
      {
        heading: 'Reduce tenure vs reduce EMI after prepayment: which is smarter?',
        paragraphs: [
          'Banks usually ask whether you want your prepayment to lower future monthly EMIs or keep your monthly EMI unchanged and shorten remaining tenure. Keeping the same EMI and reducing tenure always saves far more total interest because your principal clears months or years earlier. Only choose EMI reduction if tight monthly cash flow forces immediate relief.',
        ],
      },
      {
        heading: 'How to run your exact numbers before negotiating with banks',
        paragraphs: [
          'Always gather three numbers from your current loan statement: exact outstanding principal, remaining months left, and existing interest rate. Open the DailyTools Hub Balance Transfer Calculator to compare existing vs new rate savings net of fees, then test the Prepayment Calculator and EMI with Extra Payment modes to see how combining a lower rate with modest extra payments can turn a 20-year debt into an 11-year payoff.',
          'Consider a real worked example: suppose you still owe ₹20,00,000 for 12 years at 11.2% interest, paying ₹26,800 per month. Switching via balance transfer to a 9.0% lender (even after ₹15,000 processing fee) drops the monthly EMI by over ₹2,400—saving roughly ₹3,30,000 net interest across remaining years. Even better, keeping your old ₹26,800 EMI at the new 9.0% rate clears the entire ₹20,00,000 principal nearly two full years ahead of schedule without straining your monthly budget.',
        ],
      },
    ],
    related: [
      ['EMI calculator', '/tools/emi-calculator'],
      ['Balance transfer calculator', '/tools/balance-transfer-calculator'],
      ['Prepayment calculator', '/tools/prepayment-calculator'],
      ['Loan affordability calculator', '/tools/loan-affordability-calculator'],
    ],
  },
  {
    slug: 'usd-to-inr-exchange-rate-bank-markup-guide',
    title: 'Live Currency Exchange Rates vs Bank Markup: How to Avoid Hidden Fees',
    description:
      'Learn why your bank gives less than the Google rate on USD, EUR, GBP, and AED transfers, how forex markups work, and how freelancers save 3–5% per payout.',
    category: 'Conversions & travel',
    readTime: '6 min read',
    updated: '2026-12-20',
    sections: [
      {
        heading: 'Why you never receive the exact Google exchange rate at banks',
        paragraphs: [
          'If you search USD to INR online and see 84.50, then open your bank app to convert a freelance invoice or international wire and receive only 81.80, the missing ₹2.70 per dollar is not a glitch—it is the bank’s foreign exchange spread (markup). Search engines and financial data APIs display the interbank mid-market rate, which sits halfway between global institutional buy and sell prices.',
        ],
      },
      {
        heading: 'Breaking down hidden markups on wires, cards, and freelance payouts',
        paragraphs: [
          'Traditional banks, credit cards, and airport currency booths make profit in two places: a visible fixed transfer fee (often $10 to $35 or ₹500 to ₹1,500) plus GST on currency conversion, AND an invisible 2.5% to 5% rate markup baked quietly into the exchange rate itself. On a $5,000 freelance project or international tuition transfer, a 3.5% hidden spread costs roughly ₹14,500+ on a single transaction—far more than any advertised transfer fee.',
        ],
      },
      {
        heading: 'Avoiding Dynamic Currency Conversion (DCC) while traveling',
        paragraphs: [
          'When swiping an Indian credit card abroad or paying at an overseas online checkout, payment terminals frequently ask: "Pay in USD/EUR or Pay in INR?" Always choose the local foreign currency (USD, EUR, GBP, AED), never INR. Selecting INR triggers Dynamic Currency Conversion, letting the merchant’s processor invent an unfavorable exchange rate carrying 4% to 8% extra markup on top of card charges.',
        ],
      },
      {
        heading: 'Tracking multi-currency quotes and historical invoice dates',
        paragraphs: [
          'Remote workers, importers, and travelers managing multiple currencies should compare live cross-rates regularly and keep custom rate spreadsheets honest. For tax filings and client bookkeeping, invoices must often be recorded using the exchange rate on the settlement or invoice date rather than today’s rate. Checking historical date rates and testing your bank’s quoted rate side by side in a Rate Calculator immediately exposes the real markup percentage.',
        ],
      },
      {
        heading: 'Practical checklist to keep more of every international payment',
        paragraphs: [
          'First check today’s baseline mid-market benchmark using our Currency Converter before initiating a wire or card purchase. Second plug your bank or platform’s offered quote into Custom Rate mode alongside mid-market value to calculate exact spread cost in rupees or dollars. Third compare dedicated multi-currency fintech accounts, zero-forex travel cards, or low-spread wire providers that charge transparent percentage fees close to true interbank rates.',
          'Here is a concrete comparison for a $2,000 SaaS payout or family remittance to India when mid-market USD/INR is ₹84.50. At mid-market value, $2,000 equals ₹1,69,000. A traditional bank quoting ₹81.70 plus a ₹1,000 wire fee leaves only ₹1,62,400—meaning you quietly lose ₹6,600 (nearly 3.9%). Checking your transfer quote in Multi-Currency mode and switching to a transparent low-spread transfer service recovering even ₹4,500 per invoice saves more than ₹54,000 over twelve monthly payouts.',
        ],
      },
    ],
    related: [
      ['Currency converter', '/tools/currency-converter'],
      ['Multi-currency converter', '/tools/multi-currency-converter'],
      ['Historical currency converter', '/tools/historical-currency-converter'],
      ['Currency rate calculator', '/tools/currency-rate-calculator'],
    ],
  },
  {
    slug: 'cgst-sgst-igst-reverse-gst-invoice-guide',
    title: 'CGST, SGST, IGST & Reverse GST Guide for Freelancers and Small Businesses',
    description:
      'Learn when to charge CGST+SGST vs IGST, how to reverse-extract GST from all-inclusive pricing, apply discounts properly, and verify monthly return totals.',
    category: 'Business & tax',
    readTime: '6 min read',
    updated: '2026-12-20',
    sections: [
      {
        heading: 'Understanding intra-state (CGST + SGST) vs inter-state (IGST) billing',
        paragraphs: [
          'Every GST-registered freelancer, agency, shopkeeper, and SaaS consultant must show the right tax split on customer invoices so buyers can claim Input Tax Credit (ITC) without return mismatches. When both your registered business address and your customer’s Place of Supply sit inside the same state, divide the total GST rate equally into Central GST (CGST) and State GST (SGST)—for example, an 18% service splits into 9% CGST + 9% SGST. When your client is located in another state or Union Territory, charge the full 18% on a single line as Integrated GST (IGST).',
        ],
      },
      {
        heading: 'Export of services and zero-rated invoices',
        paragraphs: [
          'Freelancers billing foreign clients outside India under a Letter of Undertaking (LUT) generally qualify as zero-rated export of services, allowing 0% GST billing provided foreign inward remittance arrives cleanly and proper LUT references appear on the invoice. Always confirm HSN/SAC classification codes and GST thresholds with a qualified chartered accountant before issuing tax invoices.',
        ],
      },
      {
        heading: 'Extracting taxable base value from all-inclusive quotes (Reverse GST)',
        paragraphs: [
          'Retailers, coaches, and D2C sellers often quote round all-inclusive MRP prices such as ₹999, ₹1,499, or ₹5,900. Never multiply an inclusive price by 18% directly when filing accounting entries; that calculates tax on top of tax. Instead, divide the gross total by (1 + rate/100): at 18% GST, ₹5,900 / 1.18 = ₹5,000 taxable base value, leaving ₹900 total GST (₹450 CGST + ₹450 SGST, or ₹900 IGST). At 5% GST, divide by 1.05; at 12%, divide by 1.12.',
        ],
      },
      {
        heading: 'Should trade discounts come before or after adding GST?',
        paragraphs: [
          'Always apply agreed invoice discounts directly on the base taxable price BEFORE calculating GST. Suppose a ₹10,000 web package receives a 10% client discount: the discounted taxable value becomes ₹9,000, and 18% GST applies to ₹9,000 (₹1,620 tax), giving a ₹10,620 final invoice. Applying discounts after tax creates messy reconciliation entries in GSTR-1.',
        ],
      },
      {
        heading: 'Monthly bookkeeping checklist using DailyTools Hub',
        paragraphs: [
          'Keep invoice preparation quick and error-free by running our GST Inclusive, GST Exclusive, and Reverse GST modes whenever creating estimates or checking vendor bills. Pair them with the Discount Calculator for pre-tax promotional quotes so taxable amounts, CGST/SGST splits, and rounded totals stay accurate down to the last rupee.',
          'Another practical habit for small businesses and agencies is keeping a clear summary line at the bottom of every invoice showing Total Taxable Value, CGST/SGST or IGST breakdown separately, and Grand Total Rounded in rupees. Suppose an interior consultant inside Karnataka bills a Bengaluru client ₹45,000 exclusive of 18% GST: the invoice lists ₹45,000 taxable service value, ₹4,050 CGST (9%), ₹4,050 SGST (9%), and ₹53,100 grand total. Separating these clearly accelerates client accounting approvals, speeds up B2B payments, and simplifies quarterly GSTR-3B reconciliation with zero formula disputes.',
        ],
      },
    ],
    related: [
      ['GST calculator', '/tools/gst-calculator'],
      ['Reverse GST calculator', '/tools/reverse-gst-calculator'],
      ['GST inclusive calculator', '/tools/gst-inclusive-calculator'],
      ['Discount calculator', '/tools/discount-calculator'],
    ],
  },
  {
    slug: 'two-factor-auth-and-passphrase-security-guide',
    title: '2FA, Passkeys, and Strong Passphrases: Complete Account Security Checklist',
    description:
      'Protect your email, banking, domain registrar, and social accounts using unique high-entropy passwords, Diceware passphrases, authenticator 2FA, and passkeys.',
    category: 'Security & privacy',
    readTime: '6 min read',
    updated: '2026-12-20',
    sections: [
      {
        heading: 'Why most account takeovers happen without hacking malware',
        paragraphs: [
          'Almost every account compromise starts with credential stuffing—attackers buying leaked email-and-password lists from minor breached websites and testing those exact credentials automatically against high-value targets like Gmail, banking portals, domain registrars, and UPI/payment apps. Even if your password contains symbols and numbers, reusing it across two websites leaves every account vulnerable the moment one smaller site suffers a leak.',
        ],
      },
      {
        heading: 'When to use 16-character random passwords vs word passphrases',
        paragraphs: [
          'Use two distinct password strategies so security stays effortless. First, for accounts saved inside a password manager, generate 16-to-20-character random strings mixing uppercase letters, lowercase letters, numbers, and symbols using Strong Password mode. Second, for credentials you must actually type by hand—your laptop login, phone recovery key, Wi-Fi router, or password-manager master key—pick a 4-to-5-word random passphrase like "Cedar-Marble-Rocket-48-Mint". Length beats tricky symbol substitutions every time.',
        ],
      },
      {
        heading: 'Upgrading from SMS OTP to authenticator apps & passkeys',
        paragraphs: [
          'SMS one-time codes are much better than nothing, yet remain vulnerable to SIM-swap fraud and roaming delays abroad. Wherever supported, enable time-based One-Time Passwords (TOTP) using an authenticator app (like Google Authenticator, Authy, or Ente Auth) or FIDO2 Passkeys backed by device biometrics (Face ID, fingerprint, or Windows Hello). Store printed or encrypted backup recovery codes safely offline in case your phone is lost.',
        ],
      },
      {
        heading: 'Securing your primary email and phone number first',
        paragraphs: [
          'Your primary email inbox and mobile SIM act as the master keys to almost every online financial account through "Forgot Password" links. Protect your main email with a dedicated unique password never typed anywhere else, turn on hardware or app-based 2FA, add a SIM PIN / carrier port-out lock if available, and review active logged-in devices quarterly.',
        ],
      },
      {
        heading: 'Quick 10-minute security audit checklist',
        paragraphs: [
          'Open the DailyTools Hub Password Generator in your browser (all passwords generate locally via cryptographic randomness and never touch any server). Generate fresh unique credentials for your top five accounts—email, banking, cloud console, domain registrar, and primary social login—enable authenticator 2FA on each, and export bulk temporary credentials cleanly whenever onboarding teammates or test environments.',
          'Wait before skipping low-priority accounts: hackers frequently break into forgotten forums, shopping stores, or old newsletter accounts first, harvest security questions and phone numbers, and pivot toward banking or email recovery flows. Even if a site offers no 2FA option at all, giving it a unique 16-character random password ensures a breach on that site remains completely isolated. Pair strong unique passwords, app-based 2FA or hardware passkeys, and cautious recovery settings so your digital identity and financial portals stay resilient against automated attacks year-round.',
        ],
      },
    ],
    related: [
      ['Password generator', '/tools/password-generator'],
      ['Strong password generator', '/tools/strong-password-generator'],
      ['Passphrase generator', '/tools/passphrase-generator'],
      ['PIN generator', '/tools/pin-generator'],
    ],
  },
];
