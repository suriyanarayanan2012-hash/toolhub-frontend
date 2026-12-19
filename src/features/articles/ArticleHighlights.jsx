import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { articles } from './articles.js';
import { useQuery } from '@tanstack/react-query';
import { apiRequest } from '../../services/api/client.js';

function GuideGraphic({ index, slug }) {
  const key = slug || '';
  if (key.includes('percent') || index === 0) {
    return (
      <svg viewBox="0 0 260 110" className="h-auto max-h-[82px] w-full max-w-[240px] sm:h-[104px] sm:max-h-none" aria-hidden="true">
        <ellipse cx="130" cy="70" rx="92" ry="30" fill="#dbeafe" opacity="0.65" />
        <rect x="86" y="16" width="68" height="80" rx="10" fill="#4f8ef7" />
        <rect x="96" y="25" width="48" height="16" rx="4" fill="#dbeafe" />
        <rect x="96" y="48" width="12" height="10" rx="2.5" fill="#bfdbfe" />
        <rect x="114" y="48" width="12" height="10" rx="2.5" fill="#bfdbfe" />
        <rect x="132" y="48" width="12" height="10" rx="2.5" fill="#bfdbfe" />
        <rect x="96" y="64" width="12" height="10" rx="2.5" fill="#bfdbfe" />
        <rect x="114" y="64" width="12" height="10" rx="2.5" fill="#bfdbfe" />
        <rect x="132" y="64" width="12" height="10" rx="2.5" fill="#93c5fd" />
        <rect x="96" y="80" width="29" height="8" rx="2.5" fill="#bfdbfe" />
        <rect x="132" y="80" width="12" height="8" rx="2.5" fill="#fbbf24" />
        <circle cx="164" cy="58" r="19" fill="#f59e0b" />
        <text
          x="164"
          y="65"
          textAnchor="middle"
          fill="#fff"
          fontSize="20"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          %
        </text>
      </svg>
    );
  }
  if (key.includes('emi') || index === 1) {
    return (
      <svg viewBox="0 0 260 110" className="h-auto max-h-[82px] w-full max-w-[240px] sm:h-[104px] sm:max-h-none" aria-hidden="true">
        <ellipse cx="130" cy="74" rx="92" ry="28" fill="#dbeafe" opacity="0.65" />
        <g transform="rotate(-10 135 55)">
          <rect x="108" y="14" width="70" height="80" rx="8" fill="#fff" stroke="#bfdbfe" strokeWidth="2" />
          <text
            x="143"
            y="40"
            textAnchor="middle"
            fill="#1d4ed8"
            fontSize="16"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            EMI
          </text>
          <rect x="120" y="50" width="46" height="5" rx="2.5" fill="#93c5fd" />
          <rect x="120" y="61" width="38" height="5" rx="2.5" fill="#cbd5e1" />
          <rect x="120" y="72" width="44" height="5" rx="2.5" fill="#cbd5e1" />
          <rect x="120" y="83" width="26" height="5" rx="2.5" fill="#93c5fd" />
        </g>
        <ellipse cx="96" cy="84" rx="18" ry="6" fill="#d97706" />
        <rect x="78" y="74" width="36" height="10" fill="#f59e0b" />
        <ellipse cx="96" cy="74" rx="18" ry="6" fill="#fcd34d" />
        <rect x="78" y="62" width="36" height="10" fill="#f59e0b" />
        <ellipse cx="96" cy="62" rx="18" ry="6" fill="#fde68a" />
        <rect x="78" y="50" width="36" height="10" fill="#f59e0b" />
        <ellipse cx="96" cy="50" rx="18" ry="6" fill="#fef3c7" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 260 110" className="h-auto max-h-[82px] w-full max-w-[240px] sm:h-[104px] sm:max-h-none" aria-hidden="true">
      <ellipse cx="130" cy="74" rx="92" ry="28" fill="#dbeafe" opacity="0.65" />
      <g transform="rotate(-6 122 52)">
        <rect x="78" y="20" width="88" height="64" rx="10" fill="#3b82f6" />
        <circle cx="102" cy="40" r="7" fill="#dbeafe" />
        <path d="M84 74l24-26 18 18 12-12 22 20z" fill="#93c5fd" />
      </g>
      <circle cx="168" cy="70" r="19" fill="#10b981" />
      <path
        d="M168 60v16m0 0l-6-6m6 6l6-6"
        stroke="#fff"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export default function ArticleHighlights() {
  const { data } = useQuery({
    queryKey: ['articles', 'highlights'],
    queryFn: () => apiRequest('/articles?limit=12'),
    retry: false,
    staleTime: 300000,
  });

  const remoteItems = data?.items || [];
  const listed = remoteItems.length
    ? [
        ...remoteItems,
        ...articles.filter((a) => !remoteItems.some((r) => r.slug === a.slug)),
      ]
    : articles;

  const featured = listed.slice(0, 3);
  const moreGuides = listed.slice(3, 9);

  return (
    <section
      className="mx-auto w-full max-w-[1160px] px-3 pb-3 pt-7 sm:px-4 md:pt-12 xl:max-w-[1220px]"
      id="guides"
    >
      <div className="mb-3.5 flex items-center justify-between gap-2 sm:mb-5 sm:items-end">
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="text-brand-600 dark:text-blue-400" aria-hidden="true">
            <BookOpen size={21} />
          </span>
          <div>
            <h2 className="text-[18px] font-extrabold tracking-tight text-slate-900 sm:text-[22px] dark:text-white">
              <span className="sm:hidden">Helpful Guides</span>
              <span className="hidden sm:inline">Helpful Guides &amp; Articles</span>
            </h2>
            <p className="mt-0.5 hidden text-[13.5px] text-slate-500 sm:block dark:text-slate-400">
              Practical tutorials, formulas, and best practices for everyday tasks.
            </p>
          </div>
        </div>
        <Link
          title={listed[0]?.title || 'Read Guides'}
          className="inline-flex items-center gap-1 whitespace-nowrap text-[13px] font-bold text-brand-600 hover:underline sm:gap-1.5 sm:text-[13.5px] dark:text-blue-400"
          to={`/articles/${listed[0]?.slug || ''}`}
        >
          <span className="sm:hidden">View All</span>
          <span className="hidden sm:inline">Read Featured Guide</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 md:gap-3.5 lg:gap-[18px]">
        {featured.map((article, index) => (
          <Link
            to={`/articles/${article.slug}`}
            title={article.title}
            key={article.slug}
            className="group relative flex flex-row items-center overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft transition duration-200 ease-out hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card active:scale-[0.99] sm:flex-col sm:items-stretch dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/50"
          >
            <div className="relative grid w-[108px] shrink-0 self-stretch place-items-center bg-gradient-to-b from-[#f0f6ff] to-[#f8fbff] p-2 sm:w-auto sm:px-4 sm:pb-1.5 sm:pt-3.5 dark:from-[#172540] dark:to-[#111b2e]">
              <GuideGraphic index={index} slug={article.slug} />
              <ArrowRight
                size={16}
                className="absolute right-3 top-3 hidden text-slate-600 md:block lg:hidden dark:text-slate-400"
              />
            </div>
            <div className="flex flex-1 flex-col px-3.5 py-3 sm:px-4 sm:pb-4 sm:pt-3 lg:px-5 lg:pb-[18px] lg:pt-3.5">
              <b className="line-clamp-2 text-[14.5px] font-extrabold leading-snug text-slate-900 md:text-[15px] lg:text-[16px] dark:text-white">
                {article.title}
              </b>
              <p className="mt-1 line-clamp-2 flex-1 text-[12px] leading-relaxed text-slate-500 sm:mt-2 sm:text-[12.5px] lg:mb-3.5 lg:text-[13px] dark:text-slate-400">
                {article.description || article.excerpt}
              </p>
              <span className="hidden items-center gap-1.5 text-[13.5px] font-bold text-brand-600 lg:inline-flex dark:text-blue-400">
                Read Guide <ArrowRight size={14} />
              </span>
            </div>
            <ArrowRight
              size={17}
              className="mr-3.5 shrink-0 text-slate-600 sm:hidden dark:text-slate-400"
            />
          </Link>
        ))}
      </div>

      {moreGuides.length > 0 && (
        <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {moreGuides.map((article) => (
            <Link
              key={article.slug}
              to={`/articles/${article.slug}`}
              title={article.title}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left shadow-soft transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/50"
            >
              <div className="min-w-0">
                <b className="block truncate text-[13.5px] font-bold text-slate-900 dark:text-white">
                  {article.title}
                </b>
                <small className="mt-0.5 block truncate text-[12px] text-slate-500 dark:text-slate-400">
                  {article.description || article.excerpt}
                </small>
              </div>
              <ArrowRight size={15} className="shrink-0 text-brand-600 dark:text-blue-400" />
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
