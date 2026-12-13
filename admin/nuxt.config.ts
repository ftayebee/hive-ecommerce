import tailwindcss from '@tailwindcss/vite'

// Client-only admin app, served as static files (nuxt generate) from admin.hiveecommerce.com.
// Nothing secret belongs here: every value in runtimeConfig.public ends up in the bundle.
const outputDir = process.env.ADMIN_OUTPUT_DIR // e2e builds into a separate folder so they never clobber .output

export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  devtools: { enabled: false },
  ssr: false,

  devServer: { port: 3100 },

  // app/webgl holds the hive backdrop component next to its scene code.
  components: [{ path: '~/components' }, { path: '~/webgl', extensions: ['vue'] }],

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: 'Hive Admin',
      meta: [
        { name: 'robots', content: 'noindex, nofollow' },
        { name: 'theme-color', content: '#0B1310' },
      ],
      link: [
        { rel: 'icon', type: 'image/png', sizes: '48x48', href: '/favicon.png' },
        { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/icon-192.png' },
        { rel: 'preload', href: '/fonts/inter-var-latin.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
      ],
    },
  },

  runtimeConfig: {
    public: {
      /** Base URL of the Laravel API (no /api prefix; paths start at /v1). Set NUXT_PUBLIC_API_BASE in dev/CI. */
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'https://api.hiveecommerce.com',
    },
  },

  nitro: outputDir ? { output: { dir: outputDir, publicDir: `${outputDir}/public` } } : {},

  typescript: { strict: true },
})
