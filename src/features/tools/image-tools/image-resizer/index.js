import { Image as ImageIcon } from 'lucide-react';

const API_BASE = (import.meta.env?.VITE_API_BASE_URL || '/api/v1').replace(/\/$/, '');
const MAX_FILE_BYTES = 25 * 1024 * 1024;
const fmtSize = (bytes) =>
  bytes >= 1024 * 1024 ? `${(bytes / (1024 * 1024)).toFixed(2)} MB` : `${(bytes / 1024).toFixed(1)} KB`;

const MODE_META = {
  dimensions: {
    slug: 'image-resizer',
    label: 'By Dimensions',
    hint: 'Resize to exact width and/or height in pixels',
  },
  exam_passport: {
    slug: 'exam-and-passport-photo-resizer',
    label: 'Exam & Passport',
    hint: '1-click presets for TNPSC, SSC, UPSC, Passport, and PAN Card exact pixels & KB limits (JPG)',
  },
  percentage: {
    slug: 'resize-image-by-percentage',
    label: 'By Percentage',
    hint: 'Scale an image up or down (e.g., 50% or 75%) while keeping aspect ratio',
  },
  presets: {
    slug: 'social-media-image-resizer',
    label: 'Social Presets',
    hint: 'One-click dimensions for Instagram, YouTube, Facebook, X, and LinkedIn',
  },
  bulk_resize: {
    slug: 'bulk-image-resizer',
    label: 'Bulk Resize',
    hint: 'Resize up to 20 images together to fit within max dimensions',
  },
};

export const EXAM_PRESETS = {
  tnpsc_photo: {
    label: 'Govt Exam Photo (TNPSC / SSC — 275×355 px · 20–50 KB JPG)',
    w: 275,
    h: 355,
    minKb: 20,
    maxKb: 50,
    fit: 'cover',
    isSignature: false,
  },
  upsc_photo: {
    label: 'UPSC Photo (IAS / CDS / NDA — 400×400 px · 20–100 KB JPG)',
    w: 400,
    h: 400,
    minKb: 20,
    maxKb: 100,
    fit: 'cover',
    isSignature: false,
  },
  tnpsc_sign: {
    label: 'Exam Signature (TNPSC / SSC / IBPS — 280×120 px · 10–20 KB JPG)',
    w: 280,
    h: 120,
    minKb: 10,
    maxKb: 20,
    fit: 'contain',
    isSignature: true,
  },
  india_passport: {
    label: 'India Passport Photo (35×45 mm / 413×531 px · 20–50 KB JPG)',
    w: 413,
    h: 531,
    minKb: 20,
    maxKb: 50,
    fit: 'cover',
    isSignature: false,
  },
  pan_photo: {
    label: 'PAN Card Photo (213×213 px · 15–30 KB JPG)',
    w: 213,
    h: 213,
    minKb: 15,
    maxKb: 30,
    fit: 'cover',
    isSignature: false,
  },
  us_visa: {
    label: 'US Visa / DS-160 Photo (600×600 px · 20–240 KB JPG)',
    w: 600,
    h: 600,
    minKb: 20,
    maxKb: 240,
    fit: 'cover',
    isSignature: false,
  },
};

