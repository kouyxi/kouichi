<script setup lang="ts">
import { works } from '~/data/works'

const { slug } = useRoute().params
const at = works.findIndex(w => w.slug === slug), work = works[at]!
if (!work) throw createError({ statusCode: 404, fatal: true })
const next = works[(at + 1) % works.length]!

usePage({ title: `${work.name} · Kouichi Studio`, description: work.summary })
</script>

<template>
  <!-- A abertura larga, o que eu vi nela, dois pares de telas e o próximo -->
  <SitePage>
    <main id="main" class="case">
      <header class="intro"><h1 translate="no">{{ work.name }}</h1><p class="lead">{{ work.summary }}</p><p class="note"><template v-if="work.example">Exemplo, trabalho de terceiro. </template><a class="link" :href="work.url" target="_blank" rel="noopener">Abrir {{ work.domain }}<span class="sr-only">, em outra aba</span></a></p></header>
      <div class="cover shot"><img :src="`/img/works/${work.slug}/cover.avif`" width="1600" height="1000" :alt="`Abertura de ${work.name} no computador`" fetchpriority="high"></div>
      <section class="reading"><h2>{{ work.title }}</h2><div><p v-for="p in work.text" :key="p">{{ p }}</p></div></section>
      <div class="screens"><div class="pair"><WorkShot :work="work" name="wide-1" /><WorkShot :work="work" name="phone-1" /></div>
        <div class="pair"><WorkShot :work="work" name="phone-2" /><WorkShot :work="work" name="wide-2" /></div></div>
      <nav v-if="works.length > 1" class="next" aria-label="Próximo caso"><a :href="`/trabalhos/${next.slug}`"><span class="note">Próximo caso</span><strong translate="no">{{ next.name }}</strong><span class="shot"><img :src="`/img/works/${next.slug}/cover.avif`" width="1600" height="1000" alt="" loading="lazy" decoding="async"></span></a></nav>
    </main>
  </SitePage>
</template>
