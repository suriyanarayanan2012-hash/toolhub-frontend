import { Link, useParams } from 'react-router-dom';
import Seo from '../../components/seo/Seo.jsx';

const pages = {
  about: {
    title: 'About DailyTools Hub',
    keywords: 'about dailytools hub, free online utilities, browser-based calculators and converters',
    description:
      'Learn about DailyTools Hub — fast, free, privacy-friendly online calculators, converters, image tools, and text utilities.',
    sections: [
      [
        'Our mission',
        'DailyTools Hub provides fast, clean, everyday online tools — including financial calculators, unit and currency converters, image optimizers, QR code generators, and text utilities — without forcing registrations, paywalls, or cluttered popups.',
      ],
      [
        'Privacy-first design',
        'Most tools run directly inside your browser so your numbers, text, passwords, and images stay on your device. Large or specialized image operations only use temporary processing when your browser does not natively support a format.',
      ],
      [
        'Built for speed & accuracy',
        'Every calculator mode is focused on real everyday tasks with transparent formulas, mobile-friendly controls, and helpful usage guides. Have a suggestion or found an issue? Reach out anytime via our Contact page.',
      ],
    ],
  },
  privacy: {
    title: 'Privacy policy',
    keywords: 'dailytools hub privacy policy, adsense cookies, browser-based privacy',
    description: 'Learn how DailyTools Hub handles data, analytics, and Google AdSense cookies.',
    sections: [
      [
        'Tools and local processing',
        'Calculators, unit and temperature converters, text utilities, password generation, QR generation, and standard image processing run locally in your browser. We do not store or sell your calculator inputs or uploaded images.',
      ],
      [
        'Advertising and Google AdSense cookies',
        'We partner with Google AdSense to display non-intrusive advertisements that help keep DailyTools Hub free. Third-party vendors, including Google, use cookies to serve ads based on a user’s prior visits to this website or other websites. You may opt out of personalized advertising by visiting Google Ads Settings (https://adssettings.google.com) or https://www.aboutads.info/choices/.',
      ],
      [
        'Analytics',
        'When enabled by the site operator, Google Analytics 4 (GA4) collects aggregate usage statistics (such as page views, device types, and traffic sources) to help improve our tools. This data does not identify you personally.',
      ],
      [
        'Contact and feedback messages',
        'If you send a message through the Contact form, the message and any email address you voluntarily provide are stored solely so our team can review and respond. Please do not include sensitive personal or financial information.',
      ],
      [
        'Your choices',
        'You can use all DailyTools Hub utilities without creating an account, disable cookies in your browser settings, or contact us with any privacy questions via the Contact page.',
      ],
    ],
  },
  terms: {
    title: 'Terms of use',
    keywords: 'dailytools hub terms of use, online tools terms, usage agreement',
    description: 'Terms for using DailyTools Hub online utilities.',
    sections: [
      [
        'Using the tools',
        'DailyTools Hub provides general purpose utilities. You are responsible for checking results before relying on them. Calculations and conversions are estimates and may not reflect provider fees, tax rules, loan terms or other real-world conditions.',
      ],
      [
        'No professional advice',
        'The site does not provide financial, tax, legal, medical or other professional advice. Consult a qualified professional or relevant authority for decisions that depend on your circumstances.',
      ],
      [
        'Your content',
        'Only submit content you have the right to use. Browser-based image and text tools process data locally; contact messages are stored for review.',
      ],
      [
        'Availability',
        'Tools and external rate services may be unavailable or change over time. Use of the site is at your own discretion.',
      ],
    ],
  },
  disclaimer: {
    title: 'Disclaimer',
    keywords: 'dailytools hub disclaimer, calculator accuracy notice, financial conversion estimates',
    description: 'Important disclaimer regarding calculations, conversions, and reference tools.',
    sections: [
      [
        'Informational use only',
        'All calculators, converters, and generators on DailyTools Hub are provided for informational and educational convenience. Results should be verified independently before making financial, legal, medical, or tax decisions.',
      ],
      [
        'Reference rates and estimates',
        'Currency rates, GST amounts, loan EMIs, and date calculations are based on standard formulas and public reference feeds and may differ from your bank, lender, or government filing values.',
      ],
    ],
  },
};

export default function LegalPage() {
  const { slug } = useParams();
  const page = pages[slug];
  if (!page) {
    return (
      <div className="mx-auto w-full max-w-[760px] px-4 py-12">
        <h1 className="text-[28px] font-extrabold text-slate-900 dark:text-white">Page not found</h1>
        <Link
          to="/"
          title="Return to DailyTools Hub"
          className="mt-3 inline-block text-[14px] font-semibold text-brand-600 hover:underline dark:text-blue-400"
        >
          Return to DailyTools Hub
        </Link>
      </div>
    );
  }
  return (
    <>
      <Seo
        title={`${page.title} | DailyTools Hub`}
        description={page.description}
        keywords={page.keywords}
        path={`/${slug}`}
      />
      <div className="mx-auto w-full max-w-[760px] px-4 pb-16 pt-8 sm:pt-10">
        <nav
          aria-label="Breadcrumb"
          className="mb-3 flex items-center gap-1.5 text-[12.5px] text-slate-500 dark:text-slate-400"
        >
          <Link
            to="/"
            title="DailyTools Hub Home"
            className="font-medium text-brand-600 hover:underline dark:text-blue-400"
          >
            Home
          </Link>
          <span>/</span>
          <b className="font-semibold text-slate-800 dark:text-slate-200">{page.title}</b>
        </nav>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-[11px] font-extrabold uppercase tracking-[1px] text-brand-600 dark:text-blue-400">
            DAILYTOOLS HUB
          </div>
          <h1 className="mt-2 text-[30px] font-extrabold tracking-tight text-slate-900 sm:text-[38px] dark:text-white">
            {page.title}
          </h1>
          <p className="mb-8 mt-1 text-[12px] text-slate-500 dark:text-slate-400">
            Last updated December 20, 2026
          </p>
          <div className="space-y-6">
            {page.sections.map(([heading, text]) => (
              <section key={heading}>
                <h2 className="text-[18px] font-bold text-slate-900 dark:text-white">{heading}</h2>
                <p className="mt-1.5 text-[14px] leading-relaxed text-slate-600 dark:text-slate-300">
                  {text}
                </p>
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
