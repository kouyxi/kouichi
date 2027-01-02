<script setup lang="ts">
import font from '~/assets/fonts/hanken-grotesk.woff2'
import { pending } from '~/data/site'

// Antes de pintar: marca o topo da página e a chegada, que js/passage.js termina. A página só aparece com o cabeçalho pronto (#end, em SitePage.vue)
const arrive = `document.documentElement.classList.add('js','top');if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const c=document.documentElement.classList;c.add('arriving');try{if(sessionStorage.passage)c.add('carried')}catch{}}`

useHead({
  htmlAttrs: { lang: 'pt-BR' },
  meta: [
    { name: 'viewport', content: 'width=device-width,initial-scale=1' },
    { name: 'theme-color', content: '#FBFBFA' },
    // lido por scripts/guard.mjs, que recusa a publicação
    ...(pending.length ? [{ name: 'do-not-publish', content: pending.join('; ') }] : []),
  ],
  link: [
    { rel: 'icon', href: '/img/face/tab-32.png', sizes: '32x32' },
    { rel: 'icon', href: '/img/face/tab.svg', type: 'image/svg+xml', sizes: 'any' },
    { rel: 'apple-touch-icon', href: '/img/face/face-180.png' },
    { rel: 'preload', as: 'font', type: 'font/woff2', href: font, crossorigin: '' },
    { rel: 'expect', href: '#end', blocking: 'render' },
  ],
  script: [
    // o destino começa a baixar quando o mouse chega no link
    { type: 'speculationrules', innerHTML: '{"prefetch":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}' },
    { innerHTML: arrive },
  ],
})
</script>

<template><NuxtPage /></template>
