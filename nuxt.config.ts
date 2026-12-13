import tailwindcss from '@tailwindcss/vite'
import { buildRoutes } from './app/data/routes'
import { writeCatalog } from './app/data/build-catalog'

// Lightweight client catalog (menus/cards) generated from the full content files.
writeCatalog()

const SITE_URL = process.env.NUXT_PUBLIC_SITE_URL || 'https://hiveecommerce.com'

export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  devtools: { enabled: false },
  // The Laravel API and the admin app live in this repo but are not part of the site build.
  ignore: ['backend/**', 'admin/**'],
  // Set HIVE_DEBUG_HYDRATION=1 to get detailed hydration-mismatch logs in a production build.
  debug: process.env.HIVE_DEBUG_HYDRATION ? { hydration: true } : false,

  modules: [
    '@nuxt/content',
    '@nuxt/image',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    'nuxt-schema-org',
  ],

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
    build: { cssMinify: 'lightningcss' },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      meta: [
        { name: 'theme-color', content: '#ECEBE3' },
        { name: 'format-detection', content: 'telephone=no' },
      ],
      link: [
        { rel: 'icon', type: 'image/png', sizes: '48x48', href: '/favicon.png' },
        { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/icon-192.png' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'preload', href: '/fonts/cabinet-grotesk-800.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
        { rel: 'preload', href: '/fonts/satoshi-400.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
        { rel: 'preload', href: '/fonts/boska-400italic.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
      ],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
    layoutTransition: false,
  },

  site: {
    url: SITE_URL,
    name: 'Hive Ecommerce',
    description: 'Hive Ecommerce is an eCommerce growth agency for Amazon, Walmart and global marketplaces: strategy, advertising, creative and operations as one connected system.',
    defaultLocale: 'en',
    trailingSlash: true,
  },

  runtimeConfig: {
    public: {
      siteUrl: SITE_URL,
      /** Base URL of the Laravel API that receives form submissions (public, no secrets) */
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'https://api.hiveecommerce.com',
      /** Optional Cloudflare Turnstile site key — falls back to the site export's setting */
      turnstileSiteKey: process.env.NUXT_PUBLIC_TURNSTILE_SITE_KEY || '',
      /** Optional analytics */
      gaId: process.env.NUXT_PUBLIC_GA_ID || '',
      plausibleDomain: process.env.NUXT_PUBLIC_PLAUSIBLE_DOMAIN || '',
    },
  },

  content: {
    experimental: { sqliteConnector: 'native' },
    build: { markdown: { toc: { depth: 3 } } },
  },

  image: { format: ['avif', 'webp'] },

  robots: {
    disallow: ['/growth-audit/thank-you/', '/api/'],
  },

  sitemap: {
    exclude: ['/growth-audit/thank-you/**', '/case-studies/**'],
  },

  schemaOrg: {
    identity: {
      type: 'Organization',
      name: 'Hive Ecommerce',
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
    },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: buildRoutes(),
      failOnError: true,
    },
  },

  routeRules: {
    '/growth-audit/thank-you/': { robots: false },
  },

  experimental: {
    viewTransition: false,
  },

  typescript: { strict: true },
})
