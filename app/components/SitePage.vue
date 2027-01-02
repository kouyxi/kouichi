<script setup lang="ts">
import { INSTAGRAM, WHATSAPP, nav } from '~/data/site'

/** scripts: arquivos de public/js que rodam antes de a página aparecer; late: os que podem vir depois dela */
const { scripts = [], late = [] } = defineProps<{ scripts?: string[], late?: string[] }>()
const { path } = useRoute()
/** "page" na própria página; "true" num caso, que está dentro de Trabalhos */
const current = (href: string) => path === href ? 'page' : path.startsWith(`${href}/`) ? 'true' : undefined
</script>

<template>
  <LogoSymbol />
  <a class="skip-link" href="#main">Ir para o conteúdo</a>
  <header class="site-header">
    <nav class="site-nav" aria-label="Principal"><a v-for="p in nav" :key="p.href" :href="p.href" :aria-current="current(p.href)">{{ p.label }}</a></nav>
    <SiteLogo />
    <div class="header-side"><span class="clock">Goiânia <time /></span><a class="button talk" href="/contato" :aria-current="current('/contato')">Contato<UiIcon name="balloon" /></a><button class="button quiet menu-button" type="button" aria-haspopup="dialog">Menu</button></div>
  </header>

  <slot />

  <footer class="site-footer">
    <ul><li v-for="p in [...nav, { label: 'Contato', href: '/contato' }]" :key="p.href"><a :href="p.href">{{ p.label }}</a></li></ul>
    <ul><li><a :href="WHATSAPP" target="_blank" rel="noopener" data-track="wa_rodape">WhatsApp<UiIcon name="out" /></a></li><li><a :href="INSTAGRAM" target="_blank" rel="noopener">Instagram<UiIcon name="out" /></a></li></ul>
    <p>Victor Kouichi Ramos Kodama, CNPJ&nbsp;70.297.838/0001-74, Goiânia,&nbsp;GO.</p><a class="legal" href="/privacidade">Privacidade</a>
  </footer>

  <dialog class="menu" aria-label="Menu">
    <div class="menu-top"><SiteLogo /><button class="button quiet menu-close" type="button">Fechar</button></div>
    <nav aria-label="Páginas"><a v-for="p in nav" :key="p.href" :href="p.href" :aria-current="current(p.href)">{{ p.label }}</a></nav>
    <a class="button" href="/contato">Contato<UiIcon name="balloon" /></a>
  </dialog>

  <component :is="'script'" v-for="name in [...scripts, 'page', 'passage']" :key="name" :src="`/js/${name}.js`" />
  <i id="end" hidden />
  <component :is="'script'" v-for="name in [...late, 'consent']" :key="name" :src="`/js/${name}.js`" />
</template>
