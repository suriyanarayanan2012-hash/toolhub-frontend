import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Home } from 'lucide-react';
import Seo from '../../components/seo/Seo.jsx';
import AdSlot from '../../components/ads/AdSlot.jsx';
import { GuideCard, useGuidesList } from './ArticleHighlights.jsx';

export default function ArticlesIndexPage() {
  const listed = useGuidesList();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...new Set(listed.map((a) => a.category).filter(Boolean))];
  const visible =
    selectedCategory === 'All'
      ? listed
      : listed.filter((a) => a.category === selectedCategory);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Helpful Guides & Tutorials | DailyTools Hub',
    description:
      'Step-by-step guides on loan EMI, GST invoicing, govt exam photo resizing, exchange rate markups, account security, and unit conversions.',
    url: `${location.origin}/articles`,
    publisher: { '@type': 'Organization', name: 'DailyTools Hub' },
  };

  return (
    <>
      <Seo
        title="All Guides & Tutorials | DailyTools Hub"
        description="Explore practical guides covering EMI balance transfers, GST invoicing, 20KB–100KB govt exam photos, forex markups, strong passwords, and everyday calculations."
        keywords="dailytools hub guides, emi guide, gst reverse calculation, passport photo kb resize, currency markup tips"
        path="/articles"
        structuredData={structuredData}
      />
      <div className="mx-auto w-full max-w-[1160px] px-3 pb-16 pt-4 sm:px-4 sm:pt-7 xl:max-w-[1220px]">
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex items-center gap-1.5 text-[12px] text-slate-500 dark:text-slate-400"
        >
          <Link
            to="/"
            title="DailyTools Hub Home"
            className="inline-flex items-center gap-1 font-medium text-brand-600 hover:underline dark:text-blue-400"
          >
            <Home size={13} /> Home
          </Link>
          <span>/</span>
          <b className="font-semibold text-slate-800 dark:text-slate-200">Guides</b>
        </nav>

        <header className="mb-6">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-[11.5px] font-bold text-brand-700 dark:bg-blue-500/15 dark:text-blue-300">
            <BookOpen size={14} /> {listed.length} Step-by-Step Guides
          </div>
          <h1 className="text-[26px] font-extrabold tracking-tight text-slate-900 sm:text-[34px] dark:text-white">
            Helpful Guides &amp; Tutorials
          </h1>
          <p className="mt-1.5 max-w-[680px] text-[14px] leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300">
            Practical formulas, worked examples, and checklists to get faster, more accurate results from every calculator, converter, and image utility.
          </p>
        </header>

        <div className="mb-6">
          <AdSlot placement="banner" />
        </div>

        <div className="mb-5 flex flex-wrap gap-2" role="tablist" aria-label="Filter guides by category">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-bold transition ${
                  active
                    ? 'bg-brand-600 text-white shadow-sm dark:bg-blue-500'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-brand-300 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500/50'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {visible.map((article, index) => (
            <GuideCard key={article.slug} article={article} index={index} />
          ))}
        </div>
      </div>
    </>
  );
}
