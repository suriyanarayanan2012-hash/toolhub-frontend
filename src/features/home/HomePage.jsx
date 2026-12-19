import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Search,
  Star,
  Calculator,
  Repeat2,
  Image,
  Type,
  QrCode,
  CalendarDays,
  ShieldCheck,
  Zap,
  Users,
  Smartphone,
  Flame,
  LayoutGrid,
  FileText,
  Sparkles,
  Wrench,
  Target,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiRequest } from '../../services/api/client.js';
import Reveal from '../../components/motion/Reveal.jsx';
import Seo from '../../components/seo/Seo.jsx';
import AdSlot from '../../components/ads/AdSlot.jsx';
import { toolList, toolModeLinks, categories } from '../tools/toolRegistry.js';
import ArticleHighlights from '../articles/ArticleHighlights.jsx';

const TONE_CLASSES = {
  blue: 'bg-blue-50 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400',
  sky: 'bg-sky-50 text-sky-600 dark:bg-sky-500/20 dark:text-sky-400',
  teal: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400',
  green: 'bg-emerald-50 text-emerald-500 dark:bg-emerald-500/20 dark:text-emerald-400',
  purple: 'bg-violet-50 text-violet-600 dark:bg-violet-500/20 dark:text-violet-400',
  indigo: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400',
  orange: 'bg-orange-50 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400',
  red: 'bg-red-50 text-red-600 dark:bg-red-500/20 dark:text-red-400',
  pink: 'bg-pink-50 text-pink-600 dark:bg-pink-500/20 dark:text-pink-400',
  cyan: 'bg-cyan-50 text-cyan-600 dark:bg-cyan-500/20 dark:text-cyan-400',
};

const categoryMeta = {
  Calculators: { icon: Calculator, tone: 'blue' },
  Converters: { icon: Repeat2, tone: 'sky' },
  'Image tools': { icon: Image, tone: 'teal' },
  'Text tools': { icon: Type, tone: 'purple' },
  Generators: { icon: Sparkles, tone: 'indigo' },
  'Date tools': { icon: CalendarDays, tone: 'cyan' },
};

const popularOrder = [
  'percentage-calculator',
  'age-calculator',
  'emi-calculator',
  'gst-calculator',
  'image-compressor',
  'qr-code-generator',
];

const popularChips = [
  ['EMI Calculator', '/tools/emi-calculator'],
  ['GST Calculator', '/tools/gst-calculator'],
  ['Image Compressor', '/tools/image-compressor'],
  ['QR Generator', '/tools/qr-code-generator'],
];

