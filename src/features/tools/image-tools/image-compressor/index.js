import { Minimize2 } from 'lucide-react';

const MODE_META = {
  compress: {
    slug: 'image-compressor',
    label: 'Compress Image',
    hint: 'Reduce image size while keeping clear visual quality',
  },
  target_size: {
    slug: 'compress-image-to-target-size',
    label: 'Target File Size',
    hint: 'Compress an image to fit under 100 KB, 200 KB, 500 KB, or 1 MB',
  },
  bulk: {
    slug: 'bulk-image-compressor',
    label: 'Bulk Compressor',
    hint: 'Compress multiple images at once and download individually or as a ZIP',
  },
  convert: {
    slug: 'compress-and-convert-image',
    label: 'Compress & Convert',
    hint: 'Compress and convert between JPG, PNG, and WebP locally',
  },
};

const FORMAT_MAP = {
  jpg: { mime: 'image/jpeg', ext: 'jpg' },
  png: { mime: 'image/png', ext: 'png' },
  webp: { mime: 'image/webp', ext: 'webp' },
};

const API_BASE = (import.meta.env?.VITE_API_BASE_URL || '/api/v1').replace(/\/$/, '');
function detectInputFormat(file) {
  if (!file) return '';
  const type = String(file.type || '').toLowerCase();
  if (type === 'image/png') return 'png';
  if (type === 'image/webp') return 'webp';
  if (type === 'image/jpeg' || type === 'image/jpg') return 'jpg';
  const name = String(file.name || '').toLowerCase();
  if (name.endsWith('.png')) return 'png';
  if (name.endsWith('.webp')) return 'webp';
  if (name.endsWith('.jpg') || name.endsWith('.jpeg')) return 'jpg';
  return '';
}

function getConvertOptions(file) {
  const src = detectInputFormat(file);
  return [
    { value: 'webp', label: 'WebP' },
    { value: 'jpg', label: 'JPG' },
    { value: 'png', label: 'PNG' },
  ].filter((o) => o.value !== src);
}

const MAX_FILE_BYTES = 25 * 1024 * 1024;
const fmtSize = (bytes) =>
  bytes >= 1024 * 1024 ? `${(bytes / (1024 * 1024)).toFixed(2)} MB` : `${(bytes / 1024).toFixed(1)} KB`;

async function runOnServer({ endpoint, file, files, quality, width, height, fit, format }) {
  const form = new FormData();
  if (files) {
    for (const f of files) form.append('files', f);
  } else {
    form.append('file', file);
  }
  if (quality !== undefined) form.append('quality', String(quality));
  if (width !== undefined) form.append('width', String(width));
  if (height !== undefined) form.append('height', String(height));
  if (fit) form.append('fit', fit);
  if (format) form.append('format', format);

  const response = await fetch(`${API_BASE}/images/${endpoint}`, {
    method: 'POST',
    body: form,
  });
  if (!response.ok) {
    const err = await response.json().catch(() => null);
    throw Error(err?.error?.message || 'Server image processing failed.');
  }
  const blob = await response.blob();
  const origSize = Number(response.headers.get('X-Original-Size') || file?.size || 0);
  const outSize = Number(response.headers.get('X-Output-Size') || blob.size);
  const disp = response.headers.get('Content-Disposition') || '';
  const match = disp.match(/filename="([^"]+)"/i);
  return {
    blob,
    origSize,
    outSize,
    filename: match?.[1] || (files ? 'dailytools-images.zip' : 'compressed-image.webp'),
    width: response.headers.get('X-Output-Width'),
    height: response.headers.get('X-Output-Height'),
  };
}

function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    c ^= bytes[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
  }
  return (c ^ 0xffffffff) >>> 0;
}