export const examPresetRoutes = [
  {
    slug: 'tnpsc-photo-signature-resizer',
    preset: 'tnpsc_photo',
    name: 'TNPSC Photo & Signature Resizer (275×355 px · 20–50 KB)',
    seoTitle: 'TNPSC Photo & Signature Resizer (20–50 KB Photo, 10–20 KB Sign JPG) | DailyTools Hub',
    seoDescription:
      'Resize TNPSC Group 1, 2, 4 & OTR photos to 275×355 px (20–50 KB JPG) and handwritten signatures to 10–20 KB JPG free in your browser.',
  },
  {
    slug: 'ssc-photo-resizer',
    preset: 'tnpsc_photo',
    name: 'SSC CGL / CHSL Photo & Signature Resizer (20–50 KB JPG)',
    seoTitle: 'SSC Photo & Signature Resizer (20–50 KB JPG, Exact Pixels) | DailyTools Hub',
    seoDescription:
      'Convert and resize SSC CGL, CHSL, MTS, and GD photos to 20–50 KB JPG and signatures to 10–20 KB JPG locally with zero server uploads.',
  },
  {
    slug: 'upsc-photo-resizer',
    preset: 'upsc_photo',
    name: 'UPSC Photo & Signature Resizer (400×400 px · 20–100 KB JPG)',
    seoTitle: 'UPSC Photo & Signature Resizer (350–1000 px, 20–300 KB JPG) | DailyTools Hub',
    seoDescription:
      'Format UPSC Civil Services, NDA, and CDS application photos cleanly to 400×400 px JPG inside 20–100 KB with crisp browser processing.',
  },
  {
    slug: 'passport-photo-resizer',
    preset: 'india_passport',
    name: 'Passport Photo Resizer (35×45 mm · 20–50 KB)',
    seoTitle: 'Passport Photo Resizer (35×45 mm, Under 50 KB JPG) | DailyTools Hub',
    seoDescription:
      'Resize and compress your photo to exact 35×45 mm (413×531 px) and 20–50 KB JPG size for India Passport & visa portals free in your browser.',
  },
  {
    slug: '20kb-signature-resizer',
    preset: 'tnpsc_sign',
    name: '20KB Exam Signature Resizer (TNPSC / SSC / IBPS)',
    seoTitle: '10KB–20KB Exam Signature Resizer (TNPSC, SSC, IBPS) | DailyTools Hub',
    seoDescription:
      'Convert and clean handwritten signature photos to exact 280×120 px and 10–20 KB JPG format for TNPSC, SSC, UPSC, and bank exam forms.',
  },
  {
    slug: 'pan-card-photo-resizer',
    preset: 'pan_photo',
    name: 'PAN Card Photo Resizer (213×213 px · 15–30 KB)',
    seoTitle: 'PAN Card Photo Resizer (213×213 px, Under 30 KB JPG) | DailyTools Hub',
    seoDescription:
      'Resize your portrait photo to exact 213×213 px and 15–30 KB JPG format for NSDL / UTIITSL PAN card online applications.',
  },
  {
    slug: 'us-visa-photo-resizer',
    preset: 'us_visa',
    name: 'US Visa DS-160 Photo Resizer (600×600 px · Under 240 KB)',
    seoTitle: 'US Visa DS-160 Photo Resizer (600×600 px, Under 240 KB JPG) | DailyTools Hub',
    seoDescription:
      'Resize square US visa and DS-160 photos to exact 600×600 px JPG under 240 KB privately in your browser.',
  },
];

/**
 * Inserts a valid standard JPEG COM marker right after SOI (FF D8) when a clean
 * signature/photo encodes smaller than a portal's required minimum KB floor.
 */
export async function padJpegToMinBytes(blob, minBytes, maxBytes) {
  if (!blob || blob.size >= minBytes) return blob;
  const raw = new Uint8Array(await blob.arrayBuffer());
  if (raw.length < 4 || raw[0] !== 0xff || raw[1] !== 0xd8) return blob;

  const targetSize = Math.min(maxBytes - 64, Math.round(minBytes + (maxBytes - minBytes) * 0.25));
  let needed = Math.max(0, targetSize - raw.length);
  if (needed <= 4) return blob;

  const segments = [];
  while (needed > 4) {
    const chunkLen = Math.min(needed - 4, 65000);
    const segLen = chunkLen + 2;
    const seg = new Uint8Array(chunkLen + 4);
    seg[0] = 0xff;
    seg[1] = 0xfe;
    seg[2] = (segLen >> 8) & 0xff;
    seg[3] = segLen & 0xff;
    seg.fill(0x20, 4);
    segments.push(seg);
    needed -= seg.length;
  }

  const totalExtra = segments.reduce((s, seg) => s + seg.length, 0);
  const out = new Uint8Array(raw.length + totalExtra);
  out.set(raw.subarray(0, 2), 0);
  let offset = 2;
  for (const seg of segments) {
    out.set(seg, offset);
    offset += seg.length;
  }
  out.set(raw.subarray(2), offset);
  return new Blob([out], { type: 'image/jpeg' });
}

