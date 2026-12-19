import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Copy,
  RotateCcw,
  Download,
  ChevronDown,
  Home,
  Sparkles,
  Calendar,
} from 'lucide-react';
import Seo from '../../components/seo/Seo.jsx';
import AdSlot from '../../components/ads/AdSlot.jsx';
import Reveal from '../../components/motion/Reveal.jsx';
import { toolList } from './toolRegistry.js';
import { apiRequest } from '../../services/api/client.js';
import {
  setHistoricalCurrencyRates,
  setLiveCurrencyRates,
} from './converters/currency-converter/index.js';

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

export default function ToolPage({
  tool,
  defaultMode,
  defaultFormat,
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
      const next = { ...old, [modeField.name]: nextMode };
      if (defaultFormat) next.format = defaultFormat;
      return old[modeField.name] === nextMode && (!defaultFormat || old.format === defaultFormat)
        ? old
        : next;
    });
  }, [defaultMode, defaultFormat, validUrlMode, modeField?.name, modeField?.default]);

  useEffect(() => {
    const el = pillsRef.current;
    if (!el || defaultMode || validUrlMode) return;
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

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: tool.name,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    description: tool.seo,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    url: `${location.origin}/tools/${tool.slug}`,
  };

  const activeOption = modeField?.options.find(
    (o) => o.value === (values[modeField.name] ?? modeField.default),
  );
  const currentSlug = modeSlug || activeOption?.slug || tool.slug;
  const isSubModeRoute = currentSlug !== tool.slug;
  const seoTitle =
    modeSeoTitle ||
    (isSubModeRoute && activeOption?.label
      ? `${activeOption.label} — ${tool.name} | DailyTools Hub`
      : `${tool.name} | DailyTools Hub`);
  const seoDescription = modeSeoDescription || tool.seo;

  return (
    <>
      <Seo
        title={seoTitle}
        description={seoDescription}
        path={`/tools/${currentSlug}`}
        structuredData={jsonLd}
      />

      <div className="dt-enter mx-auto w-full max-w-[1160px] px-3 pb-10 pt-3 sm:px-4 md:pt-5 xl:max-w-[1220px]">
        {/* Breadcrumbs (desktop only) */}
        <nav
          aria-label="Breadcrumb"
          className="mb-3 hidden items-center gap-1.5 text-[12.5px] text-slate-500 md:flex dark:text-slate-400"
        >
          <Link to="/" className="inline-flex items-center gap-1 font-medium text-brand-600 hover:underline dark:text-blue-400">
            <Home size={13} /> Home
          </Link>
          <span>/</span>
          <span className="truncate">{tool.category}</span>
          <span>/</span>
          <b className="truncate font-semibold text-slate-800 dark:text-slate-200">{tool.name}</b>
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
              {tool.name}
            </h1>
          </div>
        </div>

        {/* Workspace immediately visible above the fold — zero scrolling needed */}
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-[1.15fr_0.85fr] md:gap-5">
          <section className="md:rounded-2xl md:border md:border-slate-200 md:bg-white md:p-5 md:shadow-soft dark:md:border-slate-800 dark:md:bg-slate-900">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 className="text-[15.5px] font-extrabold text-slate-900 sm:text-[17px] dark:text-white">
                Enter your details
              </h2>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                Instant results
              </span>
            </div>

            {hasSteps && (
              <div
                className={`mb-3 grid gap-1 rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-slate-700 dark:bg-slate-800 ${
                  tool.stepsFlow.length === 5
                    ? 'grid-cols-5'
                    : tool.stepsFlow.length === 4
                      ? 'grid-cols-4'
                      : 'grid-cols-3'
                }`}
              >
                {tool.stepsFlow.map((title, idx) => {
                  const num = idx + 1;
                  const active = step === num;
                  return (
                    <button
                      key={title}
                      type="button"
                      onClick={() => {
                        if (num <= step || !formRef.current || formRef.current.reportValidity()) {
                          setStep(num);
                        }
                      }}
                      className={`h-8 truncate rounded-lg px-1 text-[10.5px] font-bold transition sm:px-2 sm:text-[12px] ${
                        active
                          ? 'bg-white text-brand-600 shadow-sm dark:bg-slate-900 dark:text-blue-400'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                      }`}
                    >
                      {title}
                    </button>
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
                  const label =
                    typeof field.label === 'function' ? field.label(values) : field.label;
                  const placeholder =
                    typeof field.placeholder === 'function'
                      ? field.placeholder(values)
                      : field.placeholder;
                  const hint =
                    typeof field.hint === 'function' ? field.hint(values) : field.hint;
                  const isRequired =
                    typeof field.required === 'function'
                      ? field.required(values)
                      : field.required !== false;
                  const wide =
                    typeof field.wide === 'function' ? field.wide(values) : field.wide;
                  const full =
                    wide ||
                    field.type === 'textarea' ||
                    field.type === 'file' ||
                    field.type === 'pills' ||
                    field.type === 'chips' ||
                    field.type === 'segmented' ||
                    field.type === 'checkbox-group';

                  if (field.type === 'pills') {
                    const activeVal = values[field.name] ?? field.default ?? '';
                    return (
                      <div key={field.name} className="flex min-w-0 flex-col gap-1.5 sm:col-span-2">
                        <span className="text-[12px] font-semibold text-slate-700 sm:text-[13px] dark:text-slate-300">
                          {label}
                        </span>
                        <div
                          ref={pillsRef}
                          className="dt-no-scrollbar flex gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
                        >
                          {field.options.map((o) => {
                            const active = activeVal === o.value;
                            return (
                              <button
                                key={o.value}
                                ref={active ? activePillRef : null}
                                type="button"
                                onClick={() => update(field.name, o.value, true)}
                                className={`shrink-0 touch-manipulation rounded-full border px-3 py-1.5 text-[12px] font-semibold transition duration-150 active:scale-95 ${
                                  active
                                    ? 'border-brand-600 bg-brand-600 text-white shadow-sm dark:border-blue-500 dark:bg-blue-600'
                                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-brand-200 hover:bg-brand-50 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-500'
                                }`}
                              >
                                {o.label}
                              </button>
                            );
                          })}
                        </div>
                        {hint && (
                          <small className="text-[11.5px] font-medium text-brand-600 dark:text-blue-400">
                            {hint}
                          </small>
                        )}
                      </div>
                    );
                  }

                  if (field.type === 'checkbox-group') {
                    return (
                      <div key={field.name} className="flex min-w-0 flex-col gap-1.5 sm:col-span-2">
                        <span className="text-[12px] font-semibold text-slate-700 sm:text-[13px] dark:text-slate-300">
                          {label}
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {field.options.map((o) => {
                            const checked = Boolean(values[o.name]);
                            return (
                              <label
                                key={o.name}
                                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[12px] font-medium transition ${
                                  checked
                                    ? 'border-brand-600 bg-brand-50 text-brand-700 dark:border-blue-500 dark:bg-blue-500/15 dark:text-blue-300'
                                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={(e) => update(o.name, e.target.checked)}
                                  className="h-3.5 w-3.5 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                                />
                                <span>{o.label}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    );
                  }

                  if (field.type === 'chips') {
                    const activeVal = values[field.name] ?? field.default ?? '';
                    return (
                      <div key={field.name} className="flex min-w-0 flex-col gap-1.5 sm:col-span-2">
                        <span className="text-[12px] font-semibold text-slate-700 sm:text-[13px] dark:text-slate-300">
                          {label}
                        </span>
                        <div className="grid grid-cols-6 gap-1.5">
                          {field.options.map((o) => {
                            const active = activeVal === o.value;
                            return (
                              <button
                                key={o.value}
                                type="button"
                                onClick={() => update(field.name, o.value)}
                                className={`h-9 touch-manipulation rounded-xl border text-[12.5px] font-bold transition duration-150 active:scale-95 ${
                                  active
                                    ? 'border-brand-600 bg-brand-600 text-white shadow-sm dark:border-blue-500 dark:bg-blue-600'
                                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-brand-200 hover:bg-brand-50 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-500'
                                }`}
                              >
                                {o.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  }

                  if (field.type === 'segmented') {
                    const opts =
                      typeof field.options === 'function' ? field.options(values) : field.options;
                    const rawVal = values[field.name] ?? field.default ?? '';
                    const activeVal = opts.some((o) => o.value === rawVal)
                      ? rawVal
                      : (opts[0]?.value ?? '');
                    return (
                      <div key={field.name} className="flex min-w-0 flex-col gap-1 sm:col-span-2">
                        <span className="text-[12px] font-semibold text-slate-700 sm:text-[13px] dark:text-slate-300">
                          {label}
                        </span>
                        <div
                          className={`grid gap-1.5 rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-slate-700 dark:bg-slate-800 ${
                            opts.length === 4
                              ? 'grid-cols-4'
                              : opts.length === 3
                                ? 'grid-cols-3'
                                : 'grid-cols-2'
                          }`}
                        >
                          {opts.map((o) => {
                            const active = activeVal === o.value;
                            return (
                              <button
                                key={o.value}
                                type="button"
                                onClick={() => update(field.name, o.value, true)}
                                className={`h-8 touch-manipulation rounded-lg text-[12.5px] font-bold transition ${
                                  active
                                    ? 'bg-white text-brand-600 shadow-sm dark:bg-slate-900 dark:text-blue-400'
                                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                                }`}
                              >
                                {o.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  }

                  if (field.type === 'date') {
                    return (
                      <DateInput
                        key={field.name}
                        label={label}
                        value={values[field.name] ?? field.default ?? ''}
                        required={field.required !== false}
                        full={full}
                        hint={hint}
                        onChange={(val) => update(field.name, val)}
                      />
                    );
                  }

                  return (
                    <label
                      key={field.name}
                      className={`flex min-w-0 flex-col gap-1 ${full ? 'sm:col-span-2' : ''}`}
                    >
                      <span className="text-[12px] font-semibold text-slate-700 sm:text-[13px] dark:text-slate-300">
                        {label}
                      </span>
                      {field.type === 'select' ? (
                        <select
                          value={values[field.name] ?? field.default ?? ''}
                          required={isRequired}
                          onChange={(e) => update(field.name, e.target.value)}
                          className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-[13.5px] text-slate-900 outline-none transition focus:border-brand-600 focus:bg-white sm:h-11 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-800"
                        >
                          {(typeof field.options === 'function'
                            ? field.options(values)
                            : field.options
                          ).map((o) => (
                            <option
                              key={o.value}
                              value={o.value}
                              className="bg-white text-slate-900 dark:bg-slate-800 dark:text-white"
                            >
                              {o.label}
                            </option>
                          ))}
                        </select>
                      ) : field.type === 'textarea' ? (
                        <div className="space-y-1.5">
                          {tool.pasteSupport && (
                            <div className="flex justify-end">
                              <button
                                type="button"
                                onClick={async () => {
                                  try {
                                    const clip = await navigator.clipboard.readText();
                                    if (clip) update(field.name, clip);
                                  } catch {
                                    setNotice('Use Ctrl+V / Cmd+V to paste text.');
                                  }
                                }}
                                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 transition hover:border-brand-300 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                              >
                                Paste text
                              </button>
                            </div>
                          )}
                          <AutoTextarea
                            placeholder={placeholder}
                            value={values[field.name] ?? ''}
                            required={isRequired}
                            onChange={(val) => update(field.name, val)}
                          />
                        </div>
                      ) : field.type === 'file' ? (
                        <FilePreviewInput
                          value={values[field.name]}
                          accept={field.accept}
                          multiple={Boolean(field.multiple)}
                          required={isRequired}
                          onChange={(val) => update(field.name, val)}
                        />
                      ) : field.type === 'color' ? (
                        <div className="flex h-10 items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 px-2.5 sm:h-11 dark:border-slate-700 dark:bg-slate-800">
                          <input
                            type="color"
                            value={values[field.name] ?? field.default ?? '#000000'}
                            onChange={(e) => update(field.name, e.target.value)}
                            className="h-7 w-10 cursor-pointer rounded-md border-0 bg-transparent p-0"
                          />
                          <input
                            type="text"
                            value={values[field.name] ?? field.default ?? '#000000'}
                            onChange={(e) => update(field.name, e.target.value)}
                            maxLength={7}
                            aria-label={`${label} hex`}
                            className="min-w-0 flex-1 bg-transparent font-mono text-[13px] font-semibold uppercase text-slate-800 outline-none dark:text-slate-100"
                          />
                        </div>
                      ) : (
                        <input
                          type={field.type || 'number'}
                          min={field.min}
                          max={field.max}
                          step={field.step || 'any'}
                          placeholder={placeholder}
                          value={values[field.name] ?? field.default ?? ''}
                          onChange={(e) => update(field.name, e.target.value)}
                          required={isRequired}
                          className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-[13.5px] text-slate-900 outline-none transition focus:border-brand-600 focus:bg-white sm:h-11 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400 dark:focus:bg-slate-800"
                        />
                      )}
                      {hint && (
                        <small className="text-[11px] text-slate-500 dark:text-slate-400">
                          {hint}
                        </small>
                      )}
                    </label>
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

          <section
            ref={resultRef}
            aria-live="polite"
            className="flex flex-col justify-between rounded-2xl border border-blue-100 bg-gradient-to-br from-[#f4f8ff] to-[#ebf2ff] p-4 sm:p-5 dark:border-slate-800 dark:from-[#0f1b33] dark:to-[#111f3b]"
          >
            <div className="mb-3 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.9px] text-brand-600 dark:text-blue-400">
              <Sparkles size={14} />
              <span>Your Result</span>
            </div>

            {result ? (
              <div className="dt-enter flex flex-1 flex-col justify-between">
                {result?.download && !String(result.filename || '').endsWith('.zip') && (
                  <div className="mb-3 overflow-hidden rounded-xl border border-blue-100 bg-white/80 p-1.5 dark:border-slate-700 dark:bg-slate-900/70">
                    <img
                      src={result.download}
                      alt="Processed output preview"
                      className="mx-auto max-h-[150px] w-auto rounded-lg object-contain"
                    />
                  </div>
                )}
                <div className="flex-1 break-words text-[20px] font-extrabold text-slate-900 sm:text-[24px] dark:text-white">
                  {typeof displayedResult === 'string' ? (
                    <span className="whitespace-pre-wrap">{displayedResult}</span>
                  ) : (
                    <ResultValue value={displayedResult} />
                  )}
                </div>
                {displayedResult?._note && (
                  <p className="mt-3 text-[12.5px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {displayedResult._note}
                  </p>
                )}
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={copy}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 text-[12.5px] font-semibold text-slate-700 shadow-sm hover:border-brand-200 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <Copy size={14} /> Copy
                  </button>
                  {result?._precise && (
                    <button
                      type="button"
                      onClick={() => setHighPrecision((v) => !v)}
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 text-[12.5px] font-semibold text-brand-600 shadow-sm hover:border-brand-200 dark:border-slate-700 dark:bg-slate-800 dark:text-blue-400"
                    >
                      {highPrecision ? '2 decimals' : 'More precision'}
                    </button>
                  )}
                  {result?.download && (
                    <a
                      href={result.download}
                      download={result.filename}
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-600 px-3.5 text-[12.5px] font-semibold text-white shadow-sm hover:bg-brand-700"
                    >
                      <Download size={14} /> {result._downloadLabel || 'Download'}
                    </a>
                  )}
                  {tool.downloadTxt && (typeof displayedResult === 'string' || values.text) && (
                    <button
                      type="button"
                      onClick={() => {
                        const content =
                          typeof displayedResult === 'string'
                            ? displayedResult
                            : String(values.text || '');
                        const blob = new Blob([content], {
                          type: 'text/plain;charset=utf-8',
                        });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download =
                          typeof displayedResult === 'string'
                            ? 'converted-text.txt'
                            : 'text-export.txt';
                        a.click();
                        URL.revokeObjectURL(url);
                      }}
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-600 px-3.5 text-[12.5px] font-semibold text-white shadow-sm hover:bg-brand-700"
                    >
                      <Download size={14} /> Download TXT
                    </button>
                  )}
                </div>
                {Array.isArray(result?._downloads) && result._downloads.length > 0 && (
                  <div className="mt-3 space-y-1.5 border-t border-blue-200/70 pt-3 dark:border-slate-700">
                    <span className="block text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      Individual files
                    </span>
                    <div className="max-h-[160px] space-y-1.5 overflow-y-auto pr-1">
                      {result._downloads.map((d) => (
                        <a
                          key={d.filename}
                          href={d.url}
                          download={d.filename}
                          className="flex items-center justify-between gap-2 rounded-lg border border-blue-100 bg-white/80 px-2.5 py-1.5 text-[12px] font-semibold text-slate-700 hover:border-brand-300 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200"
                        >
                          <span className="truncate">{d.filename}</span>
                          <span className="shrink-0 text-[11px] text-slate-500 dark:text-slate-400">
                            {d.meta} ↓
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center py-4 text-center sm:py-8">
                <b className="text-[14.5px] font-bold text-slate-800 dark:text-slate-100">
                  Your result will appear here
                </b>
                <span className="mt-1 max-w-[260px] text-[12.5px] text-slate-500 dark:text-slate-400">
                  Fill in the details and tap {tool.action || 'Calculate'}.
                </span>
              </div>
            )}
          </section>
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

        {/* High-viewability AdSense slot placed AFTER the interactive tool */}
        <Reveal className="mt-6">
          <AdSlot placement="result" />
        </Reveal>

        {/* Guide content + Sticky sidebar ad & cross-links */}
        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-[1fr_290px]">
          <Reveal as="article" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-[19px] font-extrabold text-slate-900 dark:text-white">
              About the {tool.name.toLowerCase()}
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed text-slate-600 dark:text-slate-300">
              {tool.longDescription}
            </p>
            <h3 className="mt-5 text-[15.5px] font-bold text-slate-900 dark:text-white">
              How to use this tool
            </h3>
            <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-300">
              {tool.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <h3 className="mt-5 text-[15.5px] font-bold text-slate-900 dark:text-white">
              Frequently asked questions
            </h3>
            <div className="mt-2 divide-y divide-slate-100 dark:divide-slate-800">
              {tool.faqs.map(([q, a], i) => (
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
      </div>
    </>
  );
}

function DateInput({ label, value, required, full, hint, onChange }) {
  const inputRef = useRef(null);
  const currentYear = new Date().getFullYear();
  const years = [];
  for (let y = currentYear + 20; y >= 1920; y--) years.push(y);

  const selectedYear = value && /^\d{4}/.test(value) ? Number(value.slice(0, 4)) : '';
  const todayIso = () => {
    const d = new Date();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${mm}-${dd}`;
  };

  function openPicker() {
    const el = inputRef.current;
    if (!el) return;
    el.focus();
    try {
      el.showPicker?.();
    } catch {
      // fallback for browsers without showPicker
    }
  }

  function changeYear(yr) {
    if (!yr) return;
    const rest = value && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value.slice(4) : '-01-01';
    onChange(`${yr}${rest}`);
  }

  return (
    <div className={`flex min-w-0 flex-col gap-1 ${full ? 'sm:col-span-2' : ''}`}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[12px] font-semibold text-slate-700 sm:text-[13px] dark:text-slate-300">
          {label}
        </span>
        <button
          type="button"
          onClick={() => onChange(todayIso())}
          className="rounded-md bg-brand-50 px-2 py-0.5 text-[11px] font-bold text-brand-600 transition hover:bg-brand-100 active:scale-95 dark:bg-blue-500/20 dark:text-blue-300"
        >
          Today
        </button>
      </div>
      <div className="flex items-center gap-1.5">
        <div className="relative flex-1 min-w-0">
          <input
            ref={inputRef}
            type="date"
            value={value}
            required={required}
            onClick={openPicker}
            onChange={(e) => onChange(e.target.value)}
            className="h-10 w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50/70 pl-3 pr-9 text-[13.5px] text-slate-900 outline-none transition focus:border-brand-600 focus:bg-white sm:h-11 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-800"
          />
          <button
            type="button"
            aria-label={`Open calendar for ${label}`}
            onClick={openPicker}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-brand-600 dark:text-slate-400 dark:hover:text-blue-400"
          >
            <Calendar size={16} />
          </button>
        </div>
        <select
          aria-label={`${label} quick year`}
          value={selectedYear}
          onChange={(e) => changeYear(e.target.value)}
          className="h-10 w-[86px] shrink-0 cursor-pointer rounded-xl border border-slate-200 bg-slate-50/70 px-2 text-[13px] font-semibold text-slate-800 outline-none transition focus:border-brand-600 focus:bg-white sm:h-11 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
        >
          <option value="" className="bg-white text-slate-900 dark:bg-slate-800 dark:text-white">
            Year
          </option>
          {years.map((y) => (
            <option key={y} value={y} className="bg-white text-slate-900 dark:bg-slate-800 dark:text-white">
              {y}
            </option>
          ))}
        </select>
      </div>
      {hint && (
        <small className="text-[11px] text-slate-500 dark:text-slate-400">{hint}</small>
      )}
    </div>
  );
}

function AutoTextarea({ placeholder, value, required, onChange }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
  }, [value]);

  return (
    <textarea
      ref={ref}
      rows={1}
      placeholder={placeholder}
      value={value}
      required={required}
      onChange={(e) => onChange(e.target.value)}
      className="min-h-[40px] max-h-[200px] w-full resize-none overflow-y-auto rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-[13.5px] leading-snug text-slate-900 outline-none transition focus:border-brand-600 focus:bg-white sm:min-h-[44px] sm:py-2.5 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400 dark:focus:bg-slate-800"
    />
  );
}

function FilePreviewInput({ value, accept, multiple, required, onChange }) {
  const [previewUrl, setPreviewUrl] = useState('');
  const files = Array.isArray(value) ? value : value ? [value] : [];
  const firstFile = files[0];

  useEffect(() => {
    if (!firstFile || !String(firstFile.type || '').startsWith('image/')) {
      setPreviewUrl('');
      return;
    }
    const url = URL.createObjectURL(firstFile);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [firstFile]);

  const fmtBytes = (b) =>
    b >= 1024 * 1024 ? `${(b / (1024 * 1024)).toFixed(2)} MB` : `${(b / 1024).toFixed(1)} KB`;

  return (
    <div className="space-y-2">
      <input
        type="file"
        accept={accept}
        multiple={multiple}
        required={required}
        onChange={(e) =>
          onChange(multiple ? Array.from(e.target.files || []) : e.target.files?.[0])
        }
        className="w-full cursor-pointer rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-3 py-2.5 text-[13px] text-slate-700 file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-brand-50 file:px-3 file:py-1.5 file:text-[12px] file:font-bold file:text-brand-600 hover:border-brand-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:file:bg-blue-500/20 dark:file:text-blue-300"
      />
      {files.length > 0 && (
        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-2 dark:border-slate-700 dark:bg-slate-800/80">
          {previewUrl && (
            <img
              src={previewUrl}
              alt="Selected preview"
              className="h-12 w-12 shrink-0 rounded-lg border border-slate-200 object-cover dark:border-slate-700"
            />
          )}
          <div className="min-w-0 flex-1">
            <b className="block truncate text-[12.5px] font-bold text-slate-800 dark:text-slate-100">
              {files.length === 1 ? firstFile.name : `${files.length} images selected`}
            </b>
            <small className="text-[11.5px] text-slate-500 dark:text-slate-400">
              {fmtBytes(files.reduce((sum, f) => sum + (f.size || 0), 0))} total
            </small>
          </div>
        </div>
      )}
    </div>
  );
}

function ResultValue({ value }) {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {Object.entries(value)
        .filter(([k]) => k !== 'download' && k !== 'filename' && !k.startsWith('_'))
        .map(([key, val]) => (
          <div
            key={key}
            className="rounded-xl border border-blue-100 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/70"
          >
            <span className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {key}
            </span>
            <b className="block text-[16px] font-extrabold text-slate-900 dark:text-white">
              {val}
            </b>
          </div>
        ))}
    </div>
  );
}
