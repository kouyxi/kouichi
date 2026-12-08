<script setup lang="ts">
// Do rascunho ao site no ar (molde: ecossistema da Human). Tela presa à
// esquerda, lista rolando à direita; a frente no meio da tela fica acesa.
const frentes = [
  { n: 'Design', d: 'Layout desenhado do zero para o seu negócio, sem modelo pronto', img: '/img/processo/rascunho.webp' },
  { n: 'Texto', d: 'Escrevo pensando em quem compra de você e no que te diferencia', img: '/img/processo/conversa.webp' },
  { n: 'Código', d: 'Site leve e rápido, programado por mim, sem construtor de arrastar', img: '/img/processo/noite.webp' },
  { n: 'Celular', d: 'Pensado primeiro para a tela onde o seu cliente vai abrir', img: '/img/comunidade.webp' },
  { n: 'WhatsApp', d: 'O botão para falar com você aparece em todas as páginas', img: '/img/proj-tenda.webp' },
  { n: 'Publicação', d: 'No ar num link gratuito. Domínio no seu nome quando quiser', img: '/img/processo/fachada.webp' },
  { n: 'Ajustes', d: 'Duas rodadas inclusas: uma na página inicial, outra no resto', img: '/img/trab-matiz.webp' },
  { n: 'Depois', d: 'Depois do pagamento final, o site e os arquivos são seus', img: '/img/processo/dona.webp' }
]
const ativa = ref(0)
const lista = ref<HTMLElement | null>(null)
let io: IntersectionObserver | undefined
onMounted(() => {
  const itens = lista.value?.querySelectorAll('li')
  if (!itens) return
  io = new IntersectionObserver((es) => {
    for (const e of es) if (e.isIntersecting) ativa.value = Number((e.target as HTMLElement).dataset.i)
  }, { rootMargin: '-50% 0px -50% 0px' })
  itens.forEach(li => io!.observe(li))
})
onBeforeUnmount(() => io?.disconnect())
const dois = (i: number) => String(i + 1).padStart(2, '0')
</script>

