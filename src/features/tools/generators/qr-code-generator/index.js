import { QrCode } from 'lucide-react';
import QRCode from 'qrcode';

const MODE_META = {
  url: {
    slug: 'qr-code-generator',
    label: 'URL',
    hint: 'Generate a scannable QR code for any website or landing page',
  },
  contact: {
    slug: 'contact-qr-code-generator',
    label: 'Contact',
    hint: 'Save a vCard with name, phone, email, company, and address',
  },
  wifi: {
    slug: 'wifi-qr-code-generator',
    label: 'Wi-Fi',
    hint: 'Let guests join your Wi-Fi network by scanning the QR code',
  },
  upi: {
    slug: 'upi-qr-code-generator',
    label: 'UPI Pay',
    hint: 'Generate a GPay / PhonePe / Paytm UPI Payment QR code with optional amount',
  },
  whatsapp: {
    slug: 'whatsapp-qr-code-generator',
    label: 'WhatsApp',
    hint: 'Open a direct WhatsApp chat with an optional pre-filled message',
  },
  text: {
    slug: 'text-qr-code-generator',
    label: 'Text',
    hint: 'Convert plain text, notes, or coupon codes into a QR code',
  },
  email: {
    slug: 'email-qr-code-generator',
    label: 'Email',
    hint: 'Open an email draft with recipient, subject, and message pre-filled',
  },
  phone: {
    slug: 'phone-qr-code-generator',
    label: 'Phone',
    hint: 'Tap-to-call QR code for any phone number',
  },
  sms: {
    slug: 'sms-qr-code-generator',
    label: 'SMS',
    hint: 'Open a pre-filled text message to a phone number',
  },
  location: {
    slug: 'location-qr-code-generator',
    label: 'Location',
    hint: 'Share GPS coordinates (latitude & longitude) on maps',
  },
};

