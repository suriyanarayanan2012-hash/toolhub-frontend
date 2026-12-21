import { Link, useParams } from 'react-router-dom';
import Seo from '../../components/seo/Seo.jsx';
import { legalPages as pages } from './legalPages.js';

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
        title={page.seoTitle || `${page.title} | DailyTools Hub`}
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
