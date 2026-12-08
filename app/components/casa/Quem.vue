<script setup lang="ts">
// Quem faz (molde: Professores). O cartão grande é o Victor; a grade de seis
// são as etapas do trabalho. Fotos de processo são ilustração (feitas no
// ChatGPT): não são clientes nem o Victor.
const etapas = [
  { n: 'Conversa', d: 'Você conta do seu negócio', img: 'conversa' },
  { n: 'Prévia', d: 'Grátis, antes de pagar', img: 'previa' },
  { n: 'Ajustes', d: 'Duas rodadas inclusas', img: 'rascunho' },
  { n: 'Aprovação', d: 'Só paga se aprovar', img: 'dona' },
  { n: 'No ar', d: 'De 5 a 15 dias úteis', img: 'noite' },
  { n: 'Depois', d: 'O site fica sendo seu', img: 'fachada' }
]
const chips = ['Design', 'Texto', 'Código', 'Publicação']
</script>

<template>
  <section class="qm" aria-labelledby="qm-h">
    <div class="qm-caixa">
      <div class="qm-topo">
        <div>
          <p class="c-rot">Quem faz</p>
          <h2 id="qm-h" class="qm-tit">Uma pessoa só<br /><span class="c-prata">do começo ao fim</span></h2>
        </div>
        <p class="qm-apoio">Design, texto, código e publicação, cada parte feita por quem vai te responder no WhatsApp</p>
      </div>

      <article class="qm-card">
        <span class="qm-sup" aria-hidden="true" />
        <div class="qm-foto">
          <img src="/img/hero-kouichi.webp" alt="Victor Kouichi, quem desenha e programa os sites" width="800" height="1000" loading="lazy" decoding="async" />
        </div>
        <div class="qm-copy">
          <p class="c-rot qm-eyebrow">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-12.5 0 2.5 2.5 4.5-5" /></svg>
            Victor Kouichi · design e código
          </p>
          <h3 class="qm-h3">Você fala direto<br /><span class="c-prata">com quem faz o site</span></h3>
          <p class="qm-texto">Do primeiro oi ao site no ar, é comigo que você conversa. Eu desenho, escrevo, programo e publico. Sem agência no meio e sem atendente</p>
          <ul class="qm-chips">
            <li v-for="c in chips" :key="c">{{ c }}</li>
          </ul>
        </div>
      </article>

      <ol class="qm-grade">
        <li v-for="e in etapas" :key="e.n">
          <figure>
            <div class="qm-quadro">
              <img :src="`/img/processo/${e.img}.webp`" alt="" width="476" height="472" loading="lazy" decoding="async" />
            </div>
            <figcaption>
              <h3 class="qm-nome">{{ e.n }}</h3>
              <p class="qm-papel">{{ e.d }}</p>
            </figcaption>
          </figure>
        </li>
      </ol>
      <p class="qm-mais"><span>Etapa por etapa, pelo WhatsApp</span></p>
    </div>
  </section>
</template>

