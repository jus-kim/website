import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://jus.kim',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  redirects: { '/home/': '/', '/resume/': '/about/', '/affiliate-store/': '/affiliate-store-my-pc/' },
  integrations: [sitemap({ filter: (page) => !new URL(page).pathname.startsWith('/404') })],
});