function HeroIllustration() {
  return (
    <div
      className="relative mx-auto hidden h-[260px] w-full max-w-[440px] origin-center scale-[0.74] place-items-center md:grid lg:h-[310px] lg:scale-100"
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute -top-2 right-7 h-[280px] w-[280px] rounded-full bg-[radial-gradient(circle,rgba(191,219,254,0.65),transparent_72%)] blur-[2px] dark:bg-[radial-gradient(circle,rgba(37,99,235,0.22),transparent_72%)]" />
      <div className="pointer-events-none absolute bottom-0 left-5 h-[220px] w-[220px] rounded-full bg-[radial-gradient(circle,rgba(147,197,253,0.5),transparent_72%)] blur-[2px] dark:bg-[radial-gradient(circle,rgba(56,189,248,0.14),transparent_72%)]" />

      {/* Laptop mockup */}
      <div className="relative z-[2] w-[270px] drop-shadow-[0_22px_28px_rgba(15,38,92,0.18)]">
        <div className="flex h-[170px] flex-col gap-3 rounded-t-[14px] rounded-b-[4px] border-[7px] border-slate-800 bg-gradient-to-br from-white to-blue-50 p-4 dark:border-slate-700 dark:from-slate-800 dark:to-slate-900">
          <div className="flex justify-center">
            <span className="grid h-[38px] w-[38px] place-items-center rounded-[10px] bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-[0_6px_14px_rgba(37,99,235,0.35)]">
              <Wrench size={20} strokeWidth={2.3} />
            </span>
          </div>
          <div className="grid flex-1 grid-cols-3 gap-2">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span
                key={i}
                className="rounded-[7px] border border-[#d1e3fc] bg-gradient-to-b from-blue-100 to-blue-50 dark:border-slate-700 dark:from-slate-700 dark:to-slate-800"
              />
            ))}
          </div>
        </div>
        <div className="-ml-[6%] flex h-[13px] w-[112%] justify-center rounded-b-[12px] rounded-t-[2px] bg-gradient-to-b from-slate-200 to-slate-400 dark:from-slate-600 dark:to-slate-800">
          <span className="h-1 w-[52px] rounded-b-[6px] bg-slate-500 dark:bg-slate-950" />
        </div>
      </div>

      {/* Floating cards */}
      <div className="dt-float-a absolute left-3.5 top-2.5 z-[3] flex min-w-[96px] -rotate-[8deg] flex-col items-center gap-1.5 rounded-[14px] border border-slate-200 bg-white px-3.5 py-2.5 shadow-[0_12px_26px_rgba(15,38,92,0.11)] dark:border-slate-700 dark:bg-slate-900">
        <span className={`grid h-[34px] w-[34px] place-items-center rounded-[10px] ${TONE_CLASSES.blue}`}>
          <Calculator size={20} />
        </span>
        <b className="whitespace-nowrap text-[12px] font-bold text-slate-900 dark:text-slate-100">
          Calculate
        </b>
      </div>

      <div className="dt-float-b absolute right-2 top-3 z-[3] flex min-w-[96px] rotate-[7deg] flex-col items-center gap-1.5 rounded-[14px] border border-slate-200 bg-white px-3.5 py-2.5 shadow-[0_12px_26px_rgba(15,38,92,0.11)] dark:border-slate-700 dark:bg-slate-900">
        <span className={`grid h-[34px] w-[34px] place-items-center rounded-[10px] ${TONE_CLASSES.teal}`}>
          <Image size={20} />
        </span>
        <b className="whitespace-nowrap text-[12px] font-bold text-slate-900 dark:text-slate-100">
          Edit Images
        </b>
      </div>

      <div className="dt-float-b absolute bottom-6 left-6 z-[3] flex min-w-[96px] -rotate-[6deg] flex-col items-center gap-1.5 rounded-[14px] border border-slate-200 bg-white px-3.5 py-2.5 shadow-[0_12px_26px_rgba(15,38,92,0.11)] dark:border-slate-700 dark:bg-slate-900">
        <span className={`grid h-[34px] w-[34px] place-items-center rounded-[10px] ${TONE_CLASSES.red}`}>
          <FileText size={20} />
        </span>
        <b className="whitespace-nowrap text-[12px] font-bold text-slate-900 dark:text-slate-100">
          Text Tools
        </b>
      </div>

      <div className="dt-float-a absolute bottom-5 right-4 z-[3] flex min-w-[96px] rotate-[7deg] flex-col items-center gap-1.5 rounded-[14px] border border-slate-200 bg-white px-3.5 py-2.5 shadow-[0_12px_26px_rgba(15,38,92,0.11)] dark:border-slate-700 dark:bg-slate-900">
        <span className={`grid h-[34px] w-[34px] place-items-center rounded-[10px] ${TONE_CLASSES.sky}`}>
          <Repeat2 size={20} />
        </span>
        <b className="whitespace-nowrap text-[12px] font-bold text-slate-900 dark:text-slate-100">
          Convert
        </b>
      </div>
    </div>
  );
}

const wrap = 'mx-auto w-full max-w-[1160px] px-3 sm:px-4 xl:max-w-[1220px]';

