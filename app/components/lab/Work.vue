<script setup lang="ts">
import { waLink } from '~/data/contato'

// Trabalhos v5 (07/12/2026): painéis em fila. Um fica aberto com o print e
// o texto; os fechados mostram uma fatia do próprio site, apagada, com o
// número e o nome. Passar o mouse (ou tocar) abre. No celular viram uma
// pilha, todos abertos. Cores só do manual: noite e aço-noite, luz gelo.
// Prints: computador 1440 × 900 e celular 390 × 844, dos sites no ar.
// A Tenda entra como trabalho, sem dizer que ele é o gerente (decisão 18/11).
const trabalhos = [
  {
    curto: 'tenda',
    tag: 'no ar · loja de verdade',
    real: true,
    nome: 'Tenda Oriental, mercado asiático em Goiânia',
    ganho: 'O catálogo inteiro da loja, com busca e filtro por categoria. O cliente monta o pedido, manda pelo WhatsApp e retira pronto no Setor Oeste.',
    url: 'https://tendaoriental.com.br/',
    img: '/img/proj-tenda.webp',
    cel: '',
    track: 'proj_tenda',
    abrir: 'Abrir o site',
    wa: waLink('Oi, Kouichi! Vi o site da Tenda Oriental e queria um assim. Meu negócio é ')
  },
  {
    curto: 'toalha',
    tag: 'demo · pet shop',
    real: false,
    nome: 'toalha, banho e tosa',
    ganho: 'O cliente escolhe porte, serviço e dia, vê o preço na hora, e o pedido chega pronto no WhatsApp da loja.',
    url: 'https://toalha-demo.pages.dev/',
    img: '/img/trab-toalha.webp',
    cel: '/img/trab-toalha-cel.webp',
    track: 'proj_toalha',
    abrir: 'Abrir e testar',
    wa: waLink('Oi, Kouichi! Vi a demonstração do pet shop toalha e queria um site assim. Meu negócio é ')
  },
  {
    curto: 'matiz',
    tag: 'demo · dentista',
    real: false,
    nome: 'matiz, implante e estética dental',
    ganho: 'O paciente passeia pelas salas da clínica, entende o implante peça por peça e pede a avaliação pelo WhatsApp.',
    url: 'https://matiz-demo.pages.dev/',
    img: '/img/trab-matiz.webp',
    cel: '/img/trab-matiz-cel.webp',
    track: 'proj_matiz',
    abrir: 'Abrir e testar',
    wa: waLink('Oi, Kouichi! Vi a demonstração da clínica Matiz e queria um site assim. Meu negócio é ')
  }
]

const aberto = ref(0)
// só no computador os painéis fechados existem; no celular tudo fica aberto
const largo = ref(false)
onMounted(() => {
  const mq = window.matchMedia('(min-width: 900px)')
  largo.value = mq.matches
  mq.addEventListener('change', (e) => (largo.value = e.matches))
})
</script>

<template>
  <section id="trabalhos" class="wk sec" aria-labelledby="wk-h">
    <div class="sec-in">
      <header v-reveal class="cab">
        <div>
          <p class="sec-rotulo">trabalhos</p>
          <h2 id="wk-h" class="sec-h2">Dá pra abrir <span class="tom">e testar.</span></h2>
        </div>
        <p class="cab-p">Um mercado de verdade no ar e duas demonstrações com negócios fictícios. Abra no celular, que é onde o seu cliente vai ver.</p>
      </header>

      <div class="wk-fila" data-sobe>
        <article
          v-for="(t, i) in trabalhos"
          :key="t.track"
          class="wk-p"
          :class="{ 'is-aberto': aberto === i }"
          :aria-labelledby="`wk-${t.track}`"
          @mouseenter="largo && (aberto = i)"
        >
          <img class="wk-fundo" :src="t.img" alt="" aria-hidden="true" width="1200" height="750" loading="lazy" decoding="async" />
          <button
            type="button"
            class="wk-aba"
            :aria-expanded="aberto === i"
            :aria-controls="`wk-c-${t.track}`"
            :tabindex="largo ? undefined : -1"
            @click="aberto = i"
          >
            <span class="wk-n">0{{ i + 1 }}</span>
            <span class="wk-curto">{{ t.curto }}</span>
          </button>

          <div :id="`wk-c-${t.track}`" class="wk-c" :inert="largo && aberto !== i">
            <a :href="t.url" target="_blank" rel="noopener" :data-track="t.track" class="wk-tela" tabindex="-1" aria-hidden="true">
              <img class="wk-pc" :src="t.img" alt="" width="1200" height="750" loading="lazy" decoding="async" />
              <img v-if="t.cel" class="wk-cel" :src="t.cel" alt="" width="360" height="779" loading="lazy" decoding="async" />
            </a>
            <div class="wk-txt">
              <div class="wk-txt-a">
                <p class="wk-selo"><span v-if="t.real" class="pulso" aria-hidden="true" />{{ t.tag }}</p>
                <h3 :id="`wk-${t.track}`" class="wk-nome">{{ t.nome }}</h3>
                <p class="wk-ganho">{{ t.ganho }}</p>
              </div>
              <div class="wk-acoes">
                <a :href="t.url" target="_blank" rel="noopener" :data-track="t.track" class="wk-abrir">{{ t.abrir }} <span aria-hidden="true">↗</span></a>
                <a :href="t.wa" target="_blank" rel="noopener" :data-track="`wa_${t.track}`" class="wk-quero">Quero um site assim</a>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.wk .sec-in { gap: var(--sp-3); }
