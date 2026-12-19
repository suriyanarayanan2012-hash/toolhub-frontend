import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Home, RotateCcw } from 'lucide-react';
import Seo from '../../components/seo/Seo.jsx';
import { toolList } from './toolRegistry.js';
import { apiRequest } from '../../services/api/client.js';
import {
  setHistoricalCurrencyRates,
  setLiveCurrencyRates,
} from './converters/currency-converter/index.js';
import ToolField from './components/ToolField.jsx';
import ToolResultCard from './components/ToolResultCard.jsx';
import ToolGuideSection from './components/ToolGuideSection.jsx';
import { getModeSeoContent } from './seo/modeSeoContent.js';

const TONE_CLASSES = {
  blue: 'bg-blue-50 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400',
  sky: 'bg-sky-50 text-sky-600 dark:bg-sky-500/20 dark:text-sky-400',
  purple: 'bg-purple-50 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400',
  green: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400',
  orange: 'bg-orange-50 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400',
  pink: 'bg-pink-50 text-pink-600 dark:bg-pink-500/20 dark:text-pink-400',
};

export default function ToolPage({
  tool,
  defaultMode,
  defaultFormat,
  defaultValues,
  modeSlug,
  modeSeoTitle,
  modeSeoDescription,
}) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const modeField = tool.fields.find((f) => f.type === 'pills');
  const urlMode = searchParams.get('mode');
  const validUrlMode =
    modeField && urlMode && modeField.options.some((o) => o.value === urlMode) ? urlMode : null;
  const resolvedMode = defaultMode || validUrlMode || modeField?.default;

  const initial = Object.fromEntries(
    tool.fields.filter((f) => f.default !== undefined).map((f) => [f.name, f.default]),
  );
  if (modeField && resolvedMode) {
    initial[modeField.name] = resolvedMode;
    if (resolvedMode !== modeField.default && typeof tool.onModeChange === 'function') {
      Object.assign(initial, tool.onModeChange(resolvedMode, initial));
    }
  }
  if (defaultFormat) {
    initial.format = defaultFormat;
  }
  if (defaultValues) {
    Object.assign(initial, defaultValues);
  }

  const hasSteps = Array.isArray(tool.stepsFlow) && tool.stepsFlow.length > 0;
  const [step, setStep] = useState(1);
  const [values, setValues] = useState(initial);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [faq, setFaq] = useState(null);
  const [formVersion, setFormVersion] = useState(0);
  const [highPrecision, setHighPrecision] = useState(false);
  const formRef = useRef(null);
  const resultRef = useRef(null);
  const activePillRef = useRef(null);
  const pillsRef = useRef(null);

  useEffect(() => {
    if (!modeField) return;
    const nextMode = defaultMode || validUrlMode || modeField.default;
    setValues((old) => {
      const modeChanged = old[modeField.name] !== nextMode;
      const next = { ...old, [modeField.name]: nextMode };
      if (modeChanged && typeof tool.onModeChange === 'function') {
        Object.assign(next, tool.onModeChange(nextMode, next));
      }
      if (defaultValues) Object.assign(next, defaultValues);
      if (defaultFormat) next.format = defaultFormat;
      const valuesUnchanged =
        !defaultValues ||
        Object.entries(defaultValues).every(([k, v]) => old[k] === v);
      return !modeChanged &&
        (!defaultFormat || old.format === defaultFormat) &&
        valuesUnchanged
        ? old
        : next;
    });
  }, [defaultMode, defaultFormat, defaultValues, validUrlMode, modeField?.name, modeField?.default]);

  useEffect(() => {
    const el = pillsRef.current;
    if (!el) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    if (el.scrollWidth <= el.clientWidth + 8) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    let t2;
    const t1 = setTimeout(() => {
      el.scrollTo({ left: maxScroll, behavior: 'smooth' });
      t2 = setTimeout(() => {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      }, 700);
    }, 350);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [tool.slug]);

  useEffect(() => {
    const t = setTimeout(() => {
      activePillRef.current?.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }, 80);
    return () => clearTimeout(t);
  }, [values[modeField?.name]]);

  useEffect(() => {
    if (tool.key !== 'currency') return;
    let cancelled = false;
    apiRequest('/rates')
      .then((data) => {
        if (cancelled || !data) return;
        setLiveCurrencyRates(data);
        setValues((prev) => ({ ...prev }));
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [tool.key]);

  useEffect(() => {
    if (tool.key !== 'currency' || values.mode !== 'historical') return;
    const dateStr = values.date;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr || '')) return;
    let cancelled = false;
    apiRequest(`/rates/historical?date=${encodeURIComponent(dateStr)}`)
      .then((data) => {
        if (cancelled || !data) return;
        setHistoricalCurrencyRates(dateStr, data);
        setValues((prev) => ({ ...prev }));
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [tool.key, values.mode, values.date]);

  useEffect(() => {
    if (!tool.livePreview) return;
    let cancelled = false;
    const t = setTimeout(async () => {
      try {
        const output = await tool.run(values);
        if (!cancelled) {
          setResult(output);
          setError('');
        }
      } catch {
        // Keep preview quiet until required details are filled
      }
    }, 220);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [tool, values]);

  useEffect(() => {
    const url = result?.download;
    const extra = Array.isArray(result?._downloads) ? result._downloads.map((d) => d.url) : [];
    return () => {
      if (typeof url === 'string' && url.startsWith('blob:')) URL.revokeObjectURL(url);
      for (const u of extra) {
        if (typeof u === 'string' && u.startsWith('blob:')) URL.revokeObjectURL(u);
      }
    };
  }, [result]);

  const update = (key, val, clearOutput = false) => {
    setValues((old) => ({
      ...old,
      [key]: val,
      ...(modeField && key === modeField.name && typeof tool.onModeChange === 'function'
        ? tool.onModeChange(val, old)
        : {}),
    }));
    if (modeField && key === modeField.name) {
      const opt = modeField.options.find((o) => o.value === val);
      const targetSlug = opt?.slug || tool.slug;
      navigate(`/tools/${targetSlug}`, { replace: true });
    }
    if (clearOutput) {
      setResult('');
      setError('');
      setNotice('');
      setHighPrecision(false);
    }
  };

  async function submit(e) {
    e.preventDefault();
    setError('');
    setNotice('');
    setResult('');
    setHighPrecision(false);
    setBusy(true);
    try {
      const output = await tool.run(values);
      setResult(output);
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 60);
    } catch (err) {
      setError(err.message || 'Please check your inputs and try again.');
    } finally {
      setBusy(false);
    }
  }

  function reset() {
    setValues(initial);
    setFormVersion((v) => v + 1);
    if (hasSteps) setStep(1);
    setResult('');
    setError('');
    setNotice('');
    setHighPrecision(false);
  }

  function nextStep() {
    if (formRef.current && !formRef.current.reportValidity()) return;
    setError('');
    setStep((s) => Math.min(tool.stepsFlow.length, s + 1));
  }

  const displayedResult =
    highPrecision && result && typeof result === 'object' && result._precise
      ? result._precise
      : result;

  async function copy() {
    setError('');
    setNotice('');
    try {
      const text =
        typeof displayedResult === 'string'
          ? displayedResult
          : Object.entries(displayedResult)
              .filter(([k]) => k !== 'download' && k !== 'filename' && !k.startsWith('_'))
              .map(([k, v]) => `${k}: ${v}`)
              .join('\n');
      await navigator.clipboard.writeText(text);
      setNotice('Copied to clipboard.');
    } catch {
      setError('Could not access the clipboard in this browser.');
    }
  }

  const modeValue = modeField ? (values[modeField.name] ?? modeField.default) : undefined;
  const activeOption = modeField?.options.find((o) => o.value === modeValue);
  const currentSlug = modeSlug || activeOption?.slug || tool.slug;
  const seoContent = getModeSeoContent({
    tool,
    modeValue,
    currentSlug,
    modeSeoTitle,
    modeSeoDescription,
  });

  return (
    <>
      <Seo
        title={seoContent.seoTitle}
        description={seoContent.seoDescription}
        keywords={seoContent.keywords}
        path={`/tools/${seoContent.resolvedSlug}`}
        structuredData={seoContent.buildStructuredData(location.origin)}
      />

      <div className="dt-enter mx-auto w-full max-w-[1160px] px-3 pb-10 pt-3 sm:px-4 md:pt-5 xl:max-w-[1220px]">
        {/* Breadcrumbs (desktop only) */}
        <nav
          aria-label="Breadcrumb"
          className="mb-3 hidden items-center gap-1.5 text-[12.5px] text-slate-500 md:flex dark:text-slate-400"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-1 font-medium text-brand-600 hover:underline dark:text-blue-400"
          >
            <Home size={13} /> Home
          </Link>
          <span>/</span>
          <a
            href={`/#category-${tool.category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
            className="truncate font-medium text-brand-600 hover:underline dark:text-blue-400"
          >
            {tool.category}
          </a>
          {seoContent.isSubMode && (
            <>
              <span>/</span>
              <Link
                to={`/tools/${tool.slug}`}
                className="truncate font-medium text-brand-600 hover:underline dark:text-blue-400"
              >
                {tool.name}
              </Link>
            </>
          )}
          <span>/</span>
          <b className="truncate font-semibold text-slate-800 dark:text-slate-200">
            {seoContent.heading}
          </b>
        </nav>

        {/* Tool Header — moved into mobile navbar on small screens, visible on md+ */}
        <div className="sr-only md:not-sr-only md:mb-4 md:flex md:items-center md:gap-4">
          <span
            className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl sm:h-12 sm:w-12 ${TONE_CLASSES[tool.tone] || TONE_CLASSES.blue}`}
          >
            <tool.icon size={22} />
          </span>
          <div className="min-w-0">
            <span className="hidden text-[10.5px] font-extrabold uppercase tracking-[0.9px] text-brand-600 sm:block dark:text-blue-400">
              {tool.category}
            </span>
            <h1 className="text-[21px] font-extrabold leading-tight tracking-tight text-slate-900 sm:text-[28px] dark:text-white">
              {seoContent.heading}
            </h1>
            <p className="mt-1 text-[13.5px] text-slate-600 dark:text-slate-300">
              {seoContent.shortIntro}
            </p>
          </div>
        </div>

        {/* Workspace immediately visible above the fold */}
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-[1.15fr_0.85fr] md:gap-5">
          <section className="md:rounded-2xl md:border md:border-slate-200 md:bg-white md:p-5 md:shadow-soft dark:md:border-slate-800 dark:md:bg-slate-900">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 className="text-[15.5px] font-extrabold text-slate-900 sm:text-[17px] dark:text-white">
                {hasSteps
                  ? `Step ${step} of ${tool.stepsFlow.length}: ${tool.stepsFlow[step - 1]}`
                  : 'Enter your details'}
              </h2>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                Instant results
              </span>
            </div>

            {hasSteps && (
              <div className="mb-3 flex gap-1.5">
                {tool.stepsFlow.map((labelText, idx) => {
                  const sNum = idx + 1;
                  const current = step === sNum;
                  const done = step > sNum;
                  return (
                    <button
                      key={labelText}
                      type="button"
                      onClick={() => setStep(sNum)}
                      className={`h-1.5 flex-1 rounded-full transition ${
                        current
                          ? 'bg-brand-600 dark:bg-blue-500'
                          : done
                            ? 'bg-brand-200 dark:bg-blue-900'
                            : 'bg-slate-200 dark:bg-slate-700'
                      }`}
                      aria-label={`Step ${sNum}: ${labelText}`}
                    />
                  );
                })}
              </div>
            )}

            <form
              ref={formRef}
              key={formVersion}
              onSubmit={submit}
              className="space-y-3 sm:space-y-3.5"
            >
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3.5">
                {tool.fields.map((field) => {
                  const fieldSteps = Array.isArray(field.step) ? field.step : [field.step || 1];
                  if (hasSteps && !fieldSteps.includes(step)) return null;
                  if (typeof field.visible === 'function' && !field.visible(values)) return null;
                  return (
                    <ToolField
                      key={field.name}
                      field={field}
                      tool={tool}
                      values={values}
                      update={update}
                      setNotice={setNotice}
                      pillsRef={pillsRef}
                      activePillRef={activePillRef}
                    />
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {tool.swapDates &&
                  ['difference', 'days', 'business', 'weekends', 'age'].includes(
                    values.mode || 'difference',
                  ) && (
                    <button
                      type="button"
                      onClick={() =>
                        setValues((old) => ({
                          ...old,
                          start: old.end || '',
                          end: old.start || '',
                        }))
                      }
                      className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-[12.5px] font-semibold text-slate-700 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-600 sm:h-11 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      Swap dates
                    </button>
                  )}
                {hasSteps && step > 1 && (
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.max(1, s - 1))}
                    className="inline-flex h-11 touch-manipulation items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-[13.5px] font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <ArrowLeft size={15} /> Back
                  </button>
                )}
                {hasSteps && step < tool.stepsFlow.length ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="inline-flex h-11 flex-1 touch-manipulation items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#1b64f2] to-[#0f50d8] px-5 text-[14px] font-bold text-white shadow-[0_6px_16px_rgba(17,85,230,0.24)] transition duration-150 hover:-translate-y-0.5 active:scale-[0.98] sm:flex-none"
                  >
                    Next <ArrowRight size={16} />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex h-11 flex-1 touch-manipulation items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#1b64f2] to-[#0f50d8] px-5 text-[14px] font-bold text-white shadow-[0_6px_16px_rgba(17,85,230,0.24)] transition duration-150 hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-65 sm:flex-none"
                  >
                    {busy ? 'Working…' : tool.action || 'Calculate'} <ArrowRight size={16} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex h-11 touch-manipulation items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-[13.5px] font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <RotateCcw size={15} /> Reset
                </button>
              </div>
            </form>
          </section>

          <ToolResultCard
            tool={tool}
            values={values}
            result={result}
            displayedResult={displayedResult}
            highPrecision={highPrecision}
            setHighPrecision={setHighPrecision}
            onCopy={copy}
            resultRef={resultRef}
          />
        </div>

        {(error || notice) && (
          <p
            role={error ? 'alert' : 'status'}
            className={`mt-3 rounded-xl px-4 py-2.5 text-[13px] font-semibold ${
              error
                ? 'border border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300'
                : 'border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300'
            }`}
          >
            {error || notice}
          </p>
        )}

        <ToolGuideSection
          tool={tool}
          seoContent={seoContent}
          toolList={toolList}
          faq={faq}
          setFaq={setFaq}
        />
      </div>
    </>
  );
}
