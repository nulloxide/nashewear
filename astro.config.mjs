import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The site is fully static. Persian lives under /fa/, English under /en/.
export default defineConfig({
  site: 'https://nashewear.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // The front door only chooses a language, so it is left out of the list of pages.
      filter: (page) => page !== 'https://nashewear.com/',
      i18n: { defaultLocale: 'fa', locales: { fa: 'fa-IR', en: 'en' } },
    }),
  ],
  build: { inlineStylesheets: 'auto' },
  devToolbar: { enabled: false },
});