export default function HomePage() {
  const [query, setQuery] = useState('');
  const searchRef = useRef(null);
  const toolsSectionRef = useRef(null);

  const { data } = useQuery({
    queryKey: ['tools', 'public'],
    queryFn: () => apiRequest('/tools?limit=100'),
    retry: false,
    staleTime: 300000,
  });

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const availableTools = useMemo(() => {
    const entries = data?.items || [];
    if (!(data?.pagination?.total > 0)) return toolList;
    return toolList
      .map((tool) => {
        const record = entries.find((item) => item.slug === tool.slug);
        if (!record) return null;
        return { ...tool, name: record.name, description: record.description };
      })
      .filter(Boolean);
  }, [data]);

  const orderedPopular = useMemo(() => {
    const rank = (slug) => {
      const i = popularOrder.indexOf(slug);
      return i === -1 ? 999 : i;
    };
    return [...availableTools].sort((a, b) => rank(a.slug) - rank(b.slug));
  }, [availableTools]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return orderedPopular;
    const toSearchCard = (m) => ({
      slug: m.key,
      to: m.to,
      name: m.name,
      description: `${m.parentName} mode — opens directly on ${m.name}`,
      category: m.category,
      tone: m.tone,
      icon: m.icon,
    });
    const exactModeMatches = toolModeLinks
      .filter((m) => m.name.toLowerCase().includes(q))
      .map(toSearchCard);
    const keywordModeMatches = toolModeLinks
      .filter((m) => !m.name.toLowerCase().includes(q) && m.searchText.includes(q))
      .map(toSearchCard);
    const toolMatches = availableTools.filter((t) =>
      `${t.name} ${t.category} ${t.description} ${t.seo || ''}`.toLowerCase().includes(q),
    );
    return [...exactModeMatches, ...toolMatches, ...keywordModeMatches];
  }, [availableTools, orderedPopular, query]);

  function handleSearchSubmit(e) {
    e.preventDefault();
    toolsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <div id="top" className="dt-enter">
      <Seo
        title="DailyTools Hub — Free online tools for everyday tasks"
        description="Fast, free tools for calculations, conversions, images, text and more. Private browser-based utilities with no signup required."
        keywords="online tools, free calculators, unit converter, image compressor, qr code generator, dailytools hub"
        path="/"
      />

      {/* HERO: CENTERED SEARCH + POPULAR TOOLS */}
      <section
        className="dt-hero-bg w-full scroll-mt-[72px] pb-6 pt-5 sm:pb-8 sm:pt-8 md:scroll-mt-[84px]"
        id="tools"
        ref={toolsSectionRef}
      >
        <h1 className="sr-only">
          DailyTools Hub — Free Online Calculators, Converters, Image &amp; Text Utilities
        </h1>
        {/* Mobile Orbital Ring around Center Search Bar (when not searching) */}
        {!query.trim() && (
          <div className={`${wrap} sm:hidden`}>
            <div className="dt-orbit-wrap relative mx-auto flex h-[380px] w-full max-w-[370px] items-center justify-center overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[288px] w-[288px] rounded-full border border-dashed border-brand-200/70 dark:border-blue-400/25"
              />
              <div className="dt-orbit-ring absolute inset-0">
                {availableTools.slice(0, 12).map((tool, i, arr) => {
                  const Icon = tool.icon;
                  const angle = (i / arr.length) * Math.PI * 2 - Math.PI / 2;
                  const radius = 144;
                  const x = Math.cos(angle) * radius;
                  const y = Math.sin(angle) * radius;
                  const ORBIT_LABELS = {
                    'percentage-calculator': 'Percent',
                    'age-calculator': 'Age',
                    'emi-calculator': 'EMI',
                    'gst-calculator': 'GST',
                    'discount-calculator': 'Discount',
                    'image-compressor': 'Compress',
                    'image-resizer': 'Resize',
                    'qr-code-generator': 'QR Code',
                    'password-generator': 'Password',
                    'currency-converter': 'Currency',
                    'unit-converter': 'Unit',
                    'temperature-converter': 'Temp',
                    'word-counter': 'Words',
                    'case-converter': 'Case',
                    'date-difference': 'Dates',
                  };
                  const shortName =
                    ORBIT_LABELS[tool.slug] ||
                    tool.name.split(' ')[0];
                  return (
                    <div
                      key={tool.slug}
                      style={{
                        left: `calc(50% + ${x.toFixed(1)}px)`,
                        top: `calc(50% + ${y.toFixed(1)}px)`,
                        transform: 'translate(-50%, -50%)',
                      }}
                      className="absolute"
                    >
                      <Link
                        to={tool.to || `/tools/${tool.slug}`}
                        title={tool.name}
                        className="dt-orbit-item flex h-[64px] w-[66px] flex-col items-center justify-center gap-1 rounded-2xl border border-slate-200 bg-white px-1.5 shadow-md transition active:scale-95 dark:border-slate-500/80 dark:bg-slate-800 dark:shadow-[0_8px_20px_rgba(0,0,0,0.45)]"
                      >
                        <span
                          className={`grid h-7 w-7 place-items-center rounded-lg ${TONE_CLASSES[tool.tone] || TONE_CLASSES.blue}`}
                        >
                          <Icon size={16} strokeWidth={2.2} />
                        </span>
                        <span className="max-w-full truncate text-[10px] font-bold leading-[1.15] text-slate-900 dark:text-white">
                          {shortName}
                        </span>
                      </Link>
                    </div>
                  );
                })}
              </div>

              <form
                onSubmit={handleSearchSubmit}
                className="relative z-20 flex w-[198px] items-center gap-1 rounded-full border border-[#d9e4f5] bg-white py-1 pl-3 pr-1 shadow-[0_12px_30px_rgba(17,52,118,0.16)] dark:border-slate-700 dark:bg-slate-900"
              >
                <Search size={15} className="shrink-0 text-slate-500" />
                <input
                  aria-label="Search tools"
                  placeholder="Search tools..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="min-w-0 flex-1 bg-transparent py-1 text-[12.5px] text-slate-900 outline-none placeholder:text-[#8b9bb4] dark:text-white"
                />
                <button
                  type="submit"
                  aria-label="Search tools"
                  className="grid h-8 w-8 shrink-0 touch-manipulation place-items-center rounded-full bg-gradient-to-b from-[#1b64f2] to-[#0f50d8] text-white shadow-[0_4px_12px_rgba(17,85,230,0.3)]"
                >
                  <ArrowRight size={15} />
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Standard Centered Search Bar (Desktop/Tablet always, Mobile when searching) */}
        <div className={`${wrap} ${!query.trim() ? 'hidden sm:flex' : 'flex'} justify-center`}>
          <form
            onSubmit={handleSearchSubmit}
            className="flex w-full max-w-[600px] min-w-0 items-center gap-1.5 rounded-full border border-[#d9e4f5] bg-white py-1.5 pl-4 pr-1.5 shadow-[0_10px_28px_rgba(17,52,118,0.08)] sm:gap-2 dark:border-slate-700 dark:bg-slate-900"
          >
            <Search size={18} className="shrink-0 text-slate-500" />
            <input
              id="hero-tool-search"
              ref={searchRef}
              aria-label="Search tools"
              placeholder="Search tools (EMI, GST, QR, Currency, Case)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="min-w-0 flex-1 bg-transparent py-1.5 text-[13.5px] text-slate-900 outline-none placeholder:text-[#8b9bb4] sm:py-2 sm:text-[14.5px] dark:text-white"
            />
            <button
              type="submit"
              aria-label="Search tools"
              className="grid h-9 w-9 shrink-0 touch-manipulation place-items-center rounded-full bg-gradient-to-b from-[#1b64f2] to-[#0f50d8] text-white shadow-[0_6px_14px_rgba(17,85,230,0.28)] sm:hidden"
            >
              <ArrowRight size={17} />
            </button>
            <button
              type="submit"
              className="hidden shrink-0 touch-manipulation whitespace-nowrap rounded-full bg-gradient-to-b from-[#1b64f2] to-[#0f50d8] px-6 py-2 text-[13.5px] font-bold text-white shadow-[0_6px_16px_rgba(17,85,230,0.24)] transition hover:-translate-y-0.5 sm:inline-flex"
            >
              Search
            </button>
          </form>
        </div>

        <div className={`${wrap} ${!query.trim() ? 'hidden sm:block' : 'block'} pt-6 sm:pt-8`}>
          <div className="mb-3.5 flex items-center justify-between gap-2 sm:mb-5 sm:items-end">
            <div className="flex items-center gap-2 sm:gap-3">
              <span aria-hidden="true">
                <Flame size={21} fill="#f97316" color="#ea580c" />
              </span>
              <div>
                <h2 className="text-[18px] font-extrabold tracking-tight text-slate-900 sm:text-[22px] dark:text-white">
                  {query.trim() ? `Results for “${query.trim()}”` : 'Popular Tools'}
                </h2>
                <p className="mt-0.5 hidden text-[13.5px] text-slate-500 sm:block dark:text-slate-400">
                  {query.trim()
                    ? `Showing ${filtered.length} matching ${filtered.length === 1 ? 'tool' : 'tools'}.`
                    : 'The most used tools by our visitors.'}
                </p>
              </div>
            </div>
            <a
              className="inline-flex items-center gap-1 whitespace-nowrap text-[13px] font-bold text-brand-600 hover:underline sm:gap-1.5 sm:text-[13.5px] dark:text-blue-400"
              href="#directory"
            >
              <span className="sm:hidden">View All</span>
              <span className="hidden sm:inline">View All Tools</span>
              <ArrowRight size={14} />
            </a>
          </div>

          {query.trim() ? (
            <div
              key="search-grid"
              className="dt-enter grid grid-cols-3 gap-2 sm:grid-cols-2 sm:gap-3.5 md:grid-cols-3 lg:gap-4"
            >
              {filtered.slice(0, 15).map((tool) => (
                <ToolCard key={tool.slug} tool={tool} compactMobile />
              ))}
            </div>
          ) : (
            <div
              key="popular-marquee"
              className="dt-enter dt-marquee-wrap relative space-y-3 overflow-hidden py-1 sm:space-y-4"
            >
              {[
                filtered.filter((_, i) => i % 2 === 0),
                filtered.filter((_, i) => i % 2 === 1),
              ].map((row, rowIdx) =>
                row.length > 0 ? (
                  <div
                    key={rowIdx}
                    className={`${
                      rowIdx === 1 ? 'dt-marquee-track-reverse' : 'dt-marquee-track'
                    } gap-3 sm:gap-4`}
                  >
                    {[...row, ...row].map((tool, idx) => (
                      <div
                        key={`${tool.slug}-${rowIdx}-${idx}`}
                        className="w-[235px] shrink-0 sm:w-[290px] lg:w-[320px]"
                      >
                        <ToolCard tool={tool} />
                      </div>
                    ))}
                  </div>
                ) : null,
              )}
            </div>
          )}

          {filtered.length === 0 && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-slate-300 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
              <p className="text-[14px] text-slate-500 dark:text-slate-400">
                No tools match “{query}” yet.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="rounded-full border border-slate-300 bg-white px-4 py-1.5 text-[12.5px] font-semibold text-brand-600 hover:border-blue-400 dark:border-slate-600 dark:bg-slate-800 dark:text-blue-300"
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      </section>

      <div className="flex flex-col">
        {/* AD BANNER */}
        <Reveal className={`${wrap} order-1 mt-5 sm:mt-8`}>
          <AdSlot placement="banner" />
        </Reveal>

        {/* BROWSE BY CATEGORY */}
        <Reveal
          as="section"
          className={`${wrap} order-3 scroll-mt-[72px] pb-2 pt-7 sm:pb-3 md:order-2 md:scroll-mt-[84px] md:pt-12`}
          id="categories"
          delay={40}
        >
        <div className="mb-3.5 flex items-center gap-2 sm:mb-5 sm:gap-3">
          <span className="text-brand-600 dark:text-blue-400" aria-hidden="true">
            <LayoutGrid size={21} />
          </span>
          <div>
            <h2 className="text-[18px] font-extrabold tracking-tight text-slate-900 sm:text-[22px] dark:text-white">
              Browse by Category
            </h2>
            <p className="mt-0.5 hidden text-[13.5px] text-slate-500 sm:block dark:text-slate-400">
              Explore tools grouped by purpose and find what you need quickly.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-3 md:grid-cols-6 md:gap-2.5 lg:gap-3.5">
          {categories.map((category) => {
            const meta = categoryMeta[category.name] || { icon: QrCode, tone: 'blue' };
            const Icon = meta.icon;
            const count = availableTools.filter((t) => t.category === category.name).length;
            return (
              <a
                href={`#category-${category.slug}`}
                key={category.slug}
                className="flex min-w-0 flex-col items-center gap-1 rounded-[14px] border border-slate-200 bg-white px-1.5 py-3 text-center shadow-soft transition duration-200 ease-out hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card active:scale-[0.98] sm:gap-1.5 sm:px-2.5 sm:py-4 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/50"
              >
                <span
                  className={`grid h-10 w-10 place-items-center rounded-xl sm:mb-1 sm:h-12 sm:w-12 ${TONE_CLASSES[meta.tone] || TONE_CLASSES.blue}`}
                >
                  <Icon size={20} className="sm:h-6 sm:w-6" />
                </span>
                <b className="max-w-full break-words text-[10.5px] font-bold leading-tight text-slate-900 sm:text-[13.5px] dark:text-white">
                  {category.name}
                </b>
                <small className="hidden text-[12px] text-slate-500 sm:block dark:text-slate-400">
                  {count} {count === 1 ? 'tool' : 'tools'}
                </small>
              </a>
            );
          })}
        </div>
      </Reveal>

      {/* HELPFUL GUIDES */}
      <Reveal className="order-4 md:order-3" delay={60}>
        <ArticleHighlights />
      </Reveal>

      {/* FULL-WIDTH BLUE CTA */}
      <Reveal as="section" className={`${wrap} order-5 mt-10 md:order-4`} id="about" delay={40}>
        <div className="flex flex-col items-start justify-between gap-5 rounded-2xl bg-gradient-to-r from-[#0d47d1] via-[#1c6af5] to-[#1d64eb] p-6 text-white shadow-cta md:flex-row md:items-center md:px-8 md:py-7">
          <div className="flex items-center gap-4">
            <span className="shrink-0 text-blue-100" aria-hidden="true">
              <Target size={34} strokeWidth={1.9} />
            </span>
            <div>
              <h2 className="text-[20px] font-extrabold tracking-tight sm:text-[21px]">
                Find the right tool, instantly.
              </h2>
              <p className="mt-1 text-[14px] text-white/90">
                Explore our complete collection of free online tools for your everyday needs.
              </p>
            </div>
          </div>
          <a
            href="#directory"
            className="inline-flex w-full touch-manipulation items-center justify-center gap-2 whitespace-nowrap rounded-[10px] bg-white px-5 py-3 text-[14px] font-bold text-[#0f47c2] shadow-[0_6px_16px_rgba(0,0,0,0.12)] transition hover:-translate-y-0.5 md:w-auto"
          >
            Explore All Tools <ArrowRight size={16} />
          </a>
        </div>
      </Reveal>

      {/* FULL DIRECTORY */}
      <Reveal
        as="section"
        className={`${wrap} order-2 scroll-mt-[72px] pb-14 pt-8 md:order-5 md:scroll-mt-[84px] md:pt-12`}
        id="directory"
      >
        <div className="mb-5 flex items-center gap-3">
          <span className="text-brand-600 dark:text-blue-400" aria-hidden="true">
            <Wrench size={21} />
          </span>
          <div>
            <h2 className="text-[20px] font-extrabold tracking-tight text-slate-900 sm:text-[22px] dark:text-white">
              All Tools Directory
            </h2>
            <p className="mt-0.5 text-[13.5px] text-slate-500 dark:text-slate-400">
              Practical answers for all those little everyday needs.
            </p>
          </div>
        </div>
        {categories.map((category, catIdx) => {
          const items = availableTools.filter((t) => t.category === category.name);
          if (!items.length) return null;
          return (
            <Reveal
              className="mt-6"
              id={`category-${category.slug}`}
              key={category.slug}
              delay={Math.min(catIdx * 40, 160)}
            >
              <h3 className="mb-3 text-[16px] font-extrabold text-slate-900 dark:text-white">
                {category.name}
              </h3>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-2 sm:gap-3.5 md:grid-cols-3 lg:gap-4">
                {items.map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} compactMobile />
                ))}
              </div>
            </Reveal>
          );
        })}
      </Reveal>

      {/* FOOTER LEADERBOARD AD */}
      <Reveal className={`${wrap} order-6 mb-10`}>
        <AdSlot placement="footer" />
      </Reveal>
      </div>
    </div>
  );
}

