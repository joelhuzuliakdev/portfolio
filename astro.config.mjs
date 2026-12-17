// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	// ⚠️ Tu dominio real (el mismo que en src/data/site.js). Se usa para el
	// canonical, las URLs de Open Graph y el sitemap.
	site: 'https://joelhuzuliak.dev',
	integrations: [sitemap()],
	build: { inlineStylesheets: 'auto' },
});