<template>
  <section class="et" aria-labelledby="et-h">
    <div class="et-palco">
      <div class="et-tela">
        <div class="et-topo">
          <KStudio class="et-marca" aria-hidden="true" />
          <h2 id="et-h" class="et-frase">Do rascunho <br class="et-quebra" />ao <span>site no ar</span></h2>
        </div>
        <div class="et-faixa" aria-hidden="true">
          <img v-for="(f, i) in frentes" :key="f.n" :src="f.img" alt="" width="1200" height="750" loading="lazy" decoding="async" :class="{ on: i === ativa }" />
        </div>
        <div class="et-legenda" aria-hidden="true">
          <span class="et-legenda-num">{{ dois(ativa) }}</span>
          <span class="et-legenda-nome">{{ frentes[ativa]!.n }}</span>
          <span class="et-regua"><i v-for="(f, i) in frentes" :key="f.n" :class="{ on: i === ativa }" /></span>
        </div>
      </div>
      <ol ref="lista" class="et-frentes">
        <li v-for="(f, i) in frentes" :key="f.n" :data-i="i" :class="{ on: i === ativa }">
          <span class="et-num">{{ dois(i) }}</span>
          <h3 class="et-nome">{{ f.n }}</h3>
          <p class="et-texto">{{ f.d }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.et { position: relative; padding-top: clamp(1.5rem, 3vw, 3rem); background: var(--c-noite); color: #fff; }
.et-palco { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr); align-items: start; column-gap: clamp(2.5rem, 5vw, 5rem); width: var(--c-larga); margin-inline: auto; }
.et-tela { position: sticky; top: 0; display: flex; flex-direction: column; justify-content: center; height: 100svh; padding-block: 2.5rem 5.5rem; }
.et-topo { --tit: 5.9cqi; --marca: 25cqi; display: grid; flex: 0 0 auto; margin-bottom: clamp(2.5rem, 6svh, 4rem); container-type: inline-size; }
.et-marca { grid-area: 1 / 1; place-self: start; width: var(--marca); height: auto; margin-top: calc(var(--tit) * 0.3); color: rgb(246 248 252 / 0.94); }
.et-frase { grid-area: 1 / 1; justify-self: end; font-size: var(--tit); font-weight: 400; line-height: 1; letter-spacing: -0.045em; text-align: right; color: #F3F4F1; }
.et-frase span { background: linear-gradient(115deg, #F1F2EF 15%, #8CAABD 60%, #D4E1E7 90%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
.et-quebra { display: none; }
.et-faixa { position: relative; flex: 0 1 auto; width: 100%; min-height: 0; aspect-ratio: 16 / 10; overflow: hidden; border-radius: var(--c-raio); background: #0A0A0A; }
.et-faixa img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; filter: grayscale(1); opacity: 0; transition: opacity 0.6s var(--c-ease); }
.et-faixa img.on { opacity: 1; }
.et-legenda { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: baseline; gap: 1rem; margin-top: 1rem; }
.et-legenda-num, .et-num { font-size: 11px; letter-spacing: 0.12em; font-variant-numeric: tabular-nums; color: rgb(246 248 252 / 0.6); }
.et-legenda-nome { font-size: clamp(1rem, 1.3vw, 1.25rem); letter-spacing: -0.015em; }
.et-regua { display: flex; align-self: center; gap: 0.25rem; }
.et-regua i { width: 1.25rem; height: 2px; border-radius: 999px; background: rgb(255 255 255 / 0.2); transition: background-color 0.6s var(--c-ease); }
.et-regua i.on { background: var(--c-gelo); }
.et-frentes { margin: 0; padding: calc(50svh - 7rem) 0; list-style: none; }
.et-frentes li { display: grid; grid-template-columns: 2.25rem minmax(0, 1fr); align-items: baseline; gap: 0.5rem 0.75rem; padding-block: clamp(1.75rem, 5svh, 3rem); border-top: 1px solid rgb(255 255 255 / 0.1); opacity: 0.32; transition: opacity 0.6s var(--c-ease); }
.et-frentes li.on { opacity: 1; }
.et-num { grid-row: 1; letter-spacing: 0.1em; }
.et-nome { grid-area: 1 / 2; font-size: clamp(1.75rem, 2.8vw, 2.75rem); font-weight: 400; line-height: 1.02; letter-spacing: -0.04em; }
.et-texto { grid-column: 2; max-width: 28rem; font-size: clamp(0.9375rem, 1.1vw, 1.0625rem); line-height: 1.45; color: rgb(246 248 252 / 0.78); text-wrap: pretty; }

@media (max-width: 1023px) {
  .et-palco { display: flow-root; width: auto; }
  .et-tela { z-index: 2; height: auto; max-height: 50svh; padding: 1.25rem 0 0.875rem; background: var(--c-noite); }
  .et-tela::after { content: ''; position: absolute; inset: 100% 0 auto; height: 1rem; background: linear-gradient(var(--c-noite), transparent); pointer-events: none; }
  .et-topo { margin-bottom: 1.75rem; padding-inline: var(--c-folga); }
  .et-faixa { aspect-ratio: 16 / 9; border-radius: 0; }
  .et-legenda { grid-template-columns: auto minmax(0, 1fr); align-items: center; margin-top: 0.75rem; padding-inline: var(--c-folga); }
  .et-legenda-nome { display: none; }
  .et-regua i { flex: 1 1 0; }
  .et-frentes { padding: 3.5rem var(--c-folga) 0; }
  .et-frentes li { padding-block: 1rem; }
  .et-frentes li:first-child { border-top-color: transparent; }
}
@media (max-width: 1023px) and (max-height: 600px) {
  .et-tela { position: relative; max-height: none; }
}
@media (max-width: 639px) {
  .et { padding-top: 2.5rem; }
  .et-topo { --tit: 8cqi; --marca: 35cqi; }
  .et-quebra { display: inline; }
  .et-frentes li { grid-template-columns: 2rem minmax(0, 1fr); }
  .et-nome { font-size: 1.625rem; }
  .et-texto { font-size: 0.9375rem; }
}
@media (prefers-reduced-motion: reduce) {
  .et-faixa img, .et-regua i, .et-frentes li { transition: none; }
}
</style>
