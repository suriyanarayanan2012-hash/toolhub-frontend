import { FileText } from 'lucide-react';

const MODE_META = {
  standard: {
    slug: 'word-counter',
    label: 'Word Counter',
    hint: 'Words, characters, sentences, paragraphs, lines, reading & speaking time',
  },
  character: {
    slug: 'character-counter',
    label: 'Character Counter',
    hint: 'Characters with/without spaces & social media limit indicators',
  },
  sentence: {
    slug: 'sentence-counter',
    label: 'Sentence Counter',
    hint: 'Sentence count and average words per sentence',
  },
  paragraph: {
    slug: 'paragraph-counter',
    label: 'Paragraph Counter',
    hint: 'Non-empty paragraphs, lines, and average words per paragraph',
  },
  reading: {
    slug: 'reading-time-calculator',
    label: 'Reading Time',
    hint: 'Estimate reading duration using your custom reading speed (WPM)',
  },
  speaking: {
    slug: 'speaking-time-calculator',
    label: 'Speaking Time',
    hint: 'Estimate presentation or speech duration using your speaking speed (WPM)',
  },
  keywords: {
    slug: 'keyword-frequency-counter',
    label: 'Keyword Frequency',
    hint: 'Top repeated words with occurrence counts and percentages',
  },
};

function formatDuration(words, wpm) {
  if (!words || !(wpm > 0)) return '0 sec';
  const totalSec = Math.round((words / wpm) * 60);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  if (mins === 0) return `${secs} sec`;
  return secs === 0 ? `${mins} min` : `${mins} min ${secs} sec`;
}

function limitStatus(count, max) {
  const remaining = max - count;
  return remaining >= 0
    ? `${count.toLocaleString()} / ${max.toLocaleString()} (${remaining.toLocaleString()} left)`
    : `${count.toLocaleString()} / ${max.toLocaleString()} (${Math.abs(remaining).toLocaleString()} over)`;
}