const escapeWifi = (s = '') => String(s).replace(/([\\;,:"])/g, '\\$1');

export function buildQrPayload({
  mode = 'url',
  text = '',
  fullName = '',
  phone = '',
  email = '',
  company = '',
  address = '',
  ssid = '',
  wifiPass = '',
  wifiAuth = 'WPA',
  upiId = '',
  payeeName = '',
  upiAmount = '',
  subject = '',
  body = '',
  lat = '',
  lng = '',
}) {
  switch (mode) {
    case 'url':
    case 'text': {
      const clean = String(text || '').trim();
      if (!clean) throw Error(mode === 'url' ? 'Enter a website URL.' : 'Enter text or a URL.');
      return clean;
    }
    case 'contact': {
      if (!fullName.trim() && !phone.trim() && !email.trim()) {
        throw Error('Enter at least a name, phone number, or email.');
      }
      const lines = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        fullName.trim() ? `FN:${fullName.trim()}` : '',
        company.trim() ? `ORG:${company.trim()}` : '',
        phone.trim() ? `TEL:${phone.trim()}` : '',
        email.trim() ? `EMAIL:${email.trim()}` : '',
        address.trim() ? `ADR:;;${address.trim().replace(/\n/g, ' ')};;;;` : '',
        'END:VCARD',
      ].filter(Boolean);
      return lines.join('\n');
    }
    case 'wifi': {
      if (!ssid.trim()) throw Error('Enter the Wi-Fi network name (SSID).');
      const auth = wifiAuth === 'nopass' ? 'nopass' : wifiAuth || 'WPA';
      const passPart = auth === 'nopass' ? '' : `P:${escapeWifi(wifiPass)};`;
      return `WIFI:T:${auth};S:${escapeWifi(ssid.trim())};${passPart};`;
    }
    case 'upi': {
      const pa = upiId.trim();
      if (!pa || !pa.includes('@')) throw Error('Enter a valid UPI ID (e.g. name@okicici).');
      const params = new URLSearchParams({ pa, cu: 'INR' });
      if (payeeName.trim()) params.set('pn', payeeName.trim());
      const amt = Number(upiAmount);
      if (String(upiAmount).trim()) {
        if (!(amt > 0)) throw Error('Enter a valid positive amount in INR.');
        params.set('am', amt.toFixed(2));
      }
      return `upi://pay?${params.toString()}`;
    }
    case 'whatsapp': {
      const digits = phone.replace(/[^0-9]/g, '');
      if (digits.length < 8) {
        throw Error('Enter a WhatsApp number with country code (e.g. 919876543210).');
      }
      const msg = body.trim();
      return `https://wa.me/${digits}${msg ? `?text=${encodeURIComponent(msg)}` : ''}`;
    }
    case 'email': {
      if (!email.trim()) throw Error('Enter a recipient email address.');
      const params = new URLSearchParams();
      if (subject.trim()) params.set('subject', subject.trim());
      if (body.trim()) params.set('body', body.trim());
      const qs = params.toString();
      return `mailto:${email.trim()}${qs ? `?${qs}` : ''}`;
    }
    case 'phone': {
      const clean = phone.trim().replace(/\s+/g, '');
      if (!clean) throw Error('Enter a phone number.');
      return `tel:${clean}`;
    }
    case 'sms': {
      const clean = phone.trim().replace(/\s+/g, '');
      if (!clean) throw Error('Enter a phone number.');
      return `SMSTO:${clean}:${body.trim()}`;
    }
    case 'location': {
      const la = Number(lat);
      const lo = Number(lng);
      if (!String(lat).trim() || !String(lng).trim() || !Number.isFinite(la) || !Number.isFinite(lo)) {
        throw Error('Enter valid latitude and longitude coordinates.');
      }
      if (la < -90 || la > 90 || lo < -180 || lo > 180) {
        throw Error('Latitude must be −90..90 and longitude −180..180.');
      }
      return `geo:${la},${lo}`;
    }
    default:
      throw Error('Choose a valid QR code mode.');
  }
}

async function renderQrWithLogo({ payload, size, margin, ecl, fgColor, bgColor, logo, format }) {
  const opts = {
    width: size,
    margin,
    errorCorrectionLevel: ecl,
    color: { dark: fgColor, light: bgColor },
  };

  if (format === 'svg') {
    let svg = await QRCode.toString(payload, { ...opts, type: 'svg' });
    if (logo && typeof FileReader !== 'undefined') {
      const logoDataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(logo);
      });
      const box = Math.round(size * 0.22);
      const pos = Math.round((size - box) / 2);
      const pad = Math.round(box * 0.14);
      const inject = `<rect x="${pos - pad}" y="${pos - pad}" width="${box + pad * 2}" height="${box + pad * 2}" rx="8" fill="${bgColor}"/><image href="${logoDataUrl}" x="${pos}" y="${pos}" width="${box}" height="${box}" preserveAspectRatio="xMidYMid meet"/>`;
      svg = svg.replace('</svg>', `${inject}</svg>`);
    }
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    return { url: URL.createObjectURL(blob), ext: 'svg' };
  }

  // Browser canvas rendering (supports optional center logo + PNG/JPG export)
  if (typeof document !== 'undefined' && (logo || format === 'jpg')) {
    const canvas = document.createElement('canvas');
    await QRCode.toCanvas(canvas, payload, opts);
    if (logo) {
      const bitmap = await createImageBitmap(logo);
      const ctx = canvas.getContext('2d');
      const box = Math.round(canvas.width * 0.22);
      const pad = Math.round(box * 0.14);
      const x = Math.round((canvas.width - box) / 2);
      const y = Math.round((canvas.height - box) / 2);
      ctx.fillStyle = bgColor;
      ctx.beginPath();
      ctx.roundRect?.(x - pad, y - pad, box + pad * 2, box + pad * 2, 10);
      if (!ctx.roundRect) ctx.rect(x - pad, y - pad, box + pad * 2, box + pad * 2);
      ctx.fill();
      ctx.drawImage(bitmap, x, y, box, box);
      bitmap.close();
    }
    const mime = format === 'jpg' ? 'image/jpeg' : 'image/png';
    const dataUrl = canvas.toDataURL(mime, 0.94);
    return { url: dataUrl, ext: format === 'jpg' ? 'jpg' : 'png' };
  }

  const dataUrl = await QRCode.toDataURL(payload, opts);
  return { url: dataUrl, ext: 'png' };
}