.wk .cab { margin-bottom: var(--sp-2); }

/* placa do manual: aço-noite sumindo no noite, luz gelo de baixo */
.wk-p {
  position: relative;
  overflow: hidden;
  border-radius: 16px;
  background:
    radial-gradient(90% 45% at 50% 110%, rgb(169 200 216 / 0.22), transparent 70%),
    linear-gradient(170deg, #1C2546 -20%, #07080F 70%);
  box-shadow: inset 0 1px 0 rgb(243 240 238 / 0.07), 0 0 0 1px rgb(201 205 214 / 0.08);
}
.wk-fundo { display: none; }

.wk-n { font-family: var(--font-mono); font-size: 0.8125rem; color: var(--lab-tom); }
.wk-selo { display: inline-flex; align-items: center; gap: 0.55rem; font-family: var(--font-mono); font-size: 0.8125rem; color: var(--lab-dim); }
.wk-nome { font-size: var(--t-h3); font-weight: 400; line-height: 1.1; letter-spacing: -0.025em; text-wrap: balance; }
.wk-ganho { max-width: 44ch; line-height: 1.55; color: var(--lab-dim); }
.wk-acoes { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem 1.5rem; }
.wk-abrir, .wk-quero { display: inline-flex; align-items: center; gap: 0.35rem; min-height: 2.75rem; font-weight: 500; white-space: nowrap; }
.wk-abrir {
  padding: 0 1.15rem;
  border-radius: 8px;
  background: var(--lab-act);
  color: var(--lab-act-ink);
  transition: background-color 0.2s ease-out;
}
.wk-abrir:hover { background: var(--lab-act-hover); }
.wk-quero { color: var(--lab-dim); text-decoration: underline; text-decoration-color: var(--lab-line-2); text-underline-offset: 5px; }
.wk-quero:hover { color: var(--lab-fg); }

.wk-tela { position: relative; display: block; }
.wk-pc {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
  border-radius: 10px;
  box-shadow: 0 30px 60px -30px rgb(0 0 0 / 0.8);
}
.wk-cel {
  position: absolute;
  right: 4%;
  height: auto;
  border-radius: 14px;
  border: 4px solid #07080F;
  box-shadow: 0 24px 40px -16px rgb(0 0 0 / 0.85);
}

/* ---------- celular: pilha, todos abertos ---------- */
.wk-fila { display: grid; gap: 0.75rem; }
.wk-aba { display: none; }
.wk-c { display: grid; gap: 1.25rem; padding: 1rem 1rem 1.5rem; }
.wk-tela { aspect-ratio: 16 / 10; }
.wk-cel { width: 24%; bottom: -1.5rem; }
.wk-txt { display: grid; gap: 1rem; padding-top: 0.5rem; }
.wk-txt-a { display: grid; gap: 0.6rem; justify-items: start; }

/* ---------- computador: a fila de painéis ---------- */
@media (min-width: 900px) {
  .wk-fila {
    --fino: 7.5rem;
    --gap: 0.75rem;
    /* largura do painel aberto: o conteúdo nasce nela e não espreme
       enquanto o painel cresce, só é revelado */
    --aberto: calc(min(var(--lab-wrap), 100vw - 2 * var(--lab-edge)) - 2 * (var(--fino) + var(--gap)));
    display: flex;
    gap: var(--gap);
    height: clamp(32rem, 44vw, 38rem);
  }
  .wk-p { flex: 0 0 var(--fino); transition: flex-grow 0.9s cubic-bezier(0.65, 0, 0.35, 1); }
  .wk-p.is-aberto { flex-grow: 1; }

  /* fechado: uma fatia do site, apagada; acende ao passar o mouse */
  .wk-fundo {
    display: block;
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 30% top;
    opacity: 0.32;
    filter: saturate(0.6);
    transform: scale(1.15);
    transition: opacity 0.6s ease-out, transform 1.2s cubic-bezier(0.22, 1, 0.36, 1), filter 0.6s ease-out;
  }
  .wk-p:not(.is-aberto):hover .wk-fundo { opacity: 0.6; filter: none; transform: scale(1.05); }
  .is-aberto .wk-fundo { opacity: 0; }

  .wk-aba {
    position: absolute;
    inset: 0;
    z-index: 2;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: flex-start;
    padding: 1.25rem 1rem;
    color: var(--lab-fg);
    background: linear-gradient(180deg, rgb(7 8 15 / 0.55), transparent 30%, transparent 60%, rgb(7 8 15 / 0.85));
    cursor: pointer;
    transition: opacity 0.4s ease-out;
  }
  .wk-curto { font-size: 1rem; letter-spacing: -0.01em; transition: opacity 0.3s ease-out, transform 0.5s cubic-bezier(0.22, 1, 0.36, 1); }
  .wk-p:not(.is-aberto):hover .wk-curto { transform: translateY(-4px); }
  /* aberto: a aba sai da frente, fica só o número no canto */
  .is-aberto .wk-aba { inset: 0 auto auto 0; padding: 1.25rem 1.5rem; background: none; pointer-events: none; }
  .is-aberto .wk-curto { position: absolute; opacity: 0; }

  .wk-c {
    position: absolute;
    inset: 0 auto 0 0;
    width: var(--aberto);
    grid-template-rows: minmax(0, 1fr) auto;
    gap: 1.75rem;
    padding: 3.5rem 2rem 2rem;
    visibility: hidden;
    transition: visibility 0s linear 0.25s;
  }
  .is-aberto .wk-c { visibility: visible; transition: none; }
  .wk-tela { aspect-ratio: auto; min-height: 0; }
  .wk-cel { width: 14%; bottom: -1.25rem; }
  .wk-txt { grid-template-columns: minmax(0, 1fr) auto; align-items: end; gap: 2rem; padding-top: 0; }

  /* abrir é uma coreografia: o print assenta, o celular sobe, o texto vem
     linha por linha; fechar é rápido, tudo some junto */
  .wk-pc, .wk-cel, .wk-txt-a > *, .wk-acoes {
    opacity: 0;
    transition: opacity 0.25s ease-out, transform 0.25s ease-out;
  }
  .wk-pc { transform: scale(1.04); transform-origin: 50% 0; }
  .wk-cel { transform: translateY(40px); }
  .wk-txt-a > *, .wk-acoes { transform: translateY(18px); }
  .is-aberto :is(.wk-pc, .wk-cel, .wk-txt-a > *, .wk-acoes) {
    opacity: 1;
    transform: none;
    transition: opacity 0.7s ease-out var(--d, 0s), transform 1s cubic-bezier(0.22, 1, 0.36, 1) var(--d, 0s);
  }
  .is-aberto .wk-pc { --d: 0.25s; }
  .is-aberto .wk-cel { --d: 0.5s; }
  .is-aberto .wk-txt-a > :nth-child(1) { --d: 0.4s; }
  .is-aberto .wk-txt-a > :nth-child(2) { --d: 0.48s; }
  .is-aberto .wk-txt-a > :nth-child(3) { --d: 0.56s; }
  .is-aberto .wk-acoes { --d: 0.64s; }
}
@media (prefers-reduced-motion: reduce) {
  .wk-p, .wk-fundo, .wk-pc, .wk-cel, .wk-txt-a > *, .wk-acoes { transition: none !important; }
}
</style>
