import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { articles } from './articles.js';
import { useQuery } from '@tanstack/react-query';
import { apiRequest } from '../../services/api/client.js';

function GuideSvgShell({ children }) {
  return (
    <svg
      viewBox="0 0 260 110"
      className="h-auto max-h-[78px] w-full max-w-[220px] sm:h-[98px] sm:max-h-none sm:max-w-[240px]"
      aria-hidden="true"
    >
      <ellipse cx="130" cy="74" rx="92" ry="28" fill="#dbeafe" opacity="0.65" />
      {children}
    </svg>
  );
}

function GuideGraphic({ index, slug }) {
  const key = (slug || '').toLowerCase();

  if (key.includes('gst') || key.includes('gold') || key.includes('jewellery')) {
    return (
      <GuideSvgShell>
        <g transform="rotate(-5 128 54)">
          <rect x="86" y="14" width="76" height="82" rx="9" fill="#ffffff" stroke="#bfdbfe" strokeWidth="2" />
          <rect x="96" y="24" width="56" height="14" rx="4" fill="#dbeafe" />
          <text
            x="124"
            y="34"
            textAnchor="middle"
            fill="#1d4ed8"
            fontSize="10"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            GST
          </text>
          <rect x="98" y="47" width="48" height="5" rx="2.5" fill="#93c5fd" />
          <rect x="98" y="58" width="38" height="5" rx="2.5" fill="#cbd5e1" />
          <rect x="98" y="69" width="46" height="5" rx="2.5" fill="#cbd5e1" />
          <rect x="98" y="80" width="32" height="5" rx="2.5" fill="#93c5fd" />
        </g>
        <circle cx="166" cy="68" r="18" fill="#f59e0b" />
        <text
          x="166"
          y="74"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="16"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          ₹
        </text>
      </GuideSvgShell>
    );
  }

  if (key.includes('qr') || key.includes('upi') || key.includes('whatsapp')) {
    return (
      <GuideSvgShell>
        <rect x="92" y="16" width="76" height="76" rx="12" fill="#ffffff" stroke="#bfdbfe" strokeWidth="2" />
        <rect x="102" y="26" width="20" height="20" rx="3" fill="#2563eb" />
        <rect x="107" y="31" width="10" height="10" rx="1.5" fill="#ffffff" />
        <rect x="138" y="26" width="20" height="20" rx="3" fill="#2563eb" />
        <rect x="143" y="31" width="10" height="10" rx="1.5" fill="#ffffff" />
        <rect x="102" y="62" width="20" height="20" rx="3" fill="#2563eb" />
        <rect x="107" y="67" width="10" height="10" rx="1.5" fill="#ffffff" />
        <rect x="128" y="28" width="6" height="6" rx="1" fill="#60a5fa" />
        <rect x="128" y="40" width="6" height="6" rx="1" fill="#2563eb" />
        <rect x="104" y="52" width="8" height="6" rx="1" fill="#60a5fa" />
        <rect x="118" y="52" width="12" height="6" rx="1" fill="#2563eb" />
        <rect x="136" y="52" width="20" height="6" rx="1" fill="#3b82f6" />
        <rect x="136" y="64" width="10" height="10" rx="2" fill="#10b981" />
        <rect x="150" y="72" width="8" height="10" rx="2" fill="#2563eb" />
      </GuideSvgShell>
    );
  }

  if (key.includes('password') || key.includes('passphrase') || key.includes('security')) {
    return (
      <GuideSvgShell>
        <path
          d="M128 18L162 30v24c0 21-14 35-34 42-20-7-34-21-34-42V30l34-12z"
          fill="#3b82f6"
        />
        <rect x="112" y="48" width="32" height="24" rx="5" fill="#ffffff" />
        <path
          d="M119 48v-7a9 9 0 0 1 18 0v7"
          stroke="#dbeafe"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="128" cy="59" r="3.5" fill="#1d4ed8" />
        <circle cx="164" cy="70" r="17" fill="#10b981" />
        <path
          d="M157 70l4.5 4.5L172 64"
          stroke="#ffffff"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </GuideSvgShell>
    );
  }

  if (key.includes('date') || key.includes('business-days')) {
    return (
      <GuideSvgShell>
        <rect x="86" y="20" width="84" height="72" rx="10" fill="#ffffff" stroke="#bfdbfe" strokeWidth="2" />
        <rect x="86" y="20" width="84" height="20" rx="10" fill="#3b82f6" />
        <rect x="86" y="32" width="84" height="8" fill="#3b82f6" />
        <rect x="104" y="13" width="7" height="14" rx="3.5" fill="#93c5fd" />
        <rect x="145" y="13" width="7" height="14" rx="3.5" fill="#93c5fd" />
        <rect x="98" y="49" width="14" height="11" rx="2.5" fill="#dbeafe" />
        <rect x="121" y="49" width="14" height="11" rx="2.5" fill="#dbeafe" />
        <rect x="144" y="49" width="14" height="11" rx="2.5" fill="#bfdbfe" />
        <rect x="98" y="66" width="14" height="11" rx="2.5" fill="#dbeafe" />
        <rect x="121" y="66" width="14" height="11" rx="2.5" fill="#0ea5e9" />
        <rect x="144" y="66" width="14" height="11" rx="2.5" fill="#dbeafe" />
        <circle cx="166" cy="72" r="17" fill="#06b6d4" />
        <path
          d="M166 63v9l6 4"
          stroke="#ffffff"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </GuideSvgShell>
    );
  }

  if (
    key.includes('unit') ||
    key.includes('currency') ||
    key.includes('conversion') ||
    key.includes('exchange') ||
    key.includes('sqft') ||
    key.includes('cent') ||
    key.includes('acre')
  ) {
    return (
      <GuideSvgShell>
        <rect x="76" y="24" width="52" height="58" rx="10" fill="#4f8ef7" />
        <text
          x="102"
          y="59"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="18"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          $
        </text>
        <rect x="132" y="24" width="52" height="58" rx="10" fill="#ffffff" stroke="#bfdbfe" strokeWidth="2" />
        <text
          x="158"
          y="59"
          textAnchor="middle"
          fill="#1d4ed8"
          fontSize="18"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          ₹
        </text>
        <circle cx="130" cy="54" r="16" fill="#f59e0b" />
        <path
          d="M123 50h14m-4-4l4 4-4 4m4 4h-14m4-4l-4 4 4 4"
          stroke="#ffffff"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </GuideSvgShell>
    );
  }

  if (key.includes('emi') || key.includes('loan') || key.includes('prepayment')) {
    return (
      <GuideSvgShell>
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
      </GuideSvgShell>
    );
  }

  if (
    key.includes('image') ||
    key.includes('compress') ||
    key.includes('photo') ||
    key.includes('resize')
  ) {
    return (
      <GuideSvgShell>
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
      </GuideSvgShell>
    );
  }

  if (key.includes('percent') || index === 0) {
    return (
      <GuideSvgShell>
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
      </GuideSvgShell>
    );
  }

  return (
    <GuideSvgShell>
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
    </GuideSvgShell>
  );
}