async function encodeJpegToKbRange(canvas, minKb, maxKb) {
  const minBytes = minKb * 1024;
  const maxBytes = maxKb * 1024;
  const toJpeg = (q) => new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', q));

  let lo = 0.08;
  let hi = 0.96;
  let bestBlob = await toJpeg(0.92);
  if (!bestBlob) throw Error('Could not encode JPEG image in browser.');

  if (bestBlob.size > maxBytes) {
    let lowBlob = await toJpeg(lo);
    if (!lowBlob) throw Error('Could not encode JPEG image in browser.');
    bestBlob = lowBlob;
    if (lowBlob.size <= maxBytes) {
      for (let i = 0; i < 8; i++) {
        const mid = (lo + hi) / 2;
        const probe = await toJpeg(mid);
        if (!probe) break;
        if (probe.size <= maxBytes) {
          bestBlob = probe;
          lo = mid;
        } else {
          hi = mid;
        }
      }
    }
  } else {
    const highBlob = await toJpeg(0.96);
    if (highBlob && highBlob.size <= maxBytes) bestBlob = highBlob;
  }

  if (bestBlob.size < minBytes) {
    bestBlob = await padJpegToMinBytes(bestBlob, minBytes, maxBytes);
  }
  return bestBlob;
}

async function resizeExamPhoto({ file, examPreset = 'tnpsc_photo', cleanPaper = 'auto' }) {
  if (!file) throw Error('Choose a photo or signature image.');
  if (file.size > MAX_FILE_BYTES) throw Error('Choose an image smaller than 25 MB.');

  const p = EXAM_PRESETS[examPreset] || EXAM_PRESETS.tnpsc_photo;
  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw Error('This image format could not be read in your browser. Please use JPG, PNG, or WebP.');
  }

  const origW = bitmap.width;
  const origH = bitmap.height;
  const canvas = document.createElement('canvas');
  canvas.width = p.w;
  canvas.height = p.h;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, p.w, p.h);

  const shouldClean = cleanPaper === 'boost' || (cleanPaper === 'auto' && p.isSignature);
  if (shouldClean) {
    ctx.filter = 'grayscale(1) contrast(1.55) brightness(1.12)';
  }

  if (p.fit === 'cover') {
    const scale = Math.max(p.w / origW, p.h / origH);
    const dw = origW * scale;
    const dh = origH * scale;
    const dx = (p.w - dw) / 2;
    const dy = (p.h - dh) / 2;
    ctx.drawImage(bitmap, dx, dy, dw, dh);
  } else {
    const scale = Math.min(p.w / origW, p.h / origH);
    const dw = origW * scale;
    const dh = origH * scale;
    const dx = (p.w - dw) / 2;
    const dy = (p.h - dh) / 2;
    ctx.drawImage(bitmap, dx, dy, dw, dh);
  }
  ctx.filter = 'none';
  bitmap.close();

  const blob = await encodeJpegToKbRange(canvas, p.minKb, p.maxKb);
  const inRange = blob.size >= p.minKb * 1024 && blob.size <= p.maxKb * 1024;
  return {
    download: URL.createObjectURL(blob),
    filename: `${examPreset}-${file.name.replace(/\.[^.]+$/, '')}.jpg`,
    Preset: p.label,
    'Exact dimensions': `${p.w} × ${p.h} px (JPG)`,
    'Original size': fmtSize(file.size),
    'Output size': `${fmtSize(blob.size)}${inRange ? ` (Fits ${p.minKb}–${p.maxKb} KB)` : ''}`,
    _note: `Formatted locally in your browser to ${p.w}×${p.h} px (${fmtSize(blob.size)} JPG)${shouldClean ? ' with crisp white-paper contrast boost' : ''}. Always verify your portal preview before submitting.`,
  };
}