export default {
  key: 'qr',
  slug: 'qr-code-generator',
  name: 'QR code generator',
  category: 'Generators',
  tone: 'purple',
  icon: QrCode,
  description:
    'Create custom QR codes for URLs, Contacts (vCard), Wi-Fi, Text, Email, Phone, SMS, and Location with colors & logo.',
  seo: 'Free 8-in-1 QR code generator with custom colors, logo upload, size (128–1024 px), error correction, and PNG/SVG/JPG download.',
  longDescription:
    'Generate custom QR codes for websites, Wi-Fi networks, vCard contacts, emails, phone numbers, SMS, and GPS locations — with custom colors, error correction, center logo upload, and PNG, SVG, or JPG export.',
  livePreview: true,
  stepsFlow: ['1. Details', '2. Colors', '3. Margin', '4. Logo', '5. Export'],
  fields: [
    {
      name: 'mode',
      step: 1,
      label: 'Select QR code type',
      type: 'pills',
      default: 'url',
      options: Object.entries(MODE_META).map(([value, m]) => ({
        value,
        label: m.label,
        slug: m.slug,
      })),
      hint: (v) => (MODE_META[v.mode || 'url'] || MODE_META.url).hint,
    },
    {
      name: 'text',
      step: 1,
      label: (v) => (v.mode === 'text' ? 'Your text or message' : 'Website URL'),
      type: 'textarea',
      wide: true,
      placeholder: (v) => (v.mode === 'text' ? 'Enter any note or message…' : 'https://example.com'),
      visible: (v) => !v.mode || v.mode === 'url' || v.mode === 'text',
    },
    {
      name: 'fullName',
      step: 1,
      label: 'Full name',
      placeholder: 'e.g. Priya Sharma',
      visible: (v) => v.mode === 'contact',
    },
    {
      name: 'company',
      step: 1,
      label: 'Company',
      placeholder: 'e.g. DailyTools Hub',
      required: false,
      visible: (v) => v.mode === 'contact',
    },
    {
      name: 'phone',
      step: 1,
      label: (v) => (v.mode === 'whatsapp' ? 'WhatsApp number (with country code)' : 'Phone number'),
      type: 'tel',
      placeholder: 'e.g. +91 9876543210',
      required: (v) => v.mode !== 'contact',
      visible: (v) =>
        v.mode === 'contact' || v.mode === 'phone' || v.mode === 'sms' || v.mode === 'whatsapp',
    },
    {
      name: 'upiId',
      step: 1,
      label: 'UPI ID',
      type: 'text',
      placeholder: 'e.g. storename@okicici',
      visible: (v) => v.mode === 'upi',
    },
    {
      name: 'payeeName',
      step: 1,
      label: 'Payee / Business name',
      type: 'text',
      placeholder: 'e.g. Sri Murugan Stores',
      required: false,
      visible: (v) => v.mode === 'upi',
    },
    {
      name: 'upiAmount',
      step: 1,
      label: 'Amount in ₹ (optional)',
      placeholder: 'Leave blank for any amount',
      min: 1,
      required: false,
      wide: true,
      visible: (v) => v.mode === 'upi',
    },
    {
      name: 'email',
      step: 1,
      label: (v) => (v.mode === 'email' ? 'Recipient email' : 'Email address'),
      type: 'email',
      placeholder: 'e.g. hello@example.com',
      required: (v) => v.mode !== 'contact',
      visible: (v) => v.mode === 'contact' || v.mode === 'email',
    },
    {
      name: 'address',
      step: 1,
      label: 'Address',
      type: 'text',
      placeholder: 'City, Country',
      required: false,
      wide: true,
      visible: (v) => v.mode === 'contact',
    },
    {
      name: 'ssid',
      step: 1,
      label: 'Wi-Fi network name (SSID)',
      type: 'text',
      placeholder: 'e.g. HomeFiber_5G',
      visible: (v) => v.mode === 'wifi',
    },
    {
      name: 'wifiPass',
      step: 1,
      label: 'Wi-Fi password',
      type: 'text',
      placeholder: 'Enter password (leave blank if Open)',
      required: false,
      visible: (v) => v.mode === 'wifi' && v.wifiAuth !== 'nopass',
    },
    {
      name: 'wifiAuth',
      step: 1,
      label: 'Security',
      type: 'segmented',
      default: 'WPA',
      visible: (v) => v.mode === 'wifi',
      options: [
        { value: 'WPA', label: 'WPA/WPA2' },
        { value: 'WEP', label: 'WEP' },
        { value: 'nopass', label: 'None (Open)' },
      ],
    },
    {
      name: 'subject',
      step: 1,
      label: 'Email subject',
      type: 'text',
      placeholder: 'e.g. Inquiry',
      required: false,
      wide: true,
      visible: (v) => v.mode === 'email',
    },
    {
      name: 'body',
      step: 1,
      label: (v) =>
        v.mode === 'sms'
          ? 'SMS message'
          : v.mode === 'whatsapp'
            ? 'Pre-filled message (optional)'
            : 'Email message',
      type: 'textarea',
      wide: true,
      placeholder: 'Write your pre-filled message…',
      required: false,
      visible: (v) => v.mode === 'email' || v.mode === 'sms' || v.mode === 'whatsapp',
    },
    {
      name: 'lat',
      step: 1,
      label: 'Latitude',
      placeholder: 'e.g. 13.0827',
      visible: (v) => v.mode === 'location',
    },
    {
      name: 'lng',
      step: 1,
      label: 'Longitude',
      placeholder: 'e.g. 80.2707',
      visible: (v) => v.mode === 'location',
    },
    {
      name: 'fgColor',
      step: 2,
      label: 'Foreground',
      type: 'color',
      default: '#0f172a',
    },
    {
      name: 'bgColor',
      step: 2,
      label: 'Background',
      type: 'color',
      default: '#ffffff',
    },
    {
      name: 'ecl',
      step: 3,
      label: 'Error correction',
      type: 'segmented',
      default: 'M',
      options: [
        { value: 'L', label: 'L (7%)' },
        { value: 'M', label: 'M (15%)' },
        { value: 'Q', label: 'Q (25%)' },
        { value: 'H', label: 'H (30%)' },
      ],
    },
    {
      name: 'margin',
      step: 3,
      label: 'Margin (quiet zone)',
      type: 'segmented',
      default: '2',
      options: [
        { value: '0', label: '0' },
        { value: '1', label: '1' },
        { value: '2', label: '2' },
        { value: '4', label: '4' },
      ],
    },
    {
      name: 'logo',
      step: 4,
      label: 'Center logo (optional)',
      type: 'file',
      accept: 'image/*',
      required: false,
      wide: true,
    },
    {
      name: 'size',
      step: [4, 5],
      label: 'QR size (px)',
      type: 'segmented',
      default: '512',
      options: [
        { value: '128', label: '128 px' },
        { value: '256', label: '256 px' },
        { value: '512', label: '512 px' },
        { value: '1024', label: '1024 px' },
      ],
    },
    {
      name: 'format',
      step: 5,
      label: 'Download format',
      type: 'segmented',
      default: 'png',
      options: [
        { value: 'png', label: 'PNG' },
        { value: 'svg', label: 'SVG' },
        { value: 'jpg', label: 'JPG' },
      ],
    },
  ],
  action: 'Generate QR code',
  run: async (params) => {
    const payload = buildQrPayload(params);
    if (payload.length > 2000) throw Error('Keep the QR content under 2,000 characters.');
    const size = Number(params.size || 320);
    const margin = Number(params.margin ?? 2);
    const fgColor = /^#[0-9a-f]{6}$/i.test(params.fgColor || '') ? params.fgColor : '#000000';
    const bgColor = /^#[0-9a-f]{6}$/i.test(params.bgColor || '') ? params.bgColor : '#ffffff';
    const ecl = params.logo ? 'H' : params.ecl || 'M';
    const format = params.format || 'png';

    const { url, ext } = await renderQrWithLogo({
      payload,
      size,
      margin,
      ecl,
      fgColor,
      bgColor,
      logo: params.logo,
      format,
    });

    return {
      download: url,
      filename: `dailytools-qr-code.${ext}`,
      'QR code': 'Ready to download',
      Size: `${size} × ${size} px`,
      Format: ext.toUpperCase(),
      'Error correction': params.logo ? 'H (auto for logo)' : ecl,
      _note: `Encoded ${payload.length} characters into a ${size}×${size} px ${ext.toUpperCase()} QR code.`,
    };
  },
  steps: [
    'Select a QR code type (URL, Contact, Wi-Fi, Text, Email, Phone, SMS, or Location).',
    'Fill in the details and customize size, colors, margin, error correction, or upload a center logo.',
    'Select Generate QR code and download as PNG, SVG, or JPG.',
  ],
  faqs: [
    [
      'Which error correction level should I use with a logo?',
      'High (H) is recommended when adding a center logo — our generator automatically upgrades error correction to H when a logo is uploaded.',
    ],
    [
      'Is my Wi-Fi password or contact info sent to any server?',
      'No. Your QR code is generated 100% locally in your browser.',
    ],
    [
      'Which download format is best?',
      'SVG is ideal for print and scaling to any size; PNG works best for digital sharing; JPG is compact for documents.',
    ],
  ],
};
