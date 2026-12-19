import { describe, it, expect } from 'vitest';
import { toolList, toolModeLinks } from './toolRegistry.js';
import { EXAM_PRESETS, padJpegToMinBytes } from './image-tools/image-resizer/index.js';
import { buildQrPayload } from './generators/qr-code-generator/index.js';
const get = (key) => toolList.find((tool) => tool.key === key);
describe('DailyTools catalog', () => {
  it('registers 15 unique tool routes', () => {
    expect(toolList).toHaveLength(15);
    expect(new Set(toolList.map((t) => t.slug)).size).toBe(15);
  });
  it('calculates all 8 percentage modes', () => {
    const pct = get('percentage');
    expect(pct.run({ amount: 20, value: 500 }).Result).toBe('100');
    expect(pct.run({ mode: 'is_what_pct', amount: 50, value: 200 }).Result).toBe('25.00%');
    expect(pct.run({ mode: 'increase', amount: 100, value: 150 }).Result).toBe('50.00% increase');
    expect(pct.run({ mode: 'decrease', amount: 200, value: 150 }).Result).toBe('25.00% decrease');
    expect(pct.run({ mode: 'change', amount: 120, value: 150 }).Result).toBe('+25.00% change');

    const origInc = pct.run({ mode: 'original', amount: 520, value: 20, direction: 'add' });
    expect(origInc['Original Value (before increase)']).toBe('433.33');
    expect(origInc._precise['Original Value (before increase)']).toBe('433.3333');
    expect(origInc.Formula).toBe('520 ÷ 1.2 = 433.33');

    const origDec = pct.run({ mode: 'original', amount: 400, value: 20, direction: 'sub' });
    expect(origDec['Original Value (before decrease)']).toBe('500');
    expect(origDec['Decrease amount']).toBe('−100');

    expect(pct.run({ mode: 'add_sub', amount: 500, value: 10, direction: 'add' }).Result).toBe('550');
    expect(pct.run({ mode: 'add_sub', amount: 500, value: 10, direction: 'sub' }).Result).toBe('450');
    expect(pct.run({ mode: 'difference', amount: 100, value: 120 }).Result).toBe('18.18% difference');
    expect(() => pct.run({ mode: 'original', amount: 100, value: 100, direction: 'sub' })).toThrow();
    expect(() => pct.run({ mode: 'original', amount: 100, value: 120, direction: 'sub' })).toThrow();
  });
  it('calculates all 6 age modes and loan EMI', () => {
    const age = get('age');
    expect(age.run({ mode: 'age_on', birth: '2000-01-01', at: '2020-01-02' })['Exact age']).toBe(
      '20 years, 0 months, 1 day',
    );
    expect(age.run({ mode: 'age_now', birth: '2000-01-01', today: '2026-01-01' })['Exact age']).toBe(
      '26 years, 0 months, 0 days',
    );
    expect(
      age.run({ mode: 'next_birthday', birth: '1995-08-15', today: '2026-07-01' })['Next birthday'],
    ).toBe('In 45 days');
    expect(
      age.run({ mode: 'days_between', birth: '2000-01-01', secondBirth: '2026-01-01' })[
        'Total days'
      ],
    ).toBe('9,497');
    expect(age.run({ mode: 'breakdown', birth: '2025-12-01', today: '2026-01-01' })['Total days']).toBe(
      '31',
    );
    expect(
      age.run({ mode: 'birth_year', ageYears: 30, birthdayPassed: 'yes', today: '2026-12-19' })[
        'Estimated birth year'
      ],
    ).toBe('1996');
    expect(
      age.run({ mode: 'birth_year', ageYears: 30, birthdayPassed: 'no', today: '2026-01-10' })[
        'Estimated birth year'
      ],
    ).toBe('1995');
    expect(get('emi').run({ principal: 1200, rate: 0, years: 1 })['Monthly EMI']).toBe('100.00');
    expect(
      get('emi').run({ mode: 'loan_amount', emi: 1200, rate: 0, years: 1 })['Maximum loan amount'],
    ).toBe('14,400.00');
    expect(
      get('emi').run({ mode: 'tenure', principal: 12000, rate: 0, emi: 1000 })['Loan tenure'],
    ).toContain('1 year');
    expect(
      get('emi').run({ mode: 'interest_rate', principal: 12000, emi: 1000, years: 1 })[
        'Annual interest rate'
      ],
    ).toBe('0.00%');
    expect(
      Number(
        get('emi')
          .run({ mode: 'prepayment', principal: 100000, rate: 10, years: 5, extra: 20000 })
          ['Interest saved'].replace(/,/g, ''),
      ),
    ).toBeGreaterThan(0);
    expect(
      Number(
        get('emi')
          .run({ mode: 'extra_emi', principal: 100000, rate: 10, years: 5, extra: 500 })
          ['Interest saved'].replace(/,/g, ''),
      ),
    ).toBeGreaterThan(0);
    expect(
      Number(
        get('emi')
          .run({ mode: 'balance_transfer', principal: 100000, rate: 11, newRate: 9, years: 5 })
          ['Total interest saved'].replace(/,/g, ''),
      ),
    ).toBeGreaterThan(0);
    expect(
      get('emi').run({ mode: 'affordability', income: 60000, existingEmi: 10000, rate: 0, years: 1 })[
        'Max monthly EMI'
      ],
    ).toBe('20,000.00');
  });
  it('calculates all 6 GST modes and discounts', () => {
    const gst = get('gst');
    expect(gst.run({ price: 100, rate: 18, mode: 'exclusive' })['Total with GST']).toBe('118.00');
    expect(gst.run({ price: 1000, rate: 18, mode: 'add_gst' })['Total with GST']).toBe('1180.00');
    expect(gst.run({ price: 1180, rate: 18, mode: 'remove_gst' })['Original price']).toBe('1000.00');
    expect(gst.run({ price: 1000, rate: 18, mode: 'gst_amount' })['GST amount']).toBe('180.00');
    expect(gst.run({ price: 1180, rate: 18, mode: 'inclusive' })['Base amount']).toBe('1000.00');
    expect(gst.run({ price: 5900, rate: 18, mode: 'reverse_gst' })['Taxable value']).toBe('5000.00');
    expect(get('discount').run({ price: 80, discount: 25 })['Final price']).toBe('60.00');
  });
  it('converts units and temperature', () => {
    expect(get('unit').run({ value: 1, from: 'km', to: 'm' })).toBe('1,000 m');
    expect(get('temperature').run({ value: 0, from: 'C', to: 'F' })).toBe('32.00 °F');
  });
  it('counts words and converts case', () => {
    expect(get('words').run({ text: 'one two!' }).Words).toBe(2);
    expect(get('cases').run({ text: 'hello world', mode: 'title' })).toBe('Hello World');
  });
  it('calculates date differences and generates a password', () => {
    expect(get('dateDifference').run({ start: '2025-01-01', end: '2025-01-08' }).Days).toBe(7);
    expect(get('password').run({ length: 24, symbols: 'yes' })).toHaveLength(24);
  });
  it('rejects incompatible measurements and invalid dates', () => {
    expect(() => get('unit').run({ value: 1, from: 'km', to: 'kg' })).toThrow();
    expect(() => get('age').run({ birth: '2030-01-01', at: '2029-01-01' })).toThrow();
  });
  it('generates a QR download and validates image inputs', async () => {
    const qr = await get('qr').run({ text: 'https://example.com' });
    expect(qr.filename).toBe('dailytools-qr-code.png');
    expect(qr.download).toMatch(/^data:image\/png;base64,/);

    const wifiQr = await get('qr').run({
      mode: 'wifi',
      ssid: 'OfficeNet',
      wifiPass: 'secret123',
      wifiAuth: 'WPA',
    });
    expect(wifiQr.download).toMatch(/^data:image\/png;base64,/);

    const contactQr = await get('qr').run({
      mode: 'contact',
      fullName: 'Priya',
      phone: '+919876543210',
    });
    expect(contactQr.download).toMatch(/^data:image\/png;base64,/);

    const locQr = await get('qr').run({ mode: 'location', lat: 13.08, lng: 80.27 });
    expect(locQr.download).toMatch(/^data:image\/png;base64,/);
    await expect(get('resizer').run({})).rejects.toThrow('Choose an image file');
    await expect(get('compressor').run({})).rejects.toThrow('Choose an image file');
    await expect(get('compressor').run({ mode: 'bulk', files: [] })).rejects.toThrow(
      'Choose one or more image files',
    );
  });
  it('converts currencies locally without external APIs', () => {
    const res = get('currency').run({ amount: 100, from: 'USD', to: 'EUR' });
    expect(res.Result).toBe('92.00 EUR');
    const custom = get('currency').run({ amount: 10, from: 'USD', to: 'INR', customRate: 85 });
    expect(custom.Result).toBe('850.00 INR');
  });
  it('registers Exam & Passport presets and pads JPEG bytes safely above minimum KB', async () => {
    expect(Object.keys(EXAM_PRESETS)).toEqual(
      expect.arrayContaining(['tnpsc_photo', 'tnpsc_sign', 'india_passport', 'pan_photo', 'us_visa']),
    );
    expect(toolModeLinks.some((m) => m.slug === 'passport-photo-resizer')).toBe(true);
    expect(toolModeLinks.some((m) => m.slug === '20kb-signature-resizer')).toBe(true);
    expect(toolModeLinks.some((m) => m.slug === 'pan-card-photo-resizer')).toBe(true);

    const tinyJpeg = new Blob([new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x02, 0xff, 0xd9])], {
      type: 'image/jpeg',
    });
    const padded = await padJpegToMinBytes(tinyJpeg, 10 * 1024, 20 * 1024);
    expect(padded.size).toBeGreaterThanOrEqual(10 * 1024);
    expect(padded.size).toBeLessThanOrEqual(20 * 1024);
    const bytes = new Uint8Array(await padded.arrayBuffer());
    expect(bytes[0]).toBe(0xff);
    expect(bytes[1]).toBe(0xd8);
    expect(bytes[2]).toBe(0xff);
    expect(bytes[3]).toBe(0xfe);
    expect(bytes[bytes.length - 2]).toBe(0xff);
    expect(bytes[bytes.length - 1]).toBe(0xd9);
  });
  it('supports Indian land units (cent, ground) and UPI/WhatsApp QR payloads', () => {
    expect(get('unit').run({ value: 435.6, from: 'square feet', to: 'cent' })).toBe('1 cent');
    expect(get('unit').run({ value: 2400, from: 'square feet', to: 'ground' })).toBe('1 ground');
    expect(get('unit').run({ value: 1, from: 'acre', to: 'cent' })).toBe('100 cent');

    const upi = buildQrPayload({
      mode: 'upi',
      upiId: 'shop@okicici',
      payeeName: 'Murugan Store',
      upiAmount: '250',
    });
    expect(upi).toContain('upi://pay?');
    expect(upi).toContain('pa=shop%40okicici');
    expect(upi).toContain('am=250.00');
    expect(upi).toContain('cu=INR');

    const wa = buildQrPayload({ mode: 'whatsapp', phone: '+91 9876543210', body: 'Hello' });
    expect(wa).toBe('https://wa.me/919876543210?text=Hello');

    for (const slug of [
      'home-loan-emi-calculator',
      'sqft-to-cent-converter',
      'upi-qr-code-generator',
      'whatsapp-qr-code-generator',
      'usd-to-inr-converter',
      'gold-gst-calculator',
      'govt-exam-age-calculator',
    ]) {
      expect(toolModeLinks.some((m) => m.slug === slug)).toBe(true);
    }
  });
});
