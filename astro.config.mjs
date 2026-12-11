import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Astro 6-style lossless whitespace compression. The Astro 7 default ("jsx")
  // strips line-break whitespace next to text, which changes rendered spacing.
  compressHTML: true,
  site: 'https://sdl.beauty',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      changefreq: 'weekly',
      priority: 1.0,
      lastmod: new Date(),
      filter: (page) => !page.includes('/404'),
    }),
  ],
  image: {
    remotePatterns: [
      { protocol: 'https', hostname: 'imagedelivery.net' },
    ],
  },
  vite: {
    plugins: [tailwindcss()],
    // Vite 8 minifies CSS with Lightning CSS by default; keep esbuild so the
    // CSS output stays byte-identical to the Astro 6 / Vite 7 build.
    build: { cssMinify: 'esbuild' },
    build: {
      // Explicitly use esbuild for CSS — avoids Vite 6 auto-selecting
      // lightningcss which is not available in the CF Pages build env
      cssMinify: 'esbuild',
      minify: 'esbuild',
    },
  },
});
