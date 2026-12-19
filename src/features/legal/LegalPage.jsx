import { Link, useParams } from 'react-router-dom';
import Seo from '../../components/seo/Seo.jsx';

const pages = {
  privacy: {
    title: 'Privacy policy',
    keywords: 'dailytools hub privacy policy, browser-based privacy, no data upload tools',
    description: 'Learn what data DailyTools Hub processes when you use its online tools.',
    sections: [
      [
        'Tools and files',
        'All calculators, converters, text utilities, password generation, QR generation and image processing run locally in your browser. The site does not upload your inputs or send them to third-party tool APIs.',
      ],
      [
        'Contact and feedback',
        'If you send a message through the contact form, the message and the email address you choose to provide are stored so the site operator can review and respond. Do not include sensitive information.',
      ],
      [
        'Admin sessions',
        'The separate admin app uses a short-lived, secure, HTTP-only session cookie for authorized administrators. This does not apply to public tool users.',
      ],
      [
        'Advertising and analytics',
        'The current site displays advertisement placeholders and does not load an AdSense script. Aggregate analytics APIs are available to the operator; public event tracking is not currently enabled. This policy should be updated if advertising, analytics or other third-party services are added.',
      ],
      [
        'Your choices',
        'You can use browser-based tools without an account. For questions about a contact message, use the contact form and include enough information for the operator to identify it.',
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
          <Link to="/" className="font-medium text-brand-600 hover:underline dark:text-blue-400">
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
            Last updated December 16, 2026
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
