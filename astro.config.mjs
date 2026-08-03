import { defineConfig } from 'astro/config';

// Used for canonical URLs, sitemap, and Open Graph absolute paths.
// Override at build time: SITE_URL=https://wiseaitechs.online npm run build
const site = process.env.SITE_URL ?? 'https://wiseaitechs.online';

export default defineConfig({
  site,
});
