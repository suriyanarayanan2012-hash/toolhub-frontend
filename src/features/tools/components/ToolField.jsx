import { AutoTextarea, DateInput, FilePreviewInput } from './ToolInputs.jsx';

export default function ToolField({
  field,
  tool,
  values,
  update,
  setNotice,
  pillsRef,
  activePillRef,
}) {
  const label = typeof field.label === 'function' ? field.label(values) : field.label;
  const placeholder =
    typeof field.placeholder === 'function' ? field.placeholder(values) : field.placeholder;
  const hint = typeof field.hint === 'function' ? field.hint(values) : field.hint;
  const isRequired =
    typeof field.required === 'function' ? field.required(values) : field.required !== false;
  const wide = typeof field.wide === 'function' ? field.wide(values) : field.wide;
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
      <div className="flex min-w-0 flex-col gap-1.5 sm:col-span-2">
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
      <div className="flex min-w-0 flex-col gap-1.5 sm:col-span-2">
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
      <div className="flex min-w-0 flex-col gap-1.5 sm:col-span-2">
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
    const opts = typeof field.options === 'function' ? field.options(values) : field.options;
    const rawVal = values[field.name] ?? field.default ?? '';
    const activeVal = opts.some((o) => o.value === rawVal) ? rawVal : (opts[0]?.value ?? '');
    return (
      <div className="flex min-w-0 flex-col gap-1 sm:col-span-2">
        <span className="text-[12px] font-semibold text-slate-700 sm:text-[13px] dark:text-slate-300">
          {label}
        </span>
        <div
          className={`grid gap-1.5 rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-slate-700 dark:bg-slate-800 ${
            opts.length === 4 ? 'grid-cols-4' : opts.length === 3 ? 'grid-cols-3' : 'grid-cols-2'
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
    <label className={`flex min-w-0 flex-col gap-1 ${full ? 'sm:col-span-2' : ''}`}>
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
          {(typeof field.options === 'function' ? field.options(values) : field.options).map((o) => (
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
      {hint && <small className="text-[11px] text-slate-500 dark:text-slate-400">{hint}</small>}
    </label>
  );
}