export default {
  key: 'words',
  slug: 'word-counter',
  name: 'Word counter',
  category: 'Text tools',
  tone: 'green',
  icon: FileText,
  livePreview: true,
  downloadTxt: true,
  pasteSupport: true,
  description:
    'Count words, characters, sentences, paragraphs, reading & speaking time, and keyword frequency.',
  seo: 'Free word counter, character counter, sentence & paragraph counter, reading time calculator, speaking time calculator, and keyword frequency analyzer.',
  longDescription:
    'Analyze your text live in your browser across 7 modes: Word Counter, Character Counter with social limits, Sentence & Paragraph stats, Reading & Speaking Time calculators, and Keyword Frequency.',
  fields: [
    {
      name: 'mode',
      label: 'Select analysis mode',
      type: 'pills',
      default: 'standard',
      hint: (v) => (MODE_META[v.mode || 'standard'] || MODE_META.standard).hint,
      options: Object.entries(MODE_META).map(([value, m]) => ({
        value,
        label: m.label,
        slug: m.slug,
      })),
    },
    {
      name: 'text',
      label: 'Your text',
      type: 'textarea',
      wide: true,
      placeholder: 'Paste or type your text here…',
    },
    {
      name: 'readingWpm',
      label: 'Reading speed (words per minute)',
      default: 200,
      min: 50,
      max: 1000,
      wide: true,
      visible: (v) => v.mode === 'reading',
    },
    {
      name: 'speakingWpm',
      label: 'Speaking speed (words per minute)',
      default: 130,
      min: 50,
      max: 400,
      wide: true,
      visible: (v) => v.mode === 'speaking',
    },
  ],
  action: 'Count words',
  run: ({ text = '', mode = 'standard', readingWpm = 200, speakingWpm = 130 }) => {
    const trimmed = text.trim();
    const wordMatches = trimmed ? trimmed.match(/\S+/gu) || [] : [];
    const words = wordMatches.length;
    const charsWithSpaces = text.length;
    const charsNoSpaces = text.replace(/\s/g, '').length;
    const spaces = (text.match(/ /g) || []).length;
    const sentenceList = trimmed
      ? trimmed.split(/[.!?]+/).filter((s) => s.trim())
      : [];
    const sentences = sentenceList.length;
    const paragraphList = trimmed
      ? trimmed.split(/\r?\n\s*\r?\n/).filter((p) => p.trim())
      : [];
    const paragraphs = paragraphList.length;
    const lines = text ? text.split(/\r?\n/).length : 0;

    if (mode === 'character') {
      return {
        'Characters (with spaces)': charsWithSpaces,
        'Characters (without spaces)': charsNoSpaces,
        Spaces: spaces,
        Words: words,
        'Meta Description (160)': limitStatus(charsWithSpaces, 160),
        'X / Twitter Post (280)': limitStatus(charsWithSpaces, 280),
        'Instagram Caption (2,200)': limitStatus(charsWithSpaces, 2200),
      };
    }

    if (mode === 'sentence') {
      const avgWords = sentences ? (words / sentences).toFixed(1) : '0.0';
      const longest = sentenceList.reduce((max, s) => {
        const count = (s.trim().match(/\S+/gu) || []).length;
        return Math.max(max, count);
      }, 0);
      return {
        Sentences: sentences,
        Words: words,
        'Average words / sentence': avgWords,
        'Longest sentence': `${longest} words`,
      };
    }

    if (mode === 'paragraph') {
      const avgWords = paragraphs ? (words / paragraphs).toFixed(1) : '0.0';
      return {
        Paragraphs: paragraphs,
        Lines: lines,
        Words: words,
        'Average words / paragraph': avgWords,
      };
    }

    if (mode === 'reading') {
      const wpm = Number(readingWpm) || 200;
      if (wpm < 10 || wpm > 2000) throw Error('Enter a reading speed between 10 and 2000 WPM.');
      return {
        'Reading time': formatDuration(words, wpm),
        Words: words,
        'Reading speed': `${wpm} WPM`,
        Sentences: sentences,
      };
    }

    if (mode === 'speaking') {
      const wpm = Number(speakingWpm) || 130;
      if (wpm < 10 || wpm > 1000) throw Error('Enter a speaking speed between 10 and 1000 WPM.');
      return {
        'Speaking time': formatDuration(words, wpm),
        Words: words,
        'Speaking speed': `${wpm} WPM`,
        Paragraphs: paragraphs,
      };
    }

    if (mode === 'keywords') {
      const tokens = trimmed
        ? (trimmed.toLocaleLowerCase().match(/[\p{L}\p{N}']+/gu) || []).filter(
            (w) => w.length > 1,
          )
        : [];
      const freq = new Map();
      for (const tok of tokens) {
        freq.set(tok, (freq.get(tok) || 0) + 1);
      }
      const sorted = [...freq.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);
      const out = {
        'Total words': words,
        'Unique words': freq.size,
      };
      sorted.forEach(([word, count], idx) => {
        const pct = tokens.length ? ((count / tokens.length) * 100).toFixed(1) : '0.0';
        out[`#${idx + 1} ${word}`] = `${count} (${pct}%)`;
      });
      if (!sorted.length) {
        out.Keywords = 'Type or paste text to see keyword frequency';
      }
      return out;
    }

    // Standard mode
    const readSpeed = Number(readingWpm) || 200;
    const speakSpeed = Number(speakingWpm) || 130;
    return {
      Words: words,
      Characters: charsWithSpaces,
      'Characters (no spaces)': charsNoSpaces,
      Sentences: sentences,
      Paragraphs: paragraphs,
      Lines: lines,
      Spaces: spaces,
      'Reading time': formatDuration(words, readSpeed),
      'Speaking time': formatDuration(words, speakSpeed),
    };
  },
  steps: [
    'Select an analysis mode (Word Counter, Character Counter, Sentence, Paragraph, Reading Time, Speaking Time, or Keyword Frequency).',
    'Paste or type your text to see live statistics update automatically.',
    'Copy your results or download the text as a TXT file.',
  ],
  faqs: [
    ['What counts as a word?', 'A word is any group of non-whitespace characters.'],
    [
      'How are reading and speaking times calculated?',
      'Reading time defaults to 200 words per minute and speaking time defaults to 130 words per minute, both customizable in their respective modes.',
    ],
    ['Is my text stored?', 'No. All counting and keyword analysis happen locally in your browser.'],
  ],
};