const SOCIAL_PRESETS = {
  ig_square: { label: 'Instagram Square (1080 × 1080)', w: 1080, h: 1080 },
  ig_story: { label: 'Instagram Story / Reel (1080 × 1920)', w: 1080, h: 1920 },
  yt_thumb: { label: 'YouTube Thumbnail (1280 × 720)', w: 1280, h: 720 },
  fb_cover: { label: 'Facebook Cover (820 × 312)', w: 820, h: 312 },
  x_post: { label: 'X / Twitter Post (1200 × 675)', w: 1200, h: 675 },
  li_banner: { label: 'LinkedIn Banner (1584 × 396)', w: 1584, h: 396 },
  passport: { label: 'Passport / ID Photo (600 × 600)', w: 600, h: 600 },
};

async function resizeSingle({ file, reqW, reqH, lockRatio = 'yes' }) {
  if (!file) throw Error('Choose an image file.');
  if (file.size > MAX_FILE_BYTES) throw Error('Choose an image smaller than 25 MB.');

  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    const form = new FormData();
    form.append('file', file);
    if (reqW) form.append('width', String(reqW));
    if (reqH) form.append('height', String(reqH));
    form.append('fit', lockRatio === 'yes' ? 'inside' : 'fill');
    const response = await fetch(`${API_BASE}/images/process`, { method: 'POST', body: form });
    if (!response.ok) throw Error('This image format could not be processed.');
    const blob = await response.blob();
    const outW = response.headers.get('X-Output-Width') || reqW || 'auto';
    const outH = response.headers.get('X-Output-Height') || reqH || 'auto';
    return {
      download: URL.createObjectURL(blob),
      filename: `resized-${file.name.replace(/\.[^.]+$/, '')}.jpg`,
      origW: '—',
      origH: '—',
      w: outW,
      h: outH,
      blob,
      server: true,
    };
  }

  const origW = bitmap.width;
  const origH = bitmap.height;
  let w = reqW;
  let h = reqH;

  if (lockRatio === 'yes') {
    if (reqW && !reqH) {
      h = Math.max(1, Math.round((origH * reqW) / origW));
    } else if (reqH && !reqW) {
      w = Math.max(1, Math.round((origW * reqH) / origH));
    } else {
      const scale = Math.min(reqW / origW, reqH / origH);
      w = Math.max(1, Math.round(origW * scale));
      h = Math.max(1, Math.round(origH * scale));
    }
  } else {
    w = reqW || origW;
    h = reqH || origH;
  }

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  canvas.getContext('2d').drawImage(bitmap, 0, 0, w, h);
  bitmap.close();

  const isPng = file.type === 'image/png';
  const mime = isPng ? 'image/png' : 'image/jpeg';
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, mime, 0.92));
  if (!blob) throw Error('This image format could not be processed.');

  return {
    download: URL.createObjectURL(blob),
    filename: `resized-${file.name.replace(/\.[^.]+$/, '')}.${isPng ? 'png' : 'jpg'}`,
    origW,
    origH,
    w,
    h,
    blob,
    server: false,
  };
}

