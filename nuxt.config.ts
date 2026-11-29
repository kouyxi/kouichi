// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/fonts'],
  css: ['~/assets/css/main.css'],

  // Static site: prerender everything to HTML → served from CDN, zero cold-start.
  ssr: true,
  nitro: {
    preset: 'static',
    prerender: {
      crawlLinks: true,
      // /lab não é linkado de lugar nenhum (é experimento, e está noindex),
      // então o crawler não acha sozinho — precisa ser listado na mão.
      // /dentista e /clinica: o topo por nicho, para mandar ao lead ([ramo].vue)
      routes: ['/', '/lab', '/dentista', '/clinica'],
      failOnError: true
    }
  },

  fonts: {
    // self-hosted at build time (no external Google request → faster LCP, privacy-friendly)
    // Português cabe inteiro no subconjunto latin, ç e ã inclusos. Sem isso
    // vinham também latin-ext e vietnamita, que nenhuma página usa.
    defaults: { subsets: ['latin'] },
    families: [
      // Título da home. Um peso só: a hierarquia vem de tamanho e cor.
      // Pré-carregada, junto com a do corpo: no 4G as duas chegavam ~1,8 s e
      // o topo trocava de letra na frente da pessoa. São dois arquivos, 40 KB.
      { name: 'Young Serif', provider: 'google', weights: [400], preload: true },
      // Fraunces fica só pelo /lab, que é a versão de controle.
      { name: 'Fraunces', provider: 'google', weights: [400, 500, 600, 700, 900], styles: ['normal', 'italic'] },
      // Só o /lab usa. Sem pré-carga (27/11/2026): a home baixava 22 KB dela à toa.
      { name: 'Space Grotesk', provider: 'google', weights: [400, 500, 600, 700] },
      // Topo v1 (27/11/2026): Geist no texto e na interface do topo, a Mono nos rótulos; título em Young Serif.
      // Só normal: o itálico era pré-carregado (31 KB) e nenhuma página usa.
      { name: 'Geist', provider: 'google', weights: [300, 400, 500], styles: ['normal'], preload: true },
      { name: 'Geist Mono', provider: 'google', weights: [400, 500] },
      // A letra da toalha, só no exemplo Pet shop do topo (28/11/2026). Três pesos, sem pré-carga.
      { name: 'Figtree', provider: 'google', weights: [600, 800, 900] },
      // A letra da Matiz, só no exemplo Dentista do topo (29/11/2026). Sem pré-carga.
      { name: 'General Sans', provider: 'fontshare', weights: [500, 600] },
      // Assinatura do Quem faz (27/11/2026). Só ali, abaixo da dobra, sem pré-carga.
      { name: 'Mrs Saint Delafield', provider: 'google', weights: [400] }
    ]
  },

  // IDs de métricas (são públicos, aparecem no HTML de qualquer forma).
  // Cravados como padrão pra funcionar sem depender de env var; ainda dá pra
  // sobrescrever via NUXT_PUBLIC_CLARITY_ID / NUXT_PUBLIC_GA_ID no Cloudflare.
  runtimeConfig: {
    public: {
      clarityId: 'xoelmjczir',
      gaId: 'G-FSXL9WXYXS'
    }
  },

  // Página única, sem navegação entre rotas no cliente: os dados vão
  // dentro do HTML (sem o _payload.json) e o manifesto de builds sai (era
  // mais um request na carga e uma consulta a cada hora).
  experimental: {
    payloadExtraction: false,
    appManifest: false
  },

  // CSS em arquivo, não embutido no HTML (28/11/2026). Embutido, a home
  // levava os 83 KB de CSS dentro do HTML e o JS pedia o mesmo arquivo de
  // novo na hidratação: ~17 KB comprimidos a mais por visita e o navegador
  // reprocessando o estilo da página inteira. Em arquivo, vem uma vez e fica
  // no cache por um ano (/_nuxt/* é immutable no _headers).
  features: {
    inlineStyles: false
  },

  hooks: {
    // A física do rodapé (matter-js, 27 KB comprimidos) só deve baixar quando
    // o rodapé chega perto (Pe.vue). O Nuxt punha um <link rel="prefetch">
    // para ela em toda página, e ela vinha junto com as imagens do topo.
    'build:manifest'(manifest) {
      for (const id in manifest) {
        // a chave é o nome do arquivo (_BuoE_Mqi.js); o pacote só aparece em name
        if (manifest[id]!.name === 'matter') manifest[id]!.prefetch = false
      }
    }
  },

  app: {
    head: {
      htmlAttrs: { lang: 'pt-BR' }
    }
  }
})
