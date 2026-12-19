import { useEffect, useRef, useState } from 'react';
import { Calendar } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: CURRENT_YEAR + 20 - 1920 + 1 }, (_, i) => CURRENT_YEAR + 20 - i);

const fmtBytes = (b) =>
  b >= 1024 * 1024 ? `${(b / (1024 * 1024)).toFixed(2)} MB` : `${(b / 1024).toFixed(1)} KB`;

export function DateInput({ label, value, required, full, hint, onChange }) {
  const inputRef = useRef(null);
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
        <div className="relative min-w-0 flex-1">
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
          {YEARS.map((y) => (
            <option
              key={y}
              value={y}
              className="bg-white text-slate-900 dark:bg-slate-800 dark:text-white"
            >
              {y}
            </option>
          ))}
        </select>
      </div>
      {hint && <small className="text-[11px] text-slate-500 dark:text-slate-400">{hint}</small>}
    </div>
  );
}

export function AutoTextarea({ placeholder, value, required, onChange }) {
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

export function FilePreviewInput({ value, accept, multiple, required, onChange }) {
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
