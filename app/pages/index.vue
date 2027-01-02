<script setup lang="ts">
import { WHATSAPP, business } from '~/data/site'
import { featured } from '~/data/works'

usePage({
  title: 'Kouichi · Design engineer',
  description: 'Kouichi, design engineer em Goiânia. Desenho e programo sites, apps e sistemas, e você vê a prévia antes de pagar.',
})
useHead({
  script: [
    // o título escrito espera o desenhado; se em 3 s a cena não veio, o escrito aparece
    { innerHTML: `setTimeout(()=>document.querySelector('.stage.ready')||document.documentElement.classList.remove('js'),3000)` },
    { type: 'application/ld+json', innerHTML: JSON.stringify(business) },
  ],
})
/** os destaques, de dois em dois; a tela larga troca de lado a cada par. Sem trabalho, a seção não aparece */
const pairs = featured.flatMap((_, i) => i % 2 ? [] : [featured.slice(i, i + 2)])
</script>

<template>
  <SitePage :late="['title', 'hero', 'closing']">
    <main id="main">
      <section class="hero">
        <div class="stage">
          <component :is="'noscript'"><img src="/img/person.webp" alt=""></component>
          <h1 lang="en">Design engineer</h1>
          <svg class="layer title" aria-hidden="true"><g class="letters" /></svg>
          <canvas class="layer person" role="img" aria-label="Kouichi sentado no meio do título, com o notebook no colo" />
          <svg class="layer over" aria-hidden="true" />
          <PauseButton label="Pausar a cena" />
        </div>
        <div class="hero-foot"><p class="lead">Desenho e programo sites, apps e sistemas. <span>O que você aprova é o que vai ao ar.</span></p><a v-if="featured.length" class="button" href="#trabalhos">Ver os trabalhos<UiIcon name="down" /></a><a v-else class="button" href="/processo">Ver como eu trabalho<UiIcon name="right" /></a></div>
      </section>

      <section v-if="featured.length" id="trabalhos" class="works">
        <h2>Trabalhos escolhidos</h2>
        <ul v-for="(pair, i) in pairs" :key="i" class="pair"><WorkCard v-for="(w, j) in pair" :key="w.slug" :work="w" :wide="i % 2 === j" /></ul>
        <a class="button quiet" href="/trabalhos">Ver todos os trabalhos<UiIcon name="right" /></a>
      </section>

      <section class="closing night">
        <!-- A frase troca sozinha em public/js/closing.js; quem usa leitor de tela ouve só esta. Um objeto por frase, na mesma ordem -->
        <div class="objects" aria-hidden="true"><img class="on" src="/img/objects/phone-light.webp" width="155" height="400" alt=""><img src="/img/objects/sketch.webp" width="382" height="400" alt=""><img src="/img/objects/knot.webp" width="436" height="400" alt=""><img src="/img/objects/monitor.webp" width="374" height="400" alt=""><canvas width="440" height="400" /></div>
        <h2><span class="sr-only">Me conta a sua ideia.</span><span class="phrase" aria-hidden="true"><span class="line">Me conta</span> <span class="line">a sua ideia.</span></span></h2>
        <p class="lead">Pode vir pela metade. <span>Respondo em até 1 dia útil.</span></p>
        <div class="actions"><a class="button" href="/contato">Escrever para mim<UiIcon name="right" /></a><a class="button quiet" :href="WHATSAPP" target="_blank" rel="noopener" data-track="wa_final">WhatsApp<UiIcon name="out" /></a></div>
        <PauseButton label="Pausar a frase" />
      </section>
    </main>
  </SitePage>
</template>
