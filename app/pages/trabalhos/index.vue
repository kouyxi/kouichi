<script setup lang="ts">
import { allExamples, emptyTalk, works } from '~/data/works'

usePage({
  title: 'Trabalhos · Kouichi Studio',
  description: 'Os trabalhos do Kouichi Studio, com a abertura, os detalhes e as telas no computador e no celular.',
})
const pairs = works.flatMap((_, i) => i % 2 ? [] : [works.slice(i, i + 2)])
const talks = works.length ? works.map(w => w.talk) : [emptyTalk]
</script>

<template>
  <SitePage :scripts="['talk', 'puppet']">
    <main id="main">
      <PageIntro v-if="!works.length" title="Trabalhos">Nenhum publicado ainda. <span>O primeiro pode ser o seu.</span></PageIntro>
      <PageIntro v-else-if="allExamples" title="Trabalhos">Sites que não são meus, <span>e o motivo de cada um estar aqui.</span></PageIntro>
      <PageIntro v-else title="Trabalhos">Ideias que chegaram ao ar, <span>e a decisão que resolveu cada uma.</span></PageIntro>
      <section v-if="works.length" class="works index" aria-label="Lista de trabalhos">
        <ul v-for="(pair, i) in pairs" :key="i" class="pair"><WorkCard v-for="(w, j) in pair" :key="w.slug" :work="w" :wide="i % 2 === j" :eager="!i" note /></ul>
      </section>
      <!-- Com trabalhos, a pessoa escolhe um print e ele vai na conversa. Sem nenhum, fica só a conversa -->
      <section :class="['yours', 'night', { bare: !works.length }]" aria-labelledby="yours-title">
        <h2 id="yours-title">Falta o seu.</h2><p class="lead">{{ works.length ? 'Escolha o que chegou mais perto e me manda.' : 'Me conta o que você quer fazer.' }}</p>
        <div v-if="works.length" class="picks" role="group" aria-label="Trabalho que vai na mensagem"><button v-for="(w, i) in works" :key="w.slug" type="button" :aria-pressed="!i" :aria-label="w.name"><img :src="`/img/works/${w.slug}/print.avif`" width="960" height="600" alt="" loading="lazy" decoding="async"></button></div>
        <div class="talking"><div class="thread"><TalkExchange v-for="(talk, i) in talks" :key="i" :talk="talk" :first="!i"><img v-if="works[i]" class="print" :src="`/img/works/${works[i]!.slug}/print.avif`" width="960" height="600" :alt="`Abertura de ${works[i]!.name}`" loading="lazy" decoding="async"></TalkExchange></div>
          <TalkActions :talk="talks[0]!" track="wa_trabalhos" /><span class="puppet" aria-hidden="true"><span class="sock" data-mouth="0"><img src="/img/objects/puppet.webp" width="840" height="486" alt="" loading="lazy" decoding="async"><span class="eye"><i /></span><span class="eye"><i /></span></span></span></div>
      </section>
    </main>
  </SitePage>
</template>