function ToolCard({ tool, compactMobile = false }) {
  const Icon = tool.icon;
  const targetUrl = tool.to || `/tools/${tool.slug}`;
  if (compactMobile) {
    return (
      <Link
        to={targetUrl}
        title={tool.name}
        className="group relative flex h-full min-w-0 flex-col items-center justify-start gap-1.5 rounded-[14px] border border-slate-200 bg-white px-1.5 py-3 text-center shadow-soft transition duration-200 ease-out hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card active:scale-[0.98] sm:h-[120px] sm:flex-row sm:items-start sm:gap-3 sm:p-4 sm:text-left lg:h-[126px] lg:gap-3.5 lg:p-5 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/50"
      >
        <span
          className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl sm:h-11 sm:w-11 md:h-10 md:w-10 lg:h-[50px] lg:w-[50px] ${TONE_CLASSES[tool.tone] || TONE_CLASSES.blue}`}
        >
          <Icon size={20} strokeWidth={2} className="sm:h-[21px] sm:w-[21px] lg:h-[23px] lg:w-[23px]" />
        </span>
        <span className="flex min-w-0 flex-col gap-1 sm:pr-4">
          <b className="break-words text-[10.5px] font-bold leading-tight text-slate-900 sm:text-[14px] lg:text-[15.5px] dark:text-white">
            {tool.name}
          </b>
          <small className="hidden text-[12px] leading-snug text-slate-500 sm:line-clamp-2 lg:text-[13px] dark:text-slate-400">
            {tool.description}
          </small>
        </span>
        <ArrowRight
          size={16}
          className="absolute bottom-3 right-3 hidden text-slate-700 transition group-hover:translate-x-0.5 group-hover:text-brand-600 sm:block lg:bottom-3.5 lg:right-4 lg:h-[17px] lg:w-[17px] dark:text-slate-400 dark:group-hover:text-blue-400"
        />
      </Link>
    );
  }
  return (
    <Link
      to={targetUrl}
      title={tool.name}
      className="group relative flex h-[116px] items-start gap-3.5 rounded-[14px] border border-slate-200 bg-white p-4 shadow-soft transition duration-200 ease-out hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card active:scale-[0.99] sm:h-[124px] sm:p-5 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/50"
    >
      <span
        className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl sm:h-[50px] sm:w-[50px] ${TONE_CLASSES[tool.tone] || TONE_CLASSES.blue}`}
      >
        <Icon size={23} strokeWidth={2} />
      </span>
      <span className="flex min-w-0 flex-col gap-1 pr-4">
        <b className="truncate text-[15.5px] font-bold text-slate-900 dark:text-white">
          {tool.name}
        </b>
        <small className="line-clamp-2 text-[13px] leading-snug text-slate-500 dark:text-slate-400">
          {tool.description}
        </small>
      </span>
      <ArrowRight
        size={17}
        className="absolute bottom-3.5 right-4 text-slate-700 transition group-hover:translate-x-0.5 group-hover:text-brand-600 dark:text-slate-400 dark:group-hover:text-blue-400"
      />
    </Link>
  );
}
