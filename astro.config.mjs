import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Change "site" if you later buy a custom domain, for example https://kamohelomoepane.co.za
export default defineConfig({
  site: 'https://kamohelomoepane-art.github.io',
  integrations: [sitemap()],
  trailingSlash: 'always',
  build: { format: 'directory' },
});