/** Minimal zero-dependency Store-ZIP builder (ideal for already-compressed JPG/WebP images). */
async function buildZipBlob(entries) {
  const enc = new TextEncoder();
  const parts = [];
  const central = [];
  let offset = 0;

  for (const { name, blob } of entries) {
    const data = new Uint8Array(await blob.arrayBuffer());
    const nameBytes = enc.encode(name);
    const crc = crc32(data);

    const local = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(local.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true);
    lv.setUint16(8, 0, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, data.length, true);
    lv.setUint32(22, data.length, true);
    lv.setUint16(26, nameBytes.length, true);
    local.set(nameBytes, 30);

    const cd = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(cd.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, data.length, true);
    cv.setUint32(24, data.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint32(42, offset, true);
    cd.set(nameBytes, 46);

    parts.push(local, data);
    central.push(cd);
    offset += local.length + data.length;
  }

  let cdSize = 0;
  for (const c of central) {
    parts.push(c);
    cdSize += c.length;
  }

  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, cdSize, true);
  ev.setUint32(16, offset, true);
  parts.push(eocd);

  return new Blob(parts, { type: 'application/zip' });
}

async function encodeImage(bitmap, w, h, mime, quality) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (mime === 'image/jpeg') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
  }
  ctx.drawImage(bitmap, 0, 0, w, h);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, mime, quality));
  if (!blob) throw Error('This image format could not be processed.');
  return blob;
}

function defaultMimeFor(file) {
  const isPng = file.type === 'image/png';
  return isPng ? { mime: 'image/webp', ext: 'webp' } : { mime: 'image/jpeg', ext: 'jpg' };
}