async function process({
  mode = 'dimensions',
  file,
  files,
  width,
  height,
  lockRatio = 'yes',
  scalePct = 50,
  preset = 'ig_square',
  examPreset = 'tnpsc_photo',
  cleanPaper = 'auto',
  maxWidth = 1200,
  maxHeight = 1200,
}) {
  if (mode === 'exam_passport') {
    return resizeExamPhoto({ file, examPreset, cleanPaper });
  }
  if (mode === 'bulk_resize') {
    const list = Array.isArray(files) ? files : files ? [files] : [];
    if (!list.length) throw Error('Select one or more images to resize.');
    if (list.length > 20) throw Error('Select up to 20 images at a time.');
    const mw = Number(maxWidth) || 1200;
    const mh = Number(maxHeight) || 1200;
    if (mw < 16 || mh < 16 || mw > 10000 || mh > 10000) {
      throw Error('Enter max width and height between 16 and 10,000 pixels.');
    }

    let totalOrig = 0;
    let totalOut = 0;
    const downloads = [];
    for (const f of list) {
      totalOrig += f.size;
      const res = await resizeSingle({ file: f, reqW: mw, reqH: mh, lockRatio: 'yes' });
      totalOut += res.blob.size;
      downloads.push({
        url: res.download,
        filename: res.filename,
        size: `${res.w}×${res.h} · ${fmtSize(res.blob.size)}`,
      });
    }
    return {
      download: downloads[0].url,
      filename: downloads[0].filename,
      _downloadLabel: downloads.length > 1 ? 'Download first image' : 'Download resized image',
      'Images resized': `${downloads.length} files`,
      'Max dimensions': `${mw} × ${mh} px`,
      'Total original': fmtSize(totalOrig),
      'Total output': fmtSize(totalOut),
      _downloads: downloads,
      _note: `Resized ${downloads.length} image(s) to fit within ${mw}×${mh} px locally in your browser.`,
    };
  }

  if (!file) throw Error('Choose an image file.');

  if (mode === 'percentage') {
    const pct = Number(scalePct);
    if (!Number.isFinite(pct) || pct < 1 || pct > 500) {
      throw Error('Enter a scale percentage between 1% and 500%.');
    }
    let bitmap;
    try {
      bitmap = await createImageBitmap(file);
    } catch {
      throw Error('Could not read image dimensions in browser.');
    }
    const reqW = Math.max(1, Math.round((bitmap.width * pct) / 100));
    const reqH = Math.max(1, Math.round((bitmap.height * pct) / 100));
    bitmap.close();
    const res = await resizeSingle({ file, reqW, reqH, lockRatio: 'yes' });
    return {
      download: res.download,
      filename: res.filename,
      'Scale applied': `${pct}%`,
      'New dimensions': `${res.w} × ${res.h} px`,
      'Original size': fmtSize(file.size),
      'Output size': fmtSize(res.blob.size),
      _note: `Scaled by ${pct}% from ${res.origW}×${res.origH} to ${res.w}×${res.h} px.`,
    };
  }

  if (mode === 'presets') {
    const p = SOCIAL_PRESETS[preset] || SOCIAL_PRESETS.ig_square;
    const res = await resizeSingle({ file, reqW: p.w, reqH: p.h, lockRatio });
    return {
      download: res.download,
      filename: res.filename,
      Preset: p.label,
      'New dimensions': `${res.w} × ${res.h} px`,
      'Original size': fmtSize(file.size),
      'Output size': fmtSize(res.blob.size),
      _note: `Resized for ${p.label} (${res.w}×${res.h} px).`,
    };
  }

  // Default: dimensions mode
  const reqW = width ? Number(width) : 0;
  const reqH = height ? Number(height) : 0;
  if (reqW < 0 || reqH < 0 || reqW > 10000 || reqH > 10000 || (!reqW && !reqH)) {
    throw Error('Enter width and/or height between 1 and 10,000 pixels.');
  }
  const res = await resizeSingle({ file, reqW, reqH, lockRatio });
  return {
    download: res.download,
    filename: res.filename,
    'New dimensions': `${res.w} × ${res.h} px`,
    'Original size': fmtSize(file.size),
    'Output size': fmtSize(res.blob.size),
    _note: res.server
      ? 'Processed on server because this format is not supported by your browser.'
      : `Resized from ${res.origW}×${res.origH} to ${res.w}×${res.h} px${lockRatio === 'yes' ? ' (aspect ratio locked)' : ''}.`,
  };
}

