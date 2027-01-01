import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Used for canonical URLs, sitemap, and Open Graph absolute paths.
// Override at build time: SITE_URL=https://wiseaitechs.online npm run build
const site = process.env.SITE_URL ?? 'https://wiseaitechs.online';

export default defineConfig({
  site,
  integrations: [
    sitemap({
      filter: (page) => {
        if (page.includes('/events/success')) return false;
        const path = new URL(page).pathname;
        const member = path.match(/\/wrapped\/([^/]+)\/?$/);
        return !(member && member[1] !== 'community');
      },
    }),
  ],
});