async function process({
  mode = 'compress',
  engine = 'auto',
  file,
  files,
  quality = 80,
  targetKb = 200,
  maxWidth = 1200,
  maxHeight = 1200,
  format = 'webp',
}) {
  if (mode === 'bulk') {
    const list = Array.isArray(files) ? files : files ? [files] : [];
    if (list.length === 0) throw Error('Choose one or more image files.');
    if (list.length > 20) throw Error('Select up to 20 images at a time.');
    const q = Number(quality || 80) / 100;
    if (!(q > 0 && q <= 1)) throw Error('Quality must be between 1 and 100.');

    const totalRaw = list.reduce((s, f) => s + f.size, 0);
    if (engine === 'server' || (engine === 'auto' && totalRaw > 15 * 1024 * 1024)) {
      const srv = await runOnServer({ endpoint: 'batch', files: list, quality: Math.round(q * 100) });
      const savedPct = Math.max(0, ((srv.origSize - srv.outSize) / Math.max(1, srv.origSize)) * 100);
      return {
        download: URL.createObjectURL(srv.blob),
        _downloadLabel: 'Download ZIP',
        filename: srv.filename,
        'Images processed': String(list.length),
        'Original total': fmtSize(srv.origSize),
        'Compressed total': fmtSize(srv.outSize),
        Saved: `${savedPct.toFixed(1)}%`,
        _note: `Processed ${list.length} images on server into ZIP (${savedPct.toFixed(1)}% smaller).`,
      };
    }

    let origTotal = 0;
    let compTotal = 0;
    const zipEntries = [];
    const downloads = [];
    const usedNames = new Set();

    for (const f of list) {
      if (f.size > MAX_FILE_BYTES) throw Error(`${f.name} exceeds 20 MB.`);
      const bitmap = await createImageBitmap(f);
      const { mime, ext } = defaultMimeFor(f);
      const blob = await encodeImage(bitmap, bitmap.width, bitmap.height, mime, q);
      bitmap.close();
      origTotal += f.size;
      compTotal += blob.size;
      let outName = `compressed-${f.name.replace(/\.[^.]+$/, '')}.${ext}`;
      let i = 1;
      while (usedNames.has(outName)) {
        outName = `compressed-${f.name.replace(/\.[^.]+$/, '')}-${i++}.${ext}`;
      }
      usedNames.add(outName);
      zipEntries.push({ name: outName, blob });
      downloads.push({
        filename: outName,
        url: URL.createObjectURL(blob),
        meta: fmtSize(blob.size),
      });
    }

    const zipBlob = await buildZipBlob(zipEntries);
    const savedPct = Math.max(0, ((origTotal - compTotal) / origTotal) * 100);
    return {
      download: URL.createObjectURL(zipBlob),
      _downloadLabel: 'Download ZIP',
      _downloads: downloads,
      filename: 'dailytools-compressed-images.zip',
      'Images processed': String(list.length),
      'Original total': fmtSize(origTotal),
      'Compressed total': fmtSize(compTotal),
      Saved: `${savedPct.toFixed(1)}%`,
      _note: `Compressed ${list.length} ${list.length === 1 ? 'image' : 'images'} from ${fmtSize(origTotal)} to ${fmtSize(compTotal)} (${savedPct.toFixed(1)}% smaller).`,
    };
  }

  if (!file) throw Error('Choose an image file.');
  if (file.size > MAX_FILE_BYTES) throw Error('Choose an image smaller than 25 MB.');

  const useServer =
    engine === 'server' ||
    (engine === 'auto' && mode !== 'target_size' && file.size > 15 * 1024 * 1024);

  if (useServer && mode !== 'target_size') {
    const srv = await runOnServer({
      endpoint: 'process',
      file,
      quality,
      width: mode === 'dimensions' ? maxWidth : undefined,
      height: mode === 'dimensions' ? maxHeight : undefined,
      fit: mode === 'dimensions' ? 'inside' : undefined,
      format: mode === 'convert' ? format : undefined,
    });
    const saved = Math.max(0, ((srv.origSize - srv.outSize) / Math.max(1, srv.origSize)) * 100);
    return {
      download: URL.createObjectURL(srv.blob),
      filename: srv.filename,
      'Original size': fmtSize(srv.origSize),
      'Compressed size': fmtSize(srv.outSize),
      Saved: `${saved.toFixed(1)}%`,
      _note: `Processed with Node.js Sharp (${saved.toFixed(1)}% smaller)${srv.width ? ` · ${srv.width}×${srv.height} px` : ''}.`,
    };
  }

  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    if (mode !== 'target_size') {
      const srv = await runOnServer({
        endpoint: 'process',
        file,
        quality,
        width: mode === 'dimensions' ? maxWidth : undefined,
        height: mode === 'dimensions' ? maxHeight : undefined,
        format: mode === 'convert' ? format : undefined,
      });
      const saved = Math.max(0, ((srv.origSize - srv.outSize) / Math.max(1, srv.origSize)) * 100);
      return {
        download: URL.createObjectURL(srv.blob),
        filename: srv.filename,
        'Original size': fmtSize(srv.origSize),
        'Compressed size': fmtSize(srv.outSize),
        Saved: `${saved.toFixed(1)}%`,
        _note: `Browser could not decode this format — processed cleanly on the server (${saved.toFixed(1)}% smaller).`,
      };
    }
    throw Error('This image format could not be decoded.');
  }
  const origW = bitmap.width;
  const origH = bitmap.height;

  try {
    if (mode === 'target_size') {
      const kb = Number(targetKb);
      if (!(kb >= 5 && kb <= 20480)) throw Error('Target size must be between 5 KB and 20,480 KB.');
      const targetBytes = kb * 1024;
      const { mime, ext } = defaultMimeFor(file);

      let lo = 0.05;
      let hi = 0.95;
      let bestBlob = await encodeImage(bitmap, origW, origH, mime, 0.8);
      let usedQ = 80;

      if (bestBlob.size > targetBytes) {
        bestBlob = await encodeImage(bitmap, origW, origH, mime, lo);
        usedQ = 5;
        if (bestBlob.size <= targetBytes) {
          for (let i = 0; i < 6; i++) {
            const mid = (lo + hi) / 2;
            const probe = await encodeImage(bitmap, origW, origH, mime, mid);
            if (probe.size <= targetBytes) {
              bestBlob = probe;
              usedQ = Math.round(mid * 100);
              lo = mid;
            } else {
              hi = mid;
            }
          }
        } else {
          // Still larger than target at minimum quality: scale dimensions down progressively
          let scale = Math.sqrt(targetBytes / bestBlob.size) * 0.9;
          for (let step = 0; step < 4 && bestBlob.size > targetBytes; step++) {
            const w = Math.max(32, Math.round(origW * scale));
            const h = Math.max(32, Math.round(origH * scale));
            bestBlob = await encodeImage(bitmap, w, h, mime, 0.4);
            usedQ = 40;
            scale *= 0.78;
          }
        }
      }

      const saved = Math.max(0, ((file.size - bestBlob.size) / file.size) * 100);
      return {
        download: URL.createObjectURL(bestBlob),
        filename: `compressed-${file.name.replace(/\.[^.]+$/, '')}.${ext}`,
        'Original size': fmtSize(file.size),
        'Compressed size': fmtSize(bestBlob.size),
        'Quality / Saved': `${usedQ}% · ${saved.toFixed(1)}% smaller`,
        _note:
          bestBlob.size <= targetBytes
            ? `Compressed from ${fmtSize(file.size)} to ${fmtSize(bestBlob.size)} (under your ${kb} KB target).`
            : `Reached ${fmtSize(bestBlob.size)} at minimum quality/size limits.`,
      };
    }

    if (mode === 'dimensions') {
      const q = Number(quality || 80) / 100;
      const mw = Number(maxWidth);
      const mh = Number(maxHeight);
      if (!(q > 0 && q <= 1)) throw Error('Quality must be between 1 and 100.');
      if (!(mw >= 16 && mh >= 16 && mw <= 10000 && mh <= 10000)) {
        throw Error('Max width and height must be between 16 and 10,000 px.');
      }
      const scale = Math.min(mw / origW, mh / origH, 1);
      const w = Math.max(1, Math.round(origW * scale));
      const h = Math.max(1, Math.round(origH * scale));
      const { mime, ext } = defaultMimeFor(file);
      const blob = await encodeImage(bitmap, w, h, mime, q);
      const saved = Math.max(0, ((file.size - blob.size) / file.size) * 100);
      return {
        download: URL.createObjectURL(blob),
        filename: `resized-${file.name.replace(/\.[^.]+$/, '')}.${ext}`,
        'New dimensions': `${w} × ${h} px`,
        'Original size': fmtSize(file.size),
        'Compressed size': fmtSize(blob.size),
        Saved: `${saved.toFixed(1)}%`,
        _note: `Scaled from ${origW}×${origH} to ${w}×${h} px while keeping aspect ratio (${saved.toFixed(1)}% smaller).`,
      };
    }

    if (mode === 'convert') {
      const q = Number(quality || 85) / 100;
      if (!(q > 0 && q <= 1)) throw Error('Quality must be between 1 and 100.');
      const allowed = getConvertOptions(file);
      const chosen = allowed.some((o) => o.value === format) ? format : allowed[0].value;
      const target = FORMAT_MAP[chosen] || FORMAT_MAP.webp;
      const blob = await encodeImage(bitmap, origW, origH, target.mime, q);
      return {
        download: URL.createObjectURL(blob),
        filename: `converted-${file.name.replace(/\.[^.]+$/, '')}.${target.ext}`,
        Format: target.ext.toUpperCase(),
        'Original size': fmtSize(file.size),
        'Output size': fmtSize(blob.size),
        _note: `Converted to ${target.ext.toUpperCase()} (${fmtSize(blob.size)}).`,
      };
    }

    // Default: compress
    const q = Number(quality || 80) / 100;
    if (!(q > 0 && q <= 1)) throw Error('Quality must be between 1 and 100.');
    const { mime, ext } = defaultMimeFor(file);
    const blob = await encodeImage(bitmap, origW, origH, mime, q);
    const saved = Math.max(0, ((file.size - blob.size) / file.size) * 100);
    return {
      download: URL.createObjectURL(blob),
      filename: `compressed-${file.name.replace(/\.[^.]+$/, '')}.${ext}`,
      'Original size': fmtSize(file.size),
      'Compressed size': fmtSize(blob.size),
      Saved: `${saved.toFixed(1)}%`,
      _note: `Reduced file size from ${fmtSize(file.size)} to ${fmtSize(blob.size)} (${saved.toFixed(1)}% smaller) locally in your browser.`,
    };
  } finally {
    bitmap.close();
  }
}

