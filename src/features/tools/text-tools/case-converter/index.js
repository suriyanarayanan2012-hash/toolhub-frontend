import { CaseSensitive } from 'lucide-react';

const MODE_HINTS = {
  upper: 'Example: hello world → HELLO WORLD',
  lower: 'Example: HELLO WORLD → hello world',
  title: 'Example: welcome to dailytools hub → Welcome To Dailytools Hub',
  sentence: 'Example: hello world. welcome back. → Hello world. Welcome back.',
  capitalized: 'Example: hELLO wORLD → Hello World',
  alternating: 'Example: hello world → hElLo wOrLd',
  inverse: 'Example: Hello World → hELLO wORLD',
};

function applyTransformations(raw, opts) {
  let out = raw;
  if (opts.noLineBreaks) {
    out = out.replace(/\r?\n+/g, ' ');
  }
  if (opts.singleSpace) {
    out = out.replace(/[ \t]{2,}/g, ' ');
  }
  if (opts.trim) {
    out = out
      .split('\n')
      .map((line) => line.trim())
      .join('\n')
      .trim();
  }
  if (opts.reverse) {
    out = [...out].reverse().join('');
  }
  return out;
}

export default {
  key: 'cases',
  slug: 'case-converter',
  name: 'Case converter',
  category: 'Text tools',
  tone: 'orange',
  icon: CaseSensitive,
  livePreview: true,
  downloadTxt: true,
  description:
    'Convert text between UPPERCASE, lowercase, Title Case, Sentence case, Capitalized Case, aLtErNaTiNg cAsE, and InVeRsE CaSe.',
  seo: 'Free online case converter for uppercase, lowercase, title case, sentence case, capitalized case, alternating case, and inverse case with text cleanup.',
  longDescription:
    'Transform text capitalization styles and clean up extra spaces or line breaks locally in your browser. Copy the result or download it as a TXT file.',
  fields: [
    {
      name: 'mode',
      label: 'Select case mode',
      type: 'pills',
      default: 'title',
      hint: (v) => MODE_HINTS[v.mode || 'title'],
      options: [
        { value: 'upper', label: 'UPPERCASE', slug: 'uppercase-converter' },
        { value: 'lower', label: 'lowercase', slug: 'lowercase-converter' },
        { value: 'title', label: 'Title Case', slug: 'case-converter' },
        { value: 'sentence', label: 'Sentence case', slug: 'sentence-case-converter' },
        { value: 'capitalized', label: 'Capitalized Case', slug: 'capitalized-case-converter' },
        { value: 'alternating', label: 'aLtErNaTiNg cAsE', slug: 'alternating-case-converter' },
        { value: 'inverse', label: 'InVeRsE CaSe', slug: 'inverse-case-converter' },
      ],
    },
    {
      name: 'text',
      label: 'Your text',
      type: 'textarea',
      wide: true,
      placeholder: 'Type or paste text…',
    },
    {
      name: 'transforms',
      label: 'Additional text transformations',
      type: 'checkbox-group',
      required: false,
      options: [
        { name: 'trim', label: 'Trim leading & trailing spaces' },
        { name: 'singleSpace', label: 'Remove extra / multiple spaces' },
        { name: 'noLineBreaks', label: 'Remove line breaks' },
        { name: 'reverse', label: 'Reverse text' },
      ],
    },
  ],
  action: 'Convert text',
  run: ({ text = '', mode = 'title', trim, singleSpace, noLineBreaks, reverse }) => {
    if (!text.trim()) throw Error('Enter some text to convert.');

    const handlers = {
      upper: (s) => s.toLocaleUpperCase(),
      lower: (s) => s.toLocaleLowerCase(),
      title: (s) =>
        s
          .toLocaleLowerCase()
          .replace(/(^|[^\p{L}\p{N}'])(\p{L})/gu, (_, sep, ch) => sep + ch.toLocaleUpperCase()),
      sentence: (s) =>
        s
          .toLocaleLowerCase()
          .replace(/(^\s*|[.!?]\s+)(\p{L})/gu, (_, a, b) => a + b.toLocaleUpperCase()),
      capitalized: (s) =>
        s
          .toLocaleLowerCase()
          .replace(/(^|\s)(\p{L})/gu, (_, sep, ch) => sep + ch.toLocaleUpperCase()),
      alternating: (s) => {
        let idx = 0;
        return [...s]
          .map((ch) => {
            if (!/\p{L}/u.test(ch)) return ch;
            const res = idx % 2 === 0 ? ch.toLocaleLowerCase() : ch.toLocaleUpperCase();
            idx += 1;
            return res;
          })
          .join('');
      },
      inverse: (s) =>
        [...s]
          .map((ch) => {
            const up = ch.toLocaleUpperCase();
            const lo = ch.toLocaleLowerCase();
            return ch === up ? lo : up;
          })
          .join(''),
    };

    const fn = handlers[mode] || handlers.title;
    const cased = fn(text);
    return applyTransformations(cased, { trim, singleSpace, noLineBreaks, reverse });
  },
  steps: [
    'Select a capitalization mode (UPPERCASE, lowercase, Title Case, Sentence case, etc.).',
    'Type or paste your text and optionally enable space/line-break cleanup.',
    'Copy the converted text or download it as a TXT file.',
  ],
  faqs: [
    [
      'What is the difference between Title Case and Capitalized Case?',
      'Capitalized Case capitalizes the first letter after whitespace, while Title Case also capitalizes after punctuation and apostrophes.',
    ],
    ['Does this work with Unicode text?', 'Yes. Modern browser Unicode casing is used locally.'],
  ],
};
