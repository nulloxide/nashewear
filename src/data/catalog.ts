// Shared vocabulary for products: the fabric colours and the fits.
// Product files refer to these by key, so a name or measurement is fixed in one place.

export interface Colour {
  fa: string;
  en: string;
  hex: string;
  /** Second colour, for striped fabrics. */
  hex2?: string;
}

export const colours: Record<string, Colour> = {
  navy: { fa: 'سرمه‌ای', en: 'Navy', hex: '#1E2A47' },
  sky: { fa: 'آبی آسمانی', en: 'Sky blue', hex: '#A9CDEA' },
  cream: { fa: 'کرم', en: 'Cream', hex: '#EFE6D5' },
  'light-grey': { fa: 'طوسی روشن', en: 'Light grey', hex: '#C9C9C6' },
  teal: { fa: 'سبز کله‌غازی', en: 'Teal green', hex: '#23504C' },
  brown: { fa: 'قهوه‌ای تیره', en: 'Dark brown', hex: '#4B352C' },
  'stripe-light': {
    fa: 'قهوه‌ای روشن و کرم (یقه‌گرد)',
    en: 'Light brown and cream, crew neck',
    hex: '#9A7358',
    hex2: '#EFE6D5',
  },
  'stripe-dark': {
    fa: 'قهوه‌ای تیره و کرم (یقه‌دار)',
    en: 'Dark brown and cream, collared',
    hex: '#4B352C',
    hex2: '#EFE6D5',
  },
};

export interface Size {
  fa: string;
  en: string;
  /** Which standard sizes it suits, e.g. "S–M". */
  suits?: string;
  /** Laid flat, in centimetres. */
  chest?: number;
  length?: number;
}

export interface Fit {
  fa: string;
  en: string;
  sizes: Size[];
}

export const fits: Record<string, Fit> = {
  long: {
    fa: 'لانگ فیت',
    en: 'Long fit',
    sizes: [
      { fa: 'سایز ۱', en: 'Size 1', suits: 'S–M', chest: 60, length: 70 },
      { fa: 'سایز ۲', en: 'Size 2', suits: 'L–XL', chest: 65, length: 74 },
    ],
  },
  boxy: {
    fa: 'باکسی',
    en: 'Boxy fit',
    sizes: [{ fa: 'فری‌سایز', en: 'Free size', chest: 50, length: 54 }],
  },
  polo: {
    fa: 'پولوشرت',
    en: 'Polo shirt',
    sizes: [{ fa: 'فری‌سایز', en: 'Free size', chest: 50, length: 50 }],
  },
  sweatshirt: {
    fa: 'دورس',
    en: 'Sweatshirt',
    sizes: [
      { fa: 'سایز ۱', en: 'Size 1', suits: 'S' },
      { fa: 'سایز ۲', en: 'Size 2', suits: 'M' },
      { fa: 'سایز ۳', en: 'Size 3', suits: 'L–XL' },
    ],
  },
  cardigan: {
    fa: 'کاردیگان',
    en: 'Cardigan',
    sizes: [{ fa: 'فری‌سایز', en: 'Free size', suits: '36–42' }],
  },
};
