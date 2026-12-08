<script setup lang="ts">
// Já tem site? (molde: Cashback para alunos). Fato do FAQ: às vezes dá pra
// melhorar em vez de refazer, e sai mais barato.
import { waLink } from '~/data/contato'

const wa = waLink('Oi, Kouichi! Já tenho site e queria melhorar. O link é ')
</script>

<template>
  <section class="jt" aria-labelledby="jt-h">
    <div class="jt-ficha">
      <div class="jt-lado">
        <span class="jt-ribs" aria-hidden="true" />
        <picture class="jt-estrela" aria-hidden="true">
          <source type="image/avif" srcset="/img/marca/glifo-640.avif" />
          <img src="/img/marca/glifo-640.webp" alt="" width="640" height="640" loading="lazy" decoding="async" />
        </picture>
        <p class="jt-palavra" aria-hidden="true">Melhorar</p>
      </div>
      <div class="jt-corpo">
        <h2 id="jt-h" class="jt-tit">Já tem site?<br /><span>Dá pra melhorar</span></h2>
        <p class="jt-texto">Às vezes <b>não precisa refazer</b>, e sai <b>bem mais barato</b>. Me manda o link que eu te digo o que mexer</p>
        <div class="jt-acao">
          <a :href="wa" target="_blank" rel="noopener" class="c-botao vidro jt-cta" data-track="wa_ja_tenho_site">Mandar meu link</a>
          <p class="jt-nota">Respondo no mesmo dia, pelo WhatsApp</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.jt { padding-bottom: var(--c-sec); background: var(--c-noite); }
.jt-ficha {
  --respiro: clamp(1.5rem, 3vw, 2.5rem);
  --prata: linear-gradient(115deg, #F1F2EF 15%, #8CAABD 60%, #D4E1E7 90%);
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  width: var(--c-larga);
  margin-inline: auto;
  border-radius: var(--c-raio);
  background: linear-gradient(160deg, #101A40 0%, #0A1230 48%, #050A1C 100%);
  color: #F6F8FC;
  box-shadow: rgb(0 0 0 / 0.45) 0 2rem 6rem;
}
.jt-ficha::after { content: ''; position: absolute; inset: 0; z-index: 3; border-radius: inherit; pointer-events: none; box-shadow: rgb(255 255 255 / 0.2) 0 1px inset, rgb(255 255 255 / 0.08) 0 0 0 1px inset; }
.jt-lado {
  --luz-x: 74%;
  --luz-y: 36%;
  --luz-tam: 18rem;
  --luz-giro: -10deg;
  position: relative;
  isolation: isolate;
  overflow: clip;
  display: grid;
  align-content: end;
  min-height: 13rem;
  padding: var(--respiro) var(--respiro) clamp(1rem, 2vw, 1.75rem);
  border-radius: var(--c-raio) var(--c-raio) 0 0;
  background: radial-gradient(ellipse 62% 58% at var(--luz-x) var(--luz-y), #4C78E65C, transparent 70%), radial-gradient(ellipse 50% 60% at 0% 100%, #C3B7F233, transparent 70%), radial-gradient(ellipse 45% 50% at 100% 0%, #8FC6E82E, transparent 70%), linear-gradient(160deg, #22356C 0%, #1A2C60 50%, #09153A 100%);
  container-type: inline-size;
}
.jt-ribs { position: absolute; inset: 0; opacity: 0.45; pointer-events: none; background: linear-gradient(90deg, #040A1752, transparent 30%, #060C1A33 57%, #989FC23B 90%, transparent), repeating-linear-gradient(90deg, #ADBED824 0, #6B7EA20D 1px, transparent 4px, #03081433 10px, #03081447 12px, #ADBED824 13px); }
.jt-estrela { position: absolute; left: calc(var(--luz-x) - var(--luz-tam) / 2); top: calc(var(--luz-y) - var(--luz-tam) / 2); width: var(--luz-tam); aspect-ratio: 1; opacity: 0.68; mix-blend-mode: screen; pointer-events: none; transform: rotate(var(--luz-giro)); -webkit-mask-image: radial-gradient(circle, #000 30%, transparent 68%); mask-image: radial-gradient(circle, #000 30%, transparent 68%); }
.jt-estrela img { width: 100%; height: 100%; }
.jt-palavra { position: relative; margin: 0 0 -0.06em -0.04em; font-size: 15.38cqi; line-height: 0.8; letter-spacing: -0.06em; text-transform: uppercase; white-space: nowrap; background: var(--prata); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
.jt-corpo { display: grid; align-content: start; justify-items: start; padding: var(--respiro); container-type: inline-size; }
.jt-tit { font-size: min(var(--c-tit), 100cqi / 8.3); font-weight: 400; line-height: 1.02; letter-spacing: -0.045em; }
.jt-tit span { padding-block: 0.04em; background: var(--prata); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
.jt-texto { max-width: 31rem; margin-top: clamp(1.25rem, 2.5vw, 1.75rem); font-size: clamp(1rem, 0.9rem + 0.35vw, 1.125rem); line-height: 1.5; color: #F6F8FCB8; text-wrap: pretty; }
.jt-texto b { font-weight: 400; color: #F6F8FC; }
.jt-acao { display: grid; justify-items: start; gap: 0.75rem; margin-top: clamp(1.75rem, 3vw, 2.25rem); }
.jt-cta { height: 3rem; padding-inline: 1.75rem; }
.jt-nota { font-size: 0.75rem; color: #F6F8FCB8; }
@media (min-width: 640px) and (max-width: 1023px) {
  .jt-lado { --luz-x: 72%; --luz-y: 32%; --luz-tam: 22rem; min-height: 20rem; }
}
@media (min-width: 1024px) {
  .jt-ficha { grid-template-columns: minmax(0, 0.84fr) minmax(0, 1.16fr); }
  .jt-lado { --luz-x: 60%; --luz-y: 34%; --luz-tam: 27rem; grid-area: 1 / 2; min-height: 0; border-radius: 0 var(--c-raio) var(--c-raio) 0; }
  .jt-corpo { grid-area: 1 / 1; padding-block: clamp(2.5rem, 4vw, 3.5rem); }
}
@media (max-width: 767px) { .jt-ficha { width: calc(100% - 2.5rem); } }
@media (max-width: 639px) {
  .jt-acao, .jt-cta { justify-self: stretch; width: 100%; }
}
</style>
