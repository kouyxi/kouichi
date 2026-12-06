<script setup lang="ts">
import { waLink } from '~/data/contato'

// Trabalhos v3 (27/11/2026): história na rolagem (escolha dele).
//
// A seção fica presa na tela enquanto a pessoa rola. Um notebook 3D feito
// em CSS (no celular, um celular 3D) abre a tampa e o site da toalha rola
// dentro da tela; o aparelho gira, mostra as costas com a mikan, e volta
// com a Matiz. O nome da demo aparece em letra gigante atrás.
//
// A Matiz (29/11/2026) anda de lado no computador, então no notebook o print
// dela é uma tira horizontal (lado: true) que corre para a esquerda, com a
// barra, a marca e a planta fixas por cima (moldura). No celular ela rola
// em pé, como a toalha.
//
// Tudo anda com a rolagem pelo próprio navegador (animation-timeline), só
// com transform e opacity, sem JavaScript. Sem suporte (Firefox), com
// "menos movimento" ligado ou em tela baixa: as duas demos lado a lado,
// paradas (a v2).
//
// Os prints de página inteira foram tirados das demos em 1440 × 900 e
// 390 × 844 (27/11). Notebook a partir de 900 px de largura; abaixo, celular.
// O teclado do notebook, fila por fila: cada número é a largura da tecla.
const teclado = [
  Array(14).fill(1),
  [...Array(13).fill(1), 1.6],
  [1.6, ...Array(13).fill(1)],
  [1.9, ...Array(11).fill(1), 1.9],
  [2.5, ...Array(10).fill(1), 2.5],
  [1, 1, 1, 1.3, 5.6, 1.3, 1, 1, 1, 1]
]

const trabalhos = [
  {
    // demo refeita em 28/11 (~/Projects/demo-pet); substitui o Cafuné
    nome: 'toalha, banho e tosa',
    curto: 'toalha',
    selo: 'Demonstração',
    ganho: 'O cliente escolhe porte, serviço e dia, vê o preço na hora, e o pedido chega pronto no WhatsApp da loja. Ninguém precisa largar o balcão para atender telefone.',
    url: 'https://toalha-demo.pages.dev/',
    rola: '/img/proj-toalha-rola.webp',
    rolaAlt: 5223,
    cel: '/img/proj-toalha-cel-rola.webp',
    barra: '#2A1D17', // cor do topo da demo: a faixa da ilha continua o site
    celAlt: 5697,
    track: 'proj_toalha',
    waNome: 'do pet shop toalha'
  },
  {
    // demo refeita em 29/11 (~/Projects/demo-dental); substitui a Pilar
    nome: 'matiz, implante e estética dental',
    curto: 'matiz',
    selo: 'Demonstração',
    ganho: 'O paciente passeia pelas salas da clínica, entende o implante peça por peça e pede a avaliação pelo WhatsApp com o assunto já escolhido.',
    url: 'https://matiz-demo.pages.dev/',
    // as cinco primeiras salas, 1440 × 900 por tela, reduzidas a 750 de altura
    rola: '/img/proj-matiz-lado.webp',
    lado: true,
    rolaLarg: 8988,
    rolaAlt: 750,
    moldura: '/img/proj-matiz-moldura.webp',
    cel: '/img/proj-matiz-cel-rola.webp',
    barra: '#1E2733',
    celAlt: 9254,
    track: 'proj_matiz',
    waNome: 'da clínica Matiz'
  }
].map((t) => ({
  ...t,
  wa: waLink(`Oi, Kouichi! Vi a demonstração ${t.waNome} e queria um site assim. Meu negócio é `)
}))

const tenda = {
  url: 'https://tendaoriental.com.br/',
  wa: waLink('Oi, Kouichi! Vi o site da Tenda Oriental e queria um assim. Meu negócio é ')
}
</script>