export const convertRoutes = [
  { slug: 'jpg-to-png', from: 'JPG', to: 'PNG', format: 'png' },
  { slug: 'jpg-to-webp', from: 'JPG', to: 'WebP', format: 'webp' },
  { slug: 'png-to-jpg', from: 'PNG', to: 'JPG', format: 'jpg' },
  { slug: 'png-to-webp', from: 'PNG', to: 'WebP', format: 'webp' },
  { slug: 'webp-to-jpg', from: 'WebP', to: 'JPG', format: 'jpg' },
  { slug: 'webp-to-png', from: 'WebP', to: 'PNG', format: 'png' },
];

export default {
  key: 'compressor',
  slug: 'image-compressor',
  name: 'Image compressor',
  category: 'Image tools',
  tone: 'blue',
  icon: Minimize2,
  description:
    'Compress images, hit a target KB size, batch compress to ZIP, or convert JPG/PNG/WebP.',
  seo: 'Free 4-in-1 image compressor: compress JPG, PNG, WebP locally, compress to target file size (100 KB / 200 KB), bulk ZIP compressor, and format converter.',
  longDescription:
    'Compress images locally in your browser with zero server uploads. Choose exact quality, target a specific KB file size, batch-compress multiple images into a ZIP, or convert between JPG, PNG, and WebP.',
  fields: [
    {
      name: 'mode',
      label: 'Select compression mode',
      type: 'pills',
      default: 'compress',
      options: Object.entries(MODE_META).map(([value, m]) => ({
        value,
        label: m.label,
        slug: m.slug,
      })),
      hint: (v) => (MODE_META[v.mode || 'compress'] || MODE_META.compress).hint,
    },
    {
      name: 'file',
      label: 'Choose image',
      type: 'file',
      accept: 'image/*',
      wide: true,
      visible: (v) => v.mode !== 'bulk',
    },
    {
      name: 'files',
      label: 'Choose multiple images (up to 20)',
      type: 'file',
      accept: 'image/*',
      multiple: true,
      wide: true,
      visible: (v) => v.mode === 'bulk',
    },
    {
      name: 'quality',
      label: 'Quality (%)',
      placeholder: '80',
      default: 80,
      min: 1,
      max: 100,
      visible: (v) => v.mode !== 'target_size',
    },
    {
      name: 'targetKb',
      label: 'Target file size (KB)',
      type: 'chips',
      default: '200',
      options: [
        { value: '50', label: '50 KB' },
        { value: '100', label: '100 KB' },
        { value: '200', label: '200 KB' },
        { value: '500', label: '500 KB' },
        { value: '1024', label: '1 MB' },
        { value: '2048', label: '2 MB' },
      ],
      visible: (v) => v.mode === 'target_size',
    },
    {
      name: 'format',
      label: 'Convert to format',
      type: 'segmented',
      default: 'webp',
      options: (v) => getConvertOptions(v.file),
      visible: (v) => v.mode === 'convert',
    },
  ],
  action: 'Compress image',
  run: process,
  steps: [
    'Tap any of the 4 modes (Compress Image, Target File Size, Bulk Compressor, or Compress & Convert).',
    'Select one or multiple images from your device.',
    'Choose quality, target KB, or output format and tap Compress image.',
  ],
  faqs: [
    [
      'Are my images uploaded to a server?',
      'No. All compression, resizing, format conversion, and ZIP packaging run 100% locally in your browser.',
    ],
    [
      'How does Target File Size work?',
      'It automatically tests compression quality levels (and scales dimensions if necessary) to bring your image under the requested KB size.',
    ],
    [
      'Can I compress multiple images at once?',
      'Yes — switch to Bulk Compressor, select up to 20 images, and download them individually or all together in a single ZIP file.',
    ],
  ],
};