export function useGuidesList() {
  const { data } = useQuery({
    queryKey: ['articles', 'highlights'],
    queryFn: () => apiRequest('/articles?limit=24'),
    retry: false,
    staleTime: 300000,
  });

  const remoteItems = data?.items || [];
  if (!remoteItems.length) return articles;

  const merged = [...remoteItems, ...articles.filter((a) => !remoteItems.some((r) => r.slug === a.slug))];
  return merged.map((item) => {
    const localMatch = articles.find((a) => a.slug === item.slug);
    return {
      ...localMatch,
      ...item,
      category: item.category || localMatch?.category,
      description: item.description || item.excerpt || localMatch?.description,
    };
  });
}

export function GuideCard({ article, index }) {
  return (
    <Link
      to={`/articles/${article.slug}`}
      title={article.title}
      className="group relative flex h-full flex-row items-center overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft transition duration-200 ease-out hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card active:scale-[0.99] sm:flex-col sm:items-stretch dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/50"
    >
      <div className="relative grid w-[90px] shrink-0 self-stretch place-items-center bg-gradient-to-b from-[#f0f6ff] to-[#f8fbff] p-1.5 sm:w-auto sm:px-3.5 sm:pb-1 sm:pt-3 dark:from-[#172540] dark:to-[#111b2e]">
        <GuideGraphic index={index} slug={article.slug} />
      </div>
      <div className="flex min-w-0 flex-1 flex-col px-3 py-3 sm:px-4 sm:pb-4 sm:pt-3">
        {article.category && (
          <span className="mb-1 inline-block w-fit rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-700 dark:bg-blue-500/15 dark:text-blue-300">
            {article.category}
          </span>
        )}
        <b className="line-clamp-2 text-[14px] font-extrabold leading-snug text-slate-900 group-hover:text-brand-600 sm:text-[15px] dark:text-white dark:group-hover:text-blue-400">
          {article.title}
        </b>
        <p className="mt-1.5 line-clamp-2 flex-1 text-[12px] leading-relaxed text-slate-500 sm:text-[12.5px] dark:text-slate-400">
          {article.description || article.excerpt}
        </p>
        <span className="mt-2.5 hidden items-center gap-1.5 text-[13px] font-bold text-brand-600 sm:inline-flex dark:text-blue-400">
          Read Guide <ArrowRight size={13} />
        </span>
      </div>
      <ArrowRight
        size={16}
        className="mr-3 shrink-0 text-slate-500 sm:hidden dark:text-slate-400"
      />
    </Link>
  );
}

export default function ArticleHighlights() {
  const listed = useGuidesList();
  const visibleGuides = listed.slice(0, 8);

  return (
    <section
      className="mx-auto w-full max-w-[1160px] scroll-mt-[72px] px-3 pb-3 pt-7 sm:px-4 md:scroll-mt-[84px] md:pt-12 xl:max-w-[1220px]"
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
          title={`View all ${listed.length} guides and tutorials`}
          className="inline-flex items-center gap-1 whitespace-nowrap text-[13px] font-bold text-brand-600 hover:underline sm:gap-1.5 sm:text-[13.5px] dark:text-blue-400"
          to="/articles"
        >
          <span className="sm:hidden">View All ({listed.length})</span>
          <span className="hidden sm:inline">View All {listed.length} Guides</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
        {visibleGuides.map((article, index) => (
          <GuideCard key={article.slug} article={article} index={index} />
        ))}
      </div>
    </section>
  );
}
