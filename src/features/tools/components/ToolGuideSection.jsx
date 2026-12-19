import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import AdSlot from '../../../components/ads/AdSlot.jsx';
import Reveal from '../../../components/motion/Reveal.jsx';

export default function ToolGuideSection({
  tool,
  seoContent,
  toolList,
  faq,
  setFaq,
}) {
  return (
    <>
      {/* High-viewability AdSense slot placed AFTER the interactive tool */}
      <Reveal className="mt-6">
        <AdSlot placement="result" />
      </Reveal>

      {/* Guide content + Sticky sidebar ad & internal cross-links */}
      <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-[1fr_290px]">
        <Reveal
          as="article"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900"
        >
          <h2 className="text-[19px] font-extrabold text-slate-900 dark:text-white">
            {seoContent.aboutHeading}
          </h2>
          {seoContent.aboutParagraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className="mt-2 text-[14px] leading-relaxed text-slate-600 dark:text-slate-300"
            >
              {paragraph}
            </p>
          ))}

          <h3 className="mt-5 text-[15.5px] font-bold text-slate-900 dark:text-white">
            How to use this tool
          </h3>
          <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-300">
            {seoContent.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>

          <h3 className="mt-5 text-[15.5px] font-bold text-slate-900 dark:text-white">
            Frequently asked questions
          </h3>
          <div className="mt-2 divide-y divide-slate-100 dark:divide-slate-800">
            {seoContent.faqs.map(([q, a], i) => (
              <div key={q} className="py-2.5">
                <button
                  type="button"
                  aria-expanded={faq === i}
                  onClick={() => setFaq(faq === i ? null : i)}
                  className="flex w-full items-center justify-between gap-2 text-left text-[13.5px] font-bold text-slate-800 dark:text-slate-100"
                >
                  <span>{q}</span>
                  <ChevronDown
                    size={16}
                    className={`shrink-0 transition ${faq === i ? 'rotate-180 text-brand-600' : 'text-slate-400'}`}
                  />
                </button>
                {faq === i && (
                  <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600 dark:text-slate-400">
                    {a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal as="aside" delay={80} className="flex flex-col gap-4">
          <div className="md:sticky md:top-[84px]">
            <AdSlot placement="sidebar" />
          </div>

          {seoContent.relatedModes.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900">
              <h3 className="mb-2.5 text-[14.5px] font-extrabold text-slate-900 dark:text-white">
                More {tool.name.toLowerCase()} modes
              </h3>
              <div className="flex flex-col divide-y divide-slate-100 dark:divide-slate-800">
                {seoContent.relatedModes.map((m) => (
                  <Link
                    key={m.slug}
                    to={m.to}
                    title={m.label}
                    className="flex items-center justify-between py-2.5 text-[13px] font-semibold text-slate-700 transition hover:text-brand-600 dark:text-slate-200 dark:hover:text-blue-400"
                  >
                    <span>{m.label}</span>
                    <ArrowRight size={14} />
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-2.5 text-[14.5px] font-extrabold text-slate-900 dark:text-white">
              Popular tools to try next
            </h3>
            <div className="flex flex-col divide-y divide-slate-100 dark:divide-slate-800">
              {toolList
                .filter((t) => t.slug !== tool.slug)
                .sort((a, b) =>
                  a.category === tool.category ? -1 : b.category === tool.category ? 1 : 0,
                )
                .slice(0, 5)
                .map((t) => (
                  <Link
                    key={t.slug}
                    to={`/tools/${t.slug}`}
                    title={t.name}
                    className="flex items-center justify-between py-2.5 text-[13px] font-semibold text-slate-700 transition hover:text-brand-600 dark:text-slate-200 dark:hover:text-blue-400"
                  >
                    <span>{t.name}</span>
                    <ArrowRight size={14} />
                  </Link>
                ))}
            </div>
          </div>
        </Reveal>
      </div>
    </>
  );
}
