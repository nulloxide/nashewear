// All interface text, in both languages. Product text lives in the product files.

export const languages = { fa: 'فارسی', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];

export const dirOf = (lang: Lang) => (lang === 'fa' ? 'rtl' : 'ltr');
export const otherLang = (lang: Lang): Lang => (lang === 'fa' ? 'en' : 'fa');

/** Build a site path for a language: path('fa', 'products/donkey') -> /fa/products/donkey/ */
export function path(lang: Lang, rest = ''): string {
  const clean = rest.replace(/^\/+|\/+$/g, '');
  return clean ? `/${lang}/${clean}/` : `/${lang}/`;
}

export const ui = {
  fa: {
    siteTitle: 'Nashé | تی‌شرت و دورس گلدوزی‌شده',
    siteDescription:
      'تی‌شرت، دورس و کاردیگان گلدوزی‌شده با طراحی اختصاصی Nashé، در تعداد محدود و با بسته‌بندی پارچه‌ای.',
    skip: 'رفتن به محتوا',
    nav: { collection: 'طرح‌ها', sizes: 'راهنمای سایز', order: 'سفارش', main: 'منوی اصلی' },
    hero: {
      lines: ['برای آدم‌های', 'کنجکاو'],
      sub: 'تی‌شرت و دورسِ گلدوزی‌شده با طرح‌های خودمان، در تعداد محدود.',
      cta: 'دیدن طرح‌ها',
      second: 'چطور سفارش بدهم؟',
      meet: 'دیدن',
      cue: 'از {kind} {name}',
    },
    rack: {
      title: 'روی رگال',
      hint: 'اسکرول کن یا بکش',
      label: 'لباس‌های روی رگال',
      prev: 'قبلی',
      next: 'بعدی',
    },
    details: {
      title: 'همه‌چیز توی جزئیاته',
      items: [
        {
          title: 'طرح‌های خودمان',
          text: 'همهٔ نقش‌ها را خودمان طراحی می‌کنیم؛ جای دیگری پیدایشان نمی‌کنی.',
        },
        {
          title: 'گلدوزی، نه چاپ',
          text: 'نقش‌ها نخ به نخ روی پارچه دوخته می‌شوند، برای همین از نزدیک هم دیدنی‌اند.',
        },
        {
          title: 'تعداد محدود',
          text: 'هر طرح در تعداد کم تولید می‌شود. تمام که شد، تمام شده.',
        },
      ],
    },
    collection: {
      title: 'همهٔ طرح‌ها',
      from: 'از',
      count: 'طرح',
      closer: 'از نزدیک',
      empty: 'طرح‌های بعدی در راه‌اند. برای اینکه زودتر از همه ببینی‌شان، اینستاگرام ما را دنبال کن.',
      follow: 'اینستاگرام Nashé',
    },
    kinds: { tee: 'تی‌شرت', polo: 'پولوشرت', sweatshirt: 'دورس', cardigan: 'کاردیگان' },
    order: {
      title: 'چطور سفارش بدهم؟',
      steps: [
        'طرح، رنگ و سایزت را انتخاب کن.',
        'در واتس‌اپ یا دایرکت اینستاگرام به ما پیام بده.',
        'بعد از هماهنگی و پرداخت، سفارشت در بسته‌بندی پارچه‌ای خودش ارسال می‌شود.',
      ],
      whatsapp: 'سفارش در واتس‌اپ',
      instagram: 'پیام در اینستاگرام',
      telegram: 'کانال تلگرام',
      shipping: 'فعلاً فقط داخل ایران ارسال داریم. قیمت‌ها به تومان است.',
      message: 'سلام! می‌خواهم این را سفارش بدهم:',
      generalMessage: 'سلام! دربارهٔ طرح‌های Nashé سؤال داشتم.',
      summary: 'سفارش تو',
      copy: 'کپی مشخصات سفارش',
      copied: 'کپی شد',
      copyHint: 'برای اینستاگرام: مشخصات را کپی کن و در دایرکت بچسبان.',
      copyFailed: 'کپی خودکار انجام نشد. متن زیر را انتخاب و کپی کن.',
      manual: 'مشخصات سفارش',
      ask: 'سلام! دربارهٔ این طرح سؤال داشتم:',
    },
    product: {
      back: 'همهٔ طرح‌ها',
      colour: 'رنگ',
      option: 'فیت و سایز',
      fit: 'فیت',
      size: 'سایز',
      suits: 'مناسب',
      chest: 'عرض سینه',
      length: 'قد',
      cm: 'سانتی‌متر',
      price: 'قیمت',
      photos: 'عکس‌ها',
      rest: 'بقیهٔ طرح‌ها',
      everyPiece: 'در همهٔ کارهای Nashé',
      features: ['طراحی اختصاصی Nashé', 'گلدوزی‌شده', 'همراه با بسته‌بندی پارچه‌ای اختصاصی'],
      sizeGuide: 'راهنمای کامل سایز',
      photo: 'عکس',
      closeUp: 'نمای نزدیک گلدوزی',
      garment: 'لباس',
      shown: 'رنگِ عکس:',
      mismatch: 'عکس رنگ «{shown}» را نشان می‌دهد؛ رنگ انتخابی تو «{chosen}» است.',
      views: {
        sheet: 'برگهٔ معرفی: لباس پهن‌شده همراه با نمای نزدیک گلدوزی',
        flat: 'لباس پهن‌شده',
        front: 'پوشیده‌شده، از جلو',
        back: 'پوشیده‌شده، از پشت',
        detail: 'نمای نزدیک گلدوزی',
        styled: 'چیده‌شده کنار لباس‌های دیگر',
        poster: 'تصویر تبلیغاتی',
      },
      enlarge: 'بزرگ کردن عکس',
      close: 'بستن',
      prevPhoto: 'عکس قبلی',
      nextPhoto: 'عکس بعدی',
    },
    sizes: {
      title: 'راهنمای سایز',
      intro: 'اندازه‌ها روی لباسِ پهن‌شده و به سانتی‌متر گرفته شده‌اند. اگر بین دو سایز مانده‌ای، به ما پیام بده.',
      fit: 'فیت',
    },
    footer: { tagline: 'یک بسته پر از عشق', language: 'English' },
    notFound: { title: 'این صفحه پیدا نشد', text: 'شاید طرحی که دنبالش بودی تمام شده باشد.', home: 'برگشت به طرح‌ها' },
  },
  en: {
    siteTitle: 'Nashé | Embroidered tees and sweatshirts',
    siteDescription:
      'Embroidered T-shirts, sweatshirts and cardigans designed by Nashé, released in limited drops and sent in a fabric pouch.',
    skip: 'Skip to content',
    nav: { collection: 'Collection', sizes: 'Size guide', order: 'Order', main: 'Main' },
    hero: {
      lines: ['Designed', 'for the curious', 'ones'],
      sub: 'Embroidered tees and sweatshirts with our own characters, made in small batches.',
      cta: 'See the collection',
      second: 'How to order',
      meet: 'See',
      cue: 'From the {name} {kind}',
    },
    rack: {
      title: 'On the rail',
      hint: 'Scroll or drag',
      label: 'Pieces on the rail',
      prev: 'Previous',
      next: 'Next',
    },
    details: {
      title: 'Small details, big vibes',
      items: [
        {
          title: 'Our own characters',
          text: 'We draw every one ourselves. You will not find them anywhere else.',
        },
        {
          title: 'Stitched, not printed',
          text: 'Each motif is embroidered into the fabric thread by thread, so it holds up close.',
        },
        {
          title: 'Small batches',
          text: 'Every design is made in a limited run. When it is gone, it is gone.',
        },
      ],
    },
    collection: {
      title: 'All pieces',
      from: 'from',
      count: 'pieces',
      closer: 'Up close',
      empty: 'The next pieces are on their way. Follow us on Instagram to see them first.',
      follow: 'Nashé on Instagram',
    },
    kinds: { tee: 'T-shirt', polo: 'Polo shirt', sweatshirt: 'Sweatshirt', cardigan: 'Cardigan' },
    order: {
      title: 'How to order',
      steps: [
        'Pick your piece, colour and size.',
        'Message us on WhatsApp or Instagram.',
        'Once we confirm and you have paid, it ships in its own fabric pouch.',
      ],
      whatsapp: 'Order on WhatsApp',
      instagram: 'Message on Instagram',
      telegram: 'Telegram channel',
      shipping: 'We currently ship within Iran. Prices are in Iranian toman.',
      message: 'Hi! I would like to order this:',
      generalMessage: 'Hi! I have a question about Nashé.',
      summary: 'Your order',
      copy: 'Copy order details',
      copied: 'Copied',
      copyHint: 'For Instagram: copy the details, then paste them into the chat.',
      copyFailed: 'Could not copy automatically. Select the text below and copy it.',
      manual: 'Order details',
      ask: 'Hi! I am interested in this piece:',
    },
    product: {
      back: 'All pieces',
      colour: 'Colour',
      option: 'Fit and size',
      fit: 'Fit',
      size: 'Size',
      suits: 'Fits',
      chest: 'Chest width',
      length: 'Length',
      cm: 'cm',
      price: 'Price',
      photos: 'Photos',
      rest: 'More pieces',
      everyPiece: 'With every Nashé piece',
      features: ['Designed by Nashé', 'Embroidered', 'Sent in its own fabric pouch'],
      sizeGuide: 'Full size guide',
      photo: 'photo',
      closeUp: 'Close-up of the embroidery',
      garment: 'The garment',
      shown: 'Pictured in',
      mismatch: 'The photo shows {shown}. You chose {chosen}.',
      views: {
        sheet: 'product sheet: the garment laid flat, with a close-up of the embroidery',
        flat: 'laid flat',
        front: 'worn, seen from the front',
        back: 'worn, seen from the back',
        detail: 'close-up of the embroidery',
        styled: 'laid out with other clothes as an outfit',
        poster: 'campaign picture',
      },
      enlarge: 'Enlarge photo',
      close: 'Close',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
    },
    sizes: {
      title: 'Size guide',
      intro: 'Measurements are taken with the garment laid flat, in centimetres. Between two sizes? Message us and we will help.',
      fit: 'Fit',
    },
    footer: { tagline: 'A package full of love', language: 'فارسی' },
    notFound: {
      title: 'This page is not here',
      text: 'The piece you were looking for may have sold out.',
      home: 'Back to the collection',
    },
  },
} as const;

export const t = (lang: Lang) => ui[lang];
