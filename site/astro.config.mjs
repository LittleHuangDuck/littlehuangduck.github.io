import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://echoes.chat',
  integrations: [sitemap({ filter: (page) => !page.includes('/computer/start/') })],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
    },
  },
});
