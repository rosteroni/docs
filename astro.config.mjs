import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.rosteroni.com',
  output: 'static',
  integrations: [
    starlight({
      title: 'Rosteroni Docs',
      components: { Footer: './src/components/DocsFooter.astro' },
      sidebar: [{ label: 'Start here', items: [{ label: 'Overview', slug: 'index' }] }],
    }),
  ],
});
