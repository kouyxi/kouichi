<script setup lang="ts">
// Trabalhos selecionados (molde: mosaico dos alunos). Só prints de sites de
// verdade; cada um diz se está no ar ou se é demonstração com negócio fictício.
const sites = {
  tenda: { nome: 'Tenda Oriental', url: 'https://tendaoriental.com.br/', img: '/img/proj-tenda.webp', w: 1200, h: 750, real: true },
  gabo: { nome: 'Gabo Garcia Gallery', url: 'https://gabogarciagallery.pages.dev/', img: '/img/proj-gabo.webp', w: 1600, h: 1000, real: true },
  toalha: { nome: 'toalha, pet shop', url: 'https://toalha-demo.pages.dev/', img: '/img/trab-toalha.webp', w: 1200, h: 750, real: false },
  toalhaCel: { nome: 'toalha, pet shop', url: 'https://toalha-demo.pages.dev/', img: '/img/trab-toalha-cel.webp', w: 360, h: 779, real: false },
  matiz: { nome: 'matiz, clínica dental', url: 'https://matiz-demo.pages.dev/', img: '/img/trab-matiz.webp', w: 1200, h: 750, real: false },
  matizCel: { nome: 'matiz, clínica dental', url: 'https://matiz-demo.pages.dev/', img: '/img/trab-matiz-cel.webp', w: 360, h: 779, real: false }
} as const
type Chave = keyof typeof sites
// [site, proporção do recorte, posição]
type Peca = [Chave, number, string?]
const linhas: Peca[][] = [
  [['tenda', 1.78], ['toalhaCel', 0.56, 'top'], ['gabo', 1.78, 'left top'], ['matizCel', 0.6, 'top'], ['toalha', 1.78]],
  [['matiz', 2.37, 'top'], ['gabo', 0.9, 'right center'], ['tenda', 2.37, '50% 80%'], ['toalhaCel', 0.56, 'bottom']],
  [['toalha', 1.78, '30% top'], ['matizCel', 0.56, 'bottom'], ['gabo', 2, '70% 30%'], ['matiz', 1.78, 'bottom']]
]
const linhasCel: Peca[][] = [
  [['tenda', 1.78], ['toalhaCel', 0.56, 'top'], ['matizCel', 0.6, 'top']],
  [['gabo', 0.8, 'right center'], ['toalha', 1.78], ['matiz', 0.7, '20% top']],
  [['matiz', 1.9, 'bottom'], ['gabo', 1.2, 'left top']],
  [['toalhaCel', 0.56, 'bottom'], ['tenda', 1.4, '50% 80%'], ['toalha', 0.9, '30% top']]
]
</script>

<template>
  <section id="trabalhos" class="tb" aria-labelledby="tb-h">
    <h2 id="tb-h" class="tb-tit">Trabalhos selecionados<br /><span class="c-prata">do estúdio</span></h2>
    <div v-for="(grupo, g) in [linhas, linhasCel]" :key="g" class="tb-mosaico" :class="g ? 'so-cel' : 'so-pc'">
      <div v-for="(linha, i) in grupo" :key="i" class="tb-linha">
        <a
          v-for="([k, ar, pos], j) in linha"
          :key="j"
          class="tb-peca"
          :href="sites[k].url"
          target="_blank"
          rel="noopener"
          :style="{ '--ar': ar, flexGrow: ar }"
          :aria-label="`${sites[k].nome} (${sites[k].real ? 'no ar' : 'demonstração'}), abre em nova aba`"
          :data-track="`trab_${k}`"
        >
          <img :src="sites[k].img" alt="" :width="sites[k].w" :height="sites[k].h" loading="lazy" decoding="async" :style="pos ? { objectPosition: pos } : undefined" />
          <span class="tb-selo" :class="{ real: sites[k].real }">{{ sites[k].real ? 'No ar' : 'Demo' }}</span>
        </a>
      </div>
    </div>
    <p class="tb-nota">Tenda Oriental e Gabo Garcia Gallery estão no ar. toalha e matiz são demonstrações, com negócios fictícios.</p>
  </section>
</template>

<style scoped>
.tb { padding: var(--c-sec) 3rem; background: var(--c-noite); color: #fff; text-align: center; }
.tb-tit { margin-bottom: 3rem; font-size: var(--c-tit); font-weight: 400; line-height: 1.02; letter-spacing: -0.045em; }
.tb-mosaico { display: flex; flex-direction: column; gap: 0.5rem; }
.tb-linha { display: flex; gap: 0.5rem; }
.tb-peca { position: relative; flex-basis: 0; min-width: 0; aspect-ratio: var(--ar); overflow: hidden; border-radius: 8px; background: #070C14; }
.tb-peca img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s var(--c-ease); }
.tb-selo { position: absolute; left: 0.5rem; bottom: 0.5rem; padding: 0.2rem 0.5rem; border-radius: 999px; background: rgb(3 5 7 / 0.7); font-size: 10px; letter-spacing: 0.04em; text-transform: uppercase; color: #D4DBE8; opacity: 0; transition: opacity 0.3s; }
.tb-selo.real::before { content: ''; display: inline-block; width: 5px; height: 5px; margin-right: 0.35rem; border-radius: 50%; background: var(--c-menta); vertical-align: middle; }
.tb-peca:hover .tb-selo, .tb-peca:focus-visible .tb-selo { opacity: 1; }
@media (hover: hover) and (pointer: fine) {
  .tb-peca:hover img { transform: scale(1.03); }
}
.tb-nota { margin-top: 1.5rem; font-size: 0.8125rem; line-height: 1.5; color: #A5B0BD; }
.so-cel { display: none; }
@media (max-width: 767px) {
  .tb { padding-inline: 1.25rem; }
  .tb-tit { margin-bottom: 1.5rem; }
  .so-pc { display: none; }
  .so-cel { display: flex; }
  .tb-mosaico, .tb-linha { gap: 0.3rem; }
  .tb-peca { border-radius: 6px; }
  .tb-selo { opacity: 1; font-size: 9px; left: 0.3rem; bottom: 0.3rem; }
  .tb-nota { max-width: 20rem; margin-inline: auto; }
}
@media (prefers-reduced-motion: reduce) {
  .tb-peca img { transition: none; }
}
</style>
