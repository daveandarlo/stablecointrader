// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://stablecointrader.co.uk',
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()],
    build: {
      cssCodeSplit: false,
      cssMinify: 'lightningcss',
    },
  },
  build: {
    inlineStylesheets: 'always',
  },
});
