// Everything about the brand that is not a product lives here.
// Change a value once and it updates across the whole site.

export const site = {
  name: 'Nashé',
  url: 'https://nashewear.com',

  // Where orders are taken.
  instagram: 'nashe_wear',
  telegramChannel: 'https://t.me/+Q6bdLhUov28J8yR6',
  // WhatsApp number in international format, digits only (98 = Iran).
  whatsapp: '989122585684',

  // Prices are stored as plain toman numbers in each product file.
  currency: { fa: 'تومان', en: 'toman' },
} as const;

export const links = {
  instagram: `https://www.instagram.com/${site.instagram}/`,
  instagramDm: `https://ig.me/m/${site.instagram}`,
  telegram: site.telegramChannel,
  whatsapp: (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`,
};