export default {
  key: 'resizer',
  slug: 'image-resizer',
  name: 'Image resizer',
  category: 'Image tools',
  tone: 'purple',
  icon: ImageIcon,
  description:
    'Resize images by exact pixels, percentage scale, social media presets, or bulk batch resize.',
  seo: 'Free online image resizer: resize by pixel dimensions, percentage scale, social media presets (Instagram, YouTube, LinkedIn), and bulk image resizer.',
  longDescription:
    'Resize images locally in your browser by exact dimensions, percentage scale, or social media presets, or batch-resize multiple images at once.',
  fields: [
    {
      name: 'mode',
      label: 'Select resize mode',
      type: 'pills',
      default: 'dimensions',
      options: Object.entries(MODE_META).map(([value, m]) => ({
        value,
        label: m.label,
        slug: m.slug,
      })),
      hint: (v) => (MODE_META[v.mode || 'dimensions'] || MODE_META.dimensions).hint,
    },
    {
      name: 'file',
      label: 'Choose image',
      type: 'file',
      accept: 'image/*',
      wide: true,
      visible: (v) => v.mode !== 'bulk_resize',
    },
    {
      name: 'files',
      label: 'Choose multiple images (up to 20)',
      type: 'file',
      accept: 'image/*',
      multiple: true,
      wide: true,
      visible: (v) => v.mode === 'bulk_resize',
    },
    {
      name: 'width',
      label: 'Width (px)',
      placeholder: 'e.g. 800',
      min: 1,
      required: false,
      visible: (v) => (v.mode || 'dimensions') === 'dimensions',
    },
    {
      name: 'height',
      label: 'Height (px)',
      placeholder: 'e.g. 600',
      min: 1,
      required: false,
      visible: (v) => (v.mode || 'dimensions') === 'dimensions',
    },
    {
      name: 'scalePct',
      label: 'Scale percentage (%)',
      type: 'chips',
      default: '50',
      options: [
        { value: '25', label: '25%' },
        { value: '50', label: '50%' },
        { value: '75', label: '75%' },
        { value: '150', label: '150%' },
        { value: '200', label: '200%' },
      ],
      visible: (v) => v.mode === 'percentage',
    },
    {
      name: 'preset',
      label: 'Social / Web preset',
      type: 'select',
      default: 'ig_square',
      wide: true,
      options: Object.entries(SOCIAL_PRESETS).map(([value, p]) => ({
        value,
        label: p.label,
      })),
      visible: (v) => v.mode === 'presets',
    },
    {
      name: 'examPreset',
      label: 'Exam / Document Preset (1-Click)',
      type: 'select',
      default: 'tnpsc_photo',
      wide: true,
      options: Object.entries(EXAM_PRESETS).map(([value, p]) => ({
        value,
        label: p.label,
      })),
      visible: (v) => v.mode === 'exam_passport',
    },
    {
      name: 'cleanPaper',
      label: 'Signature paper cleanup',
      type: 'segmented',
      default: 'auto',
      options: [
        { value: 'auto', label: 'Auto (Boost Signatures)' },
        { value: 'boost', label: 'Clean B&W Contrast' },
        { value: 'off', label: 'Original Color' },
      ],
      visible: (v) => v.mode === 'exam_passport',
    },
    {
      name: 'maxWidth',
      label: 'Max width (px)',
      default: 1200,
      min: 16,
      max: 10000,
      visible: (v) => v.mode === 'bulk_resize',
    },
    {
      name: 'maxHeight',
      label: 'Max height (px)',
      default: 1200,
      min: 16,
      max: 10000,
      visible: (v) => v.mode === 'bulk_resize',
    },
    {
      name: 'lockRatio',
      label: 'Aspect ratio',
      type: 'segmented',
      default: 'yes',
      options: [
        { value: 'yes', label: 'Lock aspect ratio' },
        { value: 'no', label: 'Exact W × H' },
      ],
      visible: (v) => ['dimensions', 'presets'].includes(v.mode || 'dimensions'),
    },
  ],
  action: 'Resize image',
  run: process,
  steps: [
    'Select a resize mode (By Dimensions, By Percentage, Social Presets, or Bulk Resize).',
    'Choose one or multiple images from your device.',
    'Set your target dimensions, percentage, or preset and select Resize image.',
  ],
  faqs: [
    [
      'Is my image uploaded?',
      'Standard images are resized locally in your browser; unsupported formats can fall back to the server processor with automatic temp cleanup.',
    ],
    [
      'How does Lock aspect ratio work?',
      'It keeps your image proportions intact so photos never look stretched.',
    ],
  ],
};