<template>
  <section id="trabalhos" class="wk sec cap-folha">
    <div class="wk-trilho">
      <div class="wk-palco sec-in">
        <header class="wk-head">
          <p class="sec-rotulo">Trabalhos</p>
          <h2 class="sec-h2">Dá pra abrir e testar.</h2>
          <p class="sec-lead wk-lead">Duas demonstrações com negócios fictícios, um pet shop e uma clínica de implante, e um mercado de verdade no ar. Abra no celular, que é onde o seu cliente vai ver.</p>
        </header>

        <ul class="wk-lista">
          <li v-for="(t, i) in trabalhos" :key="t.nome" :class="`wk-n${i + 1}`">
            <article class="wk-item" :aria-labelledby="`wk-${t.track}`">
              <span class="wk-gigante" aria-hidden="true">{{ t.curto }}</span>

              <!-- o aparelho é um link para a demo; o texto repete com botão -->
              <a :href="t.url" target="_blank" rel="noopener" :data-track="t.track" class="wk-aparelho" tabindex="-1" aria-hidden="true">
                <span class="wk-note">
                  <span class="lp-cam">
                    <span class="lp-incl">
                      <span class="lp wk-giro">
                        <span class="lp-sombra" />
                        <!-- a base é um bloco: a face de cima e 10 camadas embaixo, com o mesmo contorno arredondado -->
                        <span v-for="k in 10" :key="k" class="lp-camada" :style="{ '--k': k }" />
                        <span class="lp-topo">
                          <span class="lp-som lp-som-e" />
                          <span class="lp-teclas">
                            <span v-for="(fila, r) in teclado" :key="r" class="lp-fila">
                              <i v-for="(w, c) in fila" :key="c" :style="{ flexGrow: w }" />
                            </span>
                          </span>
                          <span class="lp-som lp-som-d" />
                          <span class="lp-pad" />
                          <span class="lp-entalhe" />
                        </span>
                        <span class="lp-tampa">
                          <span v-for="k in 3" :key="k" class="lp-miolo" :style="{ '--k': k }" />
                          <span class="lp-face">
                            <span class="lp-cam-web" />
                            <span class="lp-tela">
                              <img class="wk-rola" :class="{ 'wk-lado': t.lado }" :src="t.rola" alt="" :width="t.lado ? t.rolaLarg : 1200" :height="t.rolaAlt" loading="lazy" decoding="async" />
                              <img v-if="t.moldura" class="wk-moldura" :src="t.moldura" alt="" width="1200" height="750" loading="lazy" decoding="async" />
                            </span>
                            <span class="lp-queixo">Kouichi</span>
                          </span>
                          <span class="lp-costas"><MikanMark class="lp-logo" /></span>
                        </span>
                      </span>
                    </span>
                  </span>
                </span>

                <span class="wk-cel">
                  <span class="cl-cam">
                    <span class="cl wk-giro">
                      <!-- a espessura: 9 camadas com o mesmo contorno, sem fresta de lado -->
                      <span v-for="k in 9" :key="k" class="cl-camada" :style="{ '--k': k }" />
                      <span class="cl-costas">
                        <span class="cl-camera" />
                        <MikanMark class="cl-logo" />
                      </span>
                      <span class="cl-face">
                        <span class="cl-ilha" />
                        <span class="cl-tela" :style="{ '--barra': t.barra }">
                          <img class="wk-rola" :src="t.cel" alt="" width="600" :height="t.celAlt" loading="lazy" decoding="async" />
                        </span>
                      </span>
                    </span>
                  </span>
                </span>
              </a>

              <div class="wk-texto">
                <p class="wk-selo"><span class="wk-num">0{{ i + 1 }}</span>{{ t.selo }}</p>
                <h3 :id="`wk-${t.track}`" class="wk-nome">{{ t.nome }}</h3>
                <p class="wk-ganho">{{ t.ganho }}</p>
                <div class="wk-acoes">
                  <a :href="t.wa" target="_blank" rel="noopener" :data-track="`wa_${t.track}`" class="wk-cta">
                    <WaIcon :size="18" />
                    Quero um site assim
                  </a>
                  <a :href="t.url" target="_blank" rel="noopener" :data-track="t.track" class="wk-abrir">
                    <span class="wk-larga">Abrir e testar</span><span class="wk-curta">Testar</span> <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </article>
          </li>
        </ul>

        <div class="wk-barra" aria-hidden="true">
          <span>01</span><i><b /></i><span>02</span>
        </div>
        <div class="wk-mikan"><LabMikan pose="digitando" preguicoso /></div>
      </div>
    </div>

    <!-- o único trabalho real (06/12/2026). Fora do palco 3D, que é feito para
         as duas demos. Decisão dele (18/11): a Tenda entra como trabalho, sem
         dizer que ele é o gerente. Print: home em 1440 × 900, 06/12. -->
    <article class="wk-real" aria-labelledby="wk-tenda">
      <a :href="tenda.url" target="_blank" rel="noopener" data-track="proj_tenda" class="wk-real-img" tabindex="-1" aria-hidden="true">
        <img src="/img/proj-tenda.webp" alt="" width="1200" height="750" loading="lazy" decoding="async" />
      </a>
      <div class="wk-real-txt">
        <p class="wk-selo"><span class="wk-num">✓</span>No ar · loja de verdade</p>
        <h3 id="wk-tenda" class="wk-nome">Tenda Oriental, mercado asiático em Goiânia</h3>
        <p class="wk-real-ganho">O catálogo inteiro da loja, com busca e filtro por categoria. O cliente monta o pedido, manda pelo WhatsApp e retira pronto no Setor Oeste.</p>
        <div class="wk-real-acoes">
          <a :href="tenda.wa" target="_blank" rel="noopener" data-track="wa_proj_tenda" class="wk-cta">
            <WaIcon :size="18" />
            Quero um site assim
          </a>
          <a :href="tenda.url" target="_blank" rel="noopener" data-track="proj_tenda" class="wk-abrir">
            Abrir o site <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  </section>
