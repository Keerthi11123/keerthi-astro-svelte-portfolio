// astro.config.mjs
import { defineConfig } from 'astro/config'
import svelte from '@astrojs/svelte'

export default defineConfig({
  integrations: [svelte()],
  // 👇 required for GitHub Pages project sites
  site: 'https://keerthi11123.github.io',          // user-pages origin
  base: '/keerthi-astro-svelte-portfolio',         //repo name

  // dev-only convenience; harmless to keep
  server: { port: 4321 },
})