<style scoped>
.qm { position: relative; overflow: hidden; padding: var(--c-sec) 0; background: var(--c-noite); color: #F1F2EF; }
.qm-caixa { width: var(--c-texto); margin-inline: auto; }
.qm-topo { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 2rem; margin-bottom: 2.5rem; }
.qm-topo > div { flex: 1 1 36rem; }
.qm-tit { margin-top: 1.5rem; font-size: var(--c-tit); font-weight: 400; line-height: 1.1; letter-spacing: -0.04em; text-wrap: pretty; }
.qm-apoio { flex: 0 0 auto; max-width: 20rem; margin-right: 7.9rem; font-size: 1rem; line-height: 1.625; color: #A5B0BD; }

.qm-card {
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: minmax(0, 24rem) minmax(0, 1fr);
  min-height: 32rem;
  margin-bottom: 3.5rem;
  overflow: hidden;
  border-radius: var(--c-raio);
  background: #070C14;
  color: #fff;
}
.qm-sup { position: absolute; inset: 0; z-index: -1; opacity: 0.68; background: radial-gradient(ellipse 140% 190% at 118% -35%, #101C2A 15%, #537286 29%, #1D3446 43%, #0E1D2A 51%, #3F5E74 61%, #132735 77%, #0B151F 94%); }
.qm-sup::before { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse 140% 190% at 118% -35%, transparent 28%, #C9DCE817 35%, #ABC9DB59 36%, transparent 42%, transparent 57%, #ABC9DB40 58%, transparent 68%), repeating-radial-gradient(ellipse 140% 190% at 118% -35%, #D4E1E70F 0, transparent 1px, transparent 7px); }
.qm-foto { min-height: 100%; overflow: hidden; -webkit-mask-image: linear-gradient(90deg, #000 62%, transparent); mask-image: linear-gradient(90deg, #000 62%, transparent); }
.qm-foto img { width: 100%; height: 100%; object-fit: cover; object-position: center top; filter: grayscale(1); }
.qm-copy { display: flex; flex-direction: column; justify-content: center; align-items: flex-start; padding: 2.5rem 3rem; }
.qm-eyebrow { display: inline-flex; align-items: center; gap: 0.5rem; font-weight: 400; color: #D4DBE8; }
.qm-eyebrow svg { width: 0.875rem; height: 0.875rem; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
.qm-h3 { margin-top: 1.25rem; font-size: clamp(2rem, 3.6vw, 3.25rem); font-weight: 400; line-height: 1.1; letter-spacing: -0.04em; }
.qm-texto { max-width: 46ch; margin-top: 1.25rem; font-size: 1rem; line-height: 1.625; color: #D4DBE8; text-wrap: balance; }
.qm-chips { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 1.25rem; padding: 0; list-style: none; }
.qm-chips li { padding: 0.5rem 0.875rem; border: 1px solid rgb(212 225 231 / 0.24); border-radius: 999px; background: rgb(212 225 231 / 0.08); font-size: 0.75rem; line-height: 1; }

.qm-grade { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 1.75rem 1.25rem; margin: 0; padding: 0; list-style: none; }
.qm-quadro { aspect-ratio: 4 / 5; overflow: hidden; border-radius: 14px; background: #0B1017; }
.qm-quadro img { width: 100%; height: 100%; object-fit: cover; filter: grayscale(1); }
figcaption { margin-top: 0.8rem; }
.qm-nome { font-size: 1rem; font-weight: 400; line-height: 1.5; }
.qm-papel { margin-top: 0.25rem; font-size: 0.75rem; line-height: 1.625; color: #A5B0BD; text-wrap: balance; }
.qm-mais { margin-top: 1.5rem; text-align: center; }
.qm-mais span { display: inline-block; padding: 0.2rem 0.55rem; border: 1px solid rgb(212 225 231 / 0.3); border-radius: 999px; background: rgb(212 225 231 / 0.06); font-size: 11px; letter-spacing: 0.02em; text-transform: uppercase; color: #D4DBE8; }

@media (max-width: 1023px) {
  .qm-grade { grid-template-columns: repeat(3, minmax(0, 1fr)); column-gap: 0.75rem; }
  .qm-nome { font-size: clamp(0.75rem, 3vw, 0.875rem); }
  .qm-apoio { margin-right: 0; }
}
@media (max-width: 767px) {
  .qm-card { grid-template-columns: minmax(0, 1fr); min-height: 0; }
  .qm-foto img { object-position: center 32%; }
  .qm-foto { aspect-ratio: 4 / 3; -webkit-mask-image: linear-gradient(180deg, #000 55%, transparent); mask-image: linear-gradient(180deg, #000 55%, transparent); }
  .qm-copy { margin-top: -3rem; padding: 0 1.25rem 1.5rem; }
}
@media (max-width: 639px) {
  .qm-topo { margin-bottom: 2.5rem; }
  .qm-grade { column-gap: 0.5rem; row-gap: 1.5rem; }
  .qm-nome { font-size: clamp(0.875rem, 3.6vw, 1rem); }
  .qm-h3 { font-size: 2.05rem; }
}
</style>