</template>

<style scoped>
/* =========================================================
   1. Base (sem rolagem presa): as duas demos lado a lado, paradas
   ========================================================= */
.wk-head { display: grid; gap: var(--sp-2); margin-bottom: var(--sp-4); } /* o mesmo respiro rótulo→título das outras seções */
.wk-lista { display: grid; gap: var(--sp-5); list-style: none; padding: 0; margin: 0; }
@media (min-width: 900px) {
  .wk-lista { grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: var(--sp-5); }
}
.wk-item { position: relative; display: grid; gap: var(--sp-4); }
.wk-gigante, .wk-barra, .wk-mikan { display: none; }

.wk-aparelho { position: relative; display: block; }
.wk-note { display: none; container-type: inline-size; }
.wk-cel { display: block; container-type: inline-size; }
@media (min-width: 900px) {
  .wk-note { display: block; }
  .wk-cel { display: none; }
}

/* ---------- notebook 3D ----------
   Tudo em em: 1em = 1/100 da largura do notebook. Origem: a dobradiça
   (a borda de trás da base, em cima). Tampa 100 × 65,85 (tela 16:10 com
   moldura e queixo) e mais 1,6 abaixo da dobradiça, que entra na base:
   é isso que faz a tela "encaixar". Base 100 × 68 de fundo × 2,5 de
   espessura, feita de camadas com o mesmo contorno (sem buraco nos
   cantos). A câmera olha de cima (lp-incl) e o notebook gira no próprio
   eixo (lp). */
.lp-cam {
  display: block;
  width: 100em;
  margin-inline: auto;
  padding: 3em 0 23em;
  font-size: calc(88cqw / 100);
  perspective: 240em;
}
.lp-incl, .lp { display: block; transform-style: preserve-3d; transform-origin: 50% 100% 34em; }
.lp-incl { transform: rotateX(-17deg); }
.lp { position: relative; width: 100em; height: 65.85em; transform: rotateY(-16deg); }
.lp > span { position: absolute; display: block; }

