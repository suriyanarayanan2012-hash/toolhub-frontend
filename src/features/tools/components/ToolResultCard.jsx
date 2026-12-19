import { Copy, Download, Sparkles } from 'lucide-react';

function isImagePreviewFile(filename = '') {
  const lower = String(filename).toLowerCase();
  return !lower.endsWith('.zip') && !lower.endsWith('.txt') && !lower.endsWith('.csv');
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

export default function ToolResultCard({
  tool,
  values,
  result,
  displayedResult,
  highPrecision,
  setHighPrecision,
  onCopy,
  resultRef,
}) {
  return (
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
          {result?.download && isImagePreviewFile(result.filename) && (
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
              onClick={onCopy}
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
                  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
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
  );
}
