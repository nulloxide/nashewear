import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The site is fully static. Persian lives under /fa/, English under /en/.
export default defineConfig({
  site: 'https://nashewear.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'fa', locales: { fa: 'fa-IR', en: 'en' } },
    }),
  ],
  build: { inlineStylesheets: 'auto' },
  devToolbar: { enabled: false },
});