/* tampa */
.lp-tampa {
  left: 0;
  bottom: -1.6em;
  width: 100em;
  height: 67.45em;
  transform-style: preserve-3d;
  transform-origin: 50% calc(100% - 1.6em);
  transform: rotateX(10deg);
}
.lp-face, .lp-costas, .lp-miolo {
  position: absolute;
  inset: 0;
  border-radius: 2.4em 2.4em 1em 1em;
}
.lp-face, .lp-costas { backface-visibility: hidden; }
.lp-miolo { background: #9DA29F; transform: translateZ(calc(var(--k) * -0.2em)); }
.lp-face {
  display: block;
  padding: 2.4em 1.8em 0;
  background: #0E100F;
  box-shadow: inset 0 0 0 0.25em #2E3230;
}
/* a faixa da dobradiça, embaixo da tampa */
.lp-face::after, .lp-costas::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1.6em;
  border-radius: 0 0 1em 1em;
  background: linear-gradient(180deg, #2B2F2D, #0A0B0B);
}
.lp-cam-web {
  position: absolute;
  top: 0.85em;
  left: 50%;
  width: 0.8em;
  height: 0.8em;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, #3B4A55 0 0.15em, #151817 0.25em);
  box-shadow: 0 0 0 0.12em #222624;
  transform: translateX(-50%);
}
.lp-tela {
  position: relative;
  display: block;
  height: 60.25em;
  overflow: hidden;
  border-radius: 0.5em;
  background: #FFFFFF;
}
/* reflexo fraco do vidro */
.lp-tela::after, .cl-tela::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(118deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0) 38%);
  pointer-events: none;
}
.wk-rola { display: block; width: 100%; height: auto; }
/* print de site que anda de lado: ocupa a altura da tela e sobra para a direita */
.lp-tela .wk-lado { width: auto; max-width: none; height: 100%; }
/* o que fica parado na tela da demo enquanto as salas passam */
.lp-tela .wk-moldura { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.lp-queixo {
  display: grid;
  place-items: center;
  height: 3.2em;
  font-size: 1.15em;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: #6E7471;
}
.lp-costas {
  display: grid;
  place-items: center;
  background:
    linear-gradient(165deg, rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0) 45%),
    linear-gradient(180deg, #D3D6D4, #AEB3B0);
  box-shadow: inset 0 0 0 0.3em rgba(255, 255, 255, 0.4);
  transform: translateZ(-0.8em) rotateY(180deg);
}
.lp-logo { width: 13em; height: 13em; }

/* base */
.lp-topo, .lp-camada {
  left: 0;
  top: 100%;
  width: 100em;
  height: 68em;
  border-radius: 1em 1em 3em 3em;
  transform-origin: 50% 0;
}
.lp-topo {
  background:
    radial-gradient(120% 70% at 50% 0%, rgba(255, 255, 255, 0.55), rgba(255, 255, 255, 0) 70%),
    linear-gradient(180deg, #C9CCCA, #E3E5E4 30%, #D2D5D3);
  box-shadow: inset 0 0 0 0.2em rgba(255, 255, 255, 0.5);
  transform: rotateX(90deg);
}
/* camadas da espessura, mais escuras para baixo */
.lp-camada {
  background: hsl(150 3% calc(76% - var(--k) * 2.6%));
  transform: translateY(calc(var(--k) * 0.25em)) rotateX(90deg);
}
.lp-teclas {
  position: absolute;
  left: 14em;
  right: 14em;
  top: 4.5em;
  height: 28em;
  display: flex;
  flex-direction: column;
  gap: 0.5em;
  padding: 0.7em;
  border-radius: 1em;
  background: #A9AEAB;
  box-shadow: inset 0 0.2em 0.4em rgba(0, 0, 0, 0.25);
}
.lp-fila { display: flex; flex: 1; gap: 0.5em; }
.lp-fila:first-child { flex: 0.55; }
.lp-fila i {
  flex: 1 1 0;
  border-radius: 0.4em;
  background: linear-gradient(180deg, #2B2F2D, #1A1D1C);
  box-shadow: inset 0 0.12em 0 rgba(255, 255, 255, 0.1), 0 0.15em 0 #0C0E0D;
}
.lp-som {
  position: absolute;
  top: 4.5em;
  width: 8.5em;
  height: 28em;
  background: radial-gradient(circle, #8C918E 0.16em, transparent 0.2em) 0 0 / 0.75em 0.75em;
  opacity: 0.8;
}
.lp-som-e { left: 3.5em; }
.lp-som-d { right: 3.5em; }
.lp-pad {
  position: absolute;
  left: 29em;
  width: 42em;
  top: 36.5em;
  height: 26em;
  border-radius: 1.6em;
  background: linear-gradient(180deg, #CFD2D0, #D9DCDA);
  box-shadow: inset 0 0 0 0.2em #B3B8B5, inset 0 0.3em 0.6em rgba(0, 0, 0, 0.08);
}
.lp-entalhe {
  position: absolute;
  left: 43em;
  bottom: 0;
  width: 14em;
  height: 1.1em;
  border-radius: 1em 1em 0 0;
  background: linear-gradient(180deg, #A4A9A6, #BFC3C1);
}
.lp-sombra {
  left: -8em;
  top: calc(100% + 2.5em);
  width: 116em;
  height: 78em;
  background: radial-gradient(closest-side, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0));
  transform-origin: 50% 0;
  transform: rotateX(90deg) translateY(-5em);
}

/* ---------- celular 3D ----------
   1em = 1/100 da largura do celular. 100 × 216 × 5,2 de espessura; as
   costas são tangerina, com a mikan. */
.cl-cam {
  display: block;
  width: 100em;
  margin-inline: auto;
  padding-block: 2em 6em;
  font-size: calc(min(62cqw, 16.5rem) / 100);
  perspective: 420em;
}
.cl { position: relative; display: block; width: 100em; height: 216em; transform-style: preserve-3d; transform: rotateY(-16deg); }
.cl > span { position: absolute; display: block; }
.cl > .cl-costas { display: grid; }
.cl-face, .cl-costas { inset: 0; border-radius: 15em; backface-visibility: hidden; }
.cl-face { padding: 4.5em; background: #0C0C0C; box-shadow: inset 0 0 0 1.1em #343434, 0 0 0 0.4em #1A1A1A; transform: translateZ(2.6em); }
.cl-tela { position: relative; display: block; height: 207em; padding-top: 13em; overflow: hidden; border-radius: 11em; background: var(--barra, #FFFFFF); }
/* barra de status (27/11/2026): sem ela a ilha cobria o menu e o botão do
   topo da demo. O print começa abaixo dela e rola por baixo, como no celular. */
.cl-tela::before { content: ''; position: absolute; z-index: 1; inset: 0 0 auto; height: 13em; background: var(--barra, #FFFFFF); }
.cl-ilha { position: absolute; z-index: 2; top: 7.5em; left: 50%; width: 30em; height: 8.5em; border-radius: 99em; background: #000000; transform: translateX(-50%); }
.cl-costas {
  display: grid;
  place-items: center;
  background: linear-gradient(150deg, #F07A3A, #E8631F 45%, #C2501B);
  box-shadow: inset 0 0 0 0.9em rgba(255, 255, 255, 0.18);
  transform: rotateY(180deg) translateZ(2.6em);
}
.cl-logo { width: 30em; height: 30em; --clay: #FFF4EC; color: #14291E; }
.cl-camera {
  position: absolute;
  top: 7em;
  left: 7em;
  width: 36em;
  height: 36em;
  border-radius: 11em;
  background:
    radial-gradient(circle at 30% 30%, #1A1A1A 0 7em, #3A3A3A 7em 8.5em, transparent 8.5em),
    radial-gradient(circle at 30% 72%, #1A1A1A 0 7em, #3A3A3A 7em 8.5em, transparent 8.5em),
    rgba(0, 0, 0, 0.16);
}
.cl-camada {
  inset: 0;
  border-radius: 15em;
  background: hsl(21 calc(62% + var(--k) * 1%) calc(38% + (5 - (var(--k) - 5) * (var(--k) - 5)) * 1.2%));
  transform: translateZ(calc(2.6em - var(--k) * 0.52em));
}
.cl-e { transform: rotateY(-90deg) translateZ(50em); }
.cl-d { transform: rotateY(90deg) translateZ(50em); }

/* ---------- texto ---------- */
.wk-texto { position: relative; z-index: 2; display: grid; justify-items: start; }
/* lado a lado (sem rolagem presa): os botões das duas demos na mesma linha,
   mesmo quando um texto tem uma linha a mais (27/11/2026) */
.wk-lista > li { display: grid; } /* o card estica até a altura da linha */
.wk-item { grid-template-rows: auto 1fr; }
.wk-texto { grid-template-rows: auto auto 1fr auto; }
.wk-selo {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.3rem 0.8rem 0.3rem 0.35rem;
  border: 1px solid var(--lab-line-2);
  border-radius: 999px;
  font-size: var(--t-xs);
  font-weight: 600;
  color: var(--lab-dim);
}
.wk-num {
  display: inline-grid;
  place-items: center;
  min-width: 1.7rem;
  height: 1.7rem;
  border-radius: 999px;
  background: var(--lab-accent);
  color: #121212; /* tinta no laranja: branco dava 3,4:1 (27/11/2026) */
  font-variant-numeric: tabular-nums;
}
.wk-nome {
  margin-top: var(--sp-2);
  font-family: var(--font-display);
  font-weight: var(--w-display, 500);
  font-size: var(--t-h3);
  line-height: 1.1;
  letter-spacing: -0.02em;
}
.wk-ganho { margin-top: var(--sp-1); max-width: 30rem; font-size: 1rem; line-height: 1.55; color: var(--lab-dim); }
.wk-acoes { display: flex; flex-wrap: wrap; align-items: center; gap: var(--sp-1) var(--sp-3); margin-top: var(--sp-3); }
.wk-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  min-height: 3rem;
  padding: 0 1.3rem;
  border-radius: 6px;
  background: #C2501B;
  color: #FFFFFF;
  font-weight: 500;
  transition: background-color 0.2s ease-out, transform 0.15s ease-out;
}
.wk-cta:hover { background: #A9441A; }
.wk-cta:active { transform: translateY(1px); }
.wk-abrir {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  min-height: 3rem;
  font-weight: 600;
  color: var(--lab-fg);
  text-decoration: underline;
  text-underline-offset: 5px;
  text-decoration-thickness: 1px;
}
.wk-curta { display: none; }

/* ---------- trabalho real (Tenda), fora do palco ----------
   Classes próprias para o texto: as da demo (wk-texto, wk-ganho, wk-acoes)
   mudam dentro da rolagem presa e escondiam o texto em tela baixa. */
.wk-real {
  max-width: var(--lab-wrap);
  margin: var(--sp-5) auto 0;
  display: grid;
  gap: var(--sp-4);
  align-items: center;
}
@media (min-width: 900px) { .wk-real { grid-template-columns: 7fr 5fr; gap: var(--sp-5); } }
.wk-real-img {
  display: block;
  overflow: hidden;
  border: 1px solid var(--lab-line-2);
  border-radius: 10px;
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.06), 0 16px 40px -16px rgb(0 0 0 / 0.22);
}
.wk-real-img img { display: block; width: 100%; height: auto; }
.wk-real-txt { display: grid; justify-items: start; }
.wk-real-ganho { margin-top: var(--sp-1); max-width: 30rem; font-size: 1rem; line-height: 1.55; color: var(--lab-dim); }
.wk-real-acoes { display: flex; flex-wrap: wrap; align-items: center; gap: var(--sp-1) var(--sp-3); margin-top: var(--sp-3); }
.wk-abrir [aria-hidden] { transition: transform 0.2s ease-out; }
.wk-abrir:hover [aria-hidden] { transform: translate(2px, -2px); }

/* =========================================================
   2. História na rolagem: a seção prende e o aparelho conta
   ========================================================= */
@media (prefers-reduced-motion: no-preference) and (min-height: 560px) {
  @supports (animation-timeline: view()) and (grid-template-rows: subgrid) {
    .wk.sec { padding-block: 0; }
    .wk-trilho { height: 360svh; view-timeline: --wk block; }
    .wk-palco {
      position: sticky;
      top: 0;
      height: 100svh;
      padding-block: calc(3.75rem + clamp(1rem, 4svh, 2.5rem)) clamp(1rem, 4svh, 2.25rem);
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: auto minmax(0, 1fr) auto auto;
      row-gap: var(--sp-2);
    }
    .wk-head { grid-area: 1 / 1; margin: 0; position: relative; z-index: 2; }
    .wk-lead { display: none; }
    .wk-lista, .wk-lista > li, .wk-item {
      grid-column: 1 / -1;
      grid-row: 1 / -1;
      display: grid;
      grid-template-columns: subgrid;
      grid-template-rows: subgrid;
      gap: inherit;
    }
    .wk-aparelho { grid-area: 2 / 1; z-index: 1; container-type: size; display: grid; place-items: center; }
    .wk-texto { grid-area: 3 / 1; }
    .wk-barra { grid-area: 4 / 1; }
    .wk-note, .wk-cel { container-type: normal; }
    .cl-cam { font-size: calc(min(58cqw, 42cqh) / 100); padding: 0; }
    .lp-cam { font-size: calc(min(88cqw, 104cqh) / 100); }

    .wk-gigante {
      display: block;
      grid-area: 2 / 1;
      align-self: center;
      justify-self: center;
      font-family: var(--font-display);
      font-size: clamp(6rem, 30vw, 22rem);
      line-height: 0.8;
      letter-spacing: -0.04em;
      color: rgba(243, 243, 241, 0.07);
      white-space: nowrap;
      pointer-events: none;
    }

    .wk-barra {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      font-size: var(--t-xs);
      font-weight: 600;
      color: var(--lab-dim);
      font-variant-numeric: tabular-nums;
    }
    .wk-barra i { position: relative; flex: 1; max-width: 12rem; height: 2px; background: var(--lab-line); overflow: hidden; }
    .wk-barra b { position: absolute; inset: 0; background: var(--lab-accent); transform-origin: 0 50%; }

    .wk-mikan { display: block; position: absolute; z-index: 3; width: clamp(4.5rem, 9vw, 8rem); }

    /* celular: texto menor e sem a frase do ganho em tela baixa */
    @media (max-width: 899px) {
      .wk-palco { padding-top: calc(3.5rem + 1rem); }
      .wk .sec-h2 { font-size: clamp(1.75rem, 8vw, 2.4rem); }
      .wk-nome { margin-top: var(--sp-1); }
      .wk-acoes { margin-top: var(--sp-2); column-gap: var(--sp-2); flex-wrap: nowrap; }
      .wk-larga { display: none; }
      .wk-curta { display: inline; }
      .wk-mikan { grid-area: 2 / 1 / 3 / 2; right: 0; bottom: 0; width: 4.5rem; }
      @media (max-height: 779px) { .wk-ganho { display: none; } }
    }

    @media (min-width: 900px) {
      .wk-palco {
        grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
        grid-template-rows: auto minmax(0, 1fr) auto;
        column-gap: var(--sp-5);
      }
      .wk-lead { display: block; }
      .wk-aparelho { grid-area: 1 / 2 / -1 / 3; }
      .wk-texto { grid-area: 2 / 1; align-self: end; }
      .wk-barra { grid-area: 3 / 1; }
      .wk-gigante { grid-area: 1 / 1 / -1 / -1; align-self: end; justify-self: end; font-size: clamp(8rem, 19vw, 24rem); }
      .wk-mikan { grid-area: 1 / 2 / -1 / 3; left: 0; bottom: 0; }
    }

    /* ---------- a linha do tempo (0 a 100% da seção presa) ----------
       0–14  a tampa abre (o celular vira para a frente)
       15–40 o site da toalha rola na tela
       40–50 o aparelho gira e mostra as costas; troca para a Matiz
       50–60 termina o giro já com a Matiz
       60–92 o site da Matiz corre (de lado no notebook, em pé no celular) */
    .wk-giro, .lp-tampa, .wk-rola, .wk-texto, .wk-gigante, .wk-aparelho, .wk-barra b {
      animation-timeline: --wk;
      animation-range: contain 0% contain 100%;
      animation-fill-mode: both;
      animation-timing-function: linear;
      animation-duration: auto;
    }
    .wk-n1 .wk-giro { animation-name: wkGiro1; }
    .wk-n2 .wk-giro { animation-name: wkGiro2; }
    .wk-n1 .lp-tampa { animation-name: wkAbre; }
    .wk-n1 .wk-rola { animation-name: wkRola1; }
    .wk-n2 .wk-rola { animation-name: wkRola2; }
    .wk-n2 .lp-tela .wk-lado { animation-name: wkRolaLado2; }
    .wk-n1 .wk-aparelho { animation-name: wkVez1; }
    .wk-n2 .wk-aparelho { animation-name: wkVez2; }
    .wk-n1 .wk-texto { animation-name: wkTxt1; }
    .wk-n2 .wk-texto { animation-name: wkTxt2; }
    .wk-n1 .wk-gigante { animation-name: wkNome1; }
    .wk-n2 .wk-gigante { animation-name: wkNome2; }
    .wk-barra b { animation-name: wkBarra; }
    .lp-tela { --fim: calc(-100% + 60.25em); --fim-lado: calc(-100% + 96.4em); }
    .cl-tela { --fim: calc(-100% + 194em); }
  }
}

@keyframes wkGiro1 {
  0% { transform: rotateY(-34deg); }
  14% { transform: rotateY(-16deg); }
  40% { transform: rotateY(-8deg); animation-timing-function: cubic-bezier(0.55, 0, 1, 0.6); }
  50%, 100% { transform: rotateY(-180deg); }
}
@keyframes wkGiro2 {
  0%, 50% { transform: rotateY(-180deg); animation-timing-function: cubic-bezier(0, 0.4, 0.45, 1); }
  60% { transform: rotateY(-352deg); }
  100% { transform: rotateY(-342deg); }
}
@keyframes wkAbre { 0%, 2% { transform: rotateX(-90deg); } 14%, 100% { transform: rotateX(10deg); } }
@keyframes wkRola1 { 0%, 15% { transform: translateY(0); } 40%, 100% { transform: translateY(var(--fim)); } }
@keyframes wkRola2 { 0%, 60% { transform: translateY(0); } 92%, 100% { transform: translateY(var(--fim)); } }
@keyframes wkRolaLado2 { 0%, 60% { transform: translateX(0); } 92%, 100% { transform: translateX(var(--fim-lado)); } }
@keyframes wkVez1 { 0%, 49.9% { visibility: visible; } 50%, 100% { visibility: hidden; } }
@keyframes wkVez2 { 0%, 49.9% { visibility: hidden; } 50%, 100% { visibility: visible; } }
@keyframes wkTxt1 {
  0%, 42% { opacity: 1; transform: none; visibility: visible; }
  48%, 100% { opacity: 0; transform: translateY(-1.5rem); visibility: hidden; }
}
@keyframes wkTxt2 {
  0%, 52% { opacity: 0; transform: translateY(1.5rem); visibility: hidden; }
  58%, 100% { opacity: 1; transform: none; visibility: visible; }
}
@keyframes wkNome1 {
  0% { opacity: 1; transform: translateX(6%); }
  40% { opacity: 1; transform: translateX(-2%); }
  48%, 100% { opacity: 0; transform: translateX(-10%); }
}
@keyframes wkNome2 {
  0%, 52% { opacity: 0; transform: translateX(10%); }
  60% { opacity: 1; transform: translateX(4%); }
  100% { opacity: 1; transform: translateX(-4%); }
}
@keyframes wkBarra { from { transform: scaleX(0); } to { transform: scaleX(1); } }
</style>
