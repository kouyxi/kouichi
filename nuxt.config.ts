import { works } from './app/data/works'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  telemetry: false,
  devtools: { enabled: false },
  css: ['~/assets/css/tokens.css', '~/assets/css/page.css', '~/assets/css/inner.css'],
  // o CSS vai ao ar como foi escrito e testado: sem tradução para navegador antigo
  postcss: { plugins: { autoprefixer: false, cssnano: false } },
  vite: { build: { cssTarget: 'esnext' } },

  // O Nuxt monta o HTML e sai de cena: nenhuma página carrega Vue. O pouco de JavaScript que existe mora em public/js.
  features: { noScripts: 'all', inlineStyles: false },
  experimental: { payloadExtraction: false, speculationRules: false },

  // Cada página vira um arquivo (sobre.html), servido em /sobre pelo Cloudflare
  nitro: {
    preset: 'static',
    prerender: {
      autoSubfolderIndex: false,
      crawlLinks: false,
      failOnError: true,
      routes: ['/', '/404', '/trabalhos', '/sobre', '/processo', '/contato', '/privacidade', '/sitemap.xml', ...works.map(w => `/trabalhos/${w.slug}`)],
    },
  },

  hooks: {
    // O Nuxt grava duas páginas vazias, para site que roda no navegador. A 404 daqui é página de verdade (pages/404.vue)
    'nitro:init'(nitro) {
      nitro.hooks.hook('prerender:generate', (route) => {
        if (route.route === '/200.html' || route.route === '/404.html') route.skip = true
      })
    },
  },
})
