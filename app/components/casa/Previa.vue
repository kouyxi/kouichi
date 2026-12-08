<script setup lang="ts">
// "PRÉVIA" (molde: o céu da Masterclass da Human). Céu azul, palavra
// gigante de prata, o retrato do Victor subindo de baixo, e dois cartões
// de vidro canelado embaixo.
const ceu = ref<HTMLElement>()
const estado = ref<'espera' | 'pronto'>('pronto')
onMounted(() => {
  if (!ceu.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  estado.value = 'espera'
  const io = new IntersectionObserver(([e]) => {
    if (e?.isIntersecting) { estado.value = 'pronto'; io.disconnect() }
  }, { rootMargin: '0px 0px -25% 0px' })
  io.observe(ceu.value)
  onBeforeUnmount(() => io.disconnect())
})
const cartoes = [
  { cls: 'zap', rot: 'Atendimento', bat: 'Respondo no mesmo dia', sub: 'eu mesmo, sem atendente', leg: 'Do primeiro oi ao site no ar, a conversa é comigo pelo WhatsApp.', nome: 'WhatsApp' },
  { cls: 'ajuste', rot: 'Incluído no preço', bat: 'Duas rodadas', sub: 'de ajuste no site pronto', leg: '', nome: 'Ajustes' }
]
</script>

<template>
  <section id="previa" class="pv" aria-labelledby="pv-h">
    <div ref="ceu" class="pv-ceu" :data-estado="estado">
      <span class="pv-grao" aria-hidden="true" />
      <img class="pv-contraluz" src="/img/marca/glifo-640.webp" alt="" width="640" height="640" loading="lazy" decoding="async" />
      <div class="pv-cabeca">
        <div class="pv-esq">
          <p class="pv-rot"><img class="pv-mono" src="/img/marca/glifo.webp" alt="" width="160" height="160" loading="lazy" decoding="async" />Prévia · antes de pagar</p>
          <h2 id="pv-h" class="pv-tit">Você vê o site pronto <span>antes de pagar qualquer coisa</span></h2>
        </div>
        <div class="pv-lado">
          <p class="c-pilula">Sem custo · sem compromisso</p>
          <p class="pv-apoio">Não gostou, não paga.</p>
        </div>
      </div>
      <p class="pv-palavra" aria-hidden="true">Prévia</p>
      <img class="pv-retrato" src="/img/kouichi-recorte.webp" alt="Victor Kouichi, quem desenha e programa os sites" width="800" height="999" loading="lazy" decoding="async" />
    </div>

    <div class="pv-cartoes">
      <article v-for="c in cartoes" :key="c.cls" class="pv-c" :class="`pv-c-${c.cls}`">
        <span class="pv-sup" aria-hidden="true" />
        <img class="pv-luz" src="/img/marca/glifo-640.webp" alt="" width="640" height="640" loading="lazy" decoding="async" />
        <p class="pv-c-topo">{{ c.rot }}</p>
        <div class="pv-c-corpo">
          <p class="pv-bat">{{ c.bat }} <span>{{ c.sub }}</span></p>
          <p v-if="c.leg" class="pv-leg">{{ c.leg }}</p>
        </div>
        <h3 class="pv-nome">{{ c.nome }}</h3>
      </article>
    </div>
  </section>
</template>

<style scoped>
.pv { position: relative; z-index: 3; padding: clamp(3rem, 8vw, 6rem) 0 var(--c-sec); background: var(--c-noite); }
.pv-ceu {
  --trio: clamp(16rem, 30vw, 27rem);
  --tam: 14.5vw;
  --deriva: 3%;
  --cobre: calc(var(--tam) * 0.25);
  --luz: calc(var(--trio) * 1.7);
  --curva: cubic-bezier(0.22, 1, 0.36, 1);
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  overflow: clip;
  padding-bottom: calc(var(--trio) - var(--cobre));
  color: #F6F8FC;
  background:
    linear-gradient(180deg, var(--c-noite), transparent 7rem),
    radial-gradient(46% 52% at 50% 82%, #5680ECA8, transparent 72%),
    radial-gradient(42% 48% at 12% 26%, #C3B7F24D, transparent 70%),
    radial-gradient(36% 42% at 90% 18%, #8FC6E84D, transparent 70%),
    radial-gradient(28% 30% at 78% 66%, #F0C4E424, transparent 70%),
    linear-gradient(180deg, #324886 0%, #2C4690 22%, #284391 40%, #22398A 56%, #1A2F71 72%, #0F1D48 88%, #05080F 100%);
}
.pv-grao { position: absolute; inset: 0; z-index: 0; background: var(--c-grao); opacity: 0.14; mix-blend-mode: overlay; pointer-events: none; }
.pv-contraluz {
  position: absolute;
  z-index: 0;
  left: calc(50% - var(--luz) / 2);
  bottom: calc(var(--trio) * 0.74 - var(--luz) / 2);
  width: var(--luz);
  height: auto;
  max-width: none;
  aspect-ratio: 1;
  opacity: 0.9;
  mix-blend-mode: screen;
  pointer-events: none;
  mask-image: radial-gradient(#000 6%, transparent 32%);
}
.pv-cabeca { position: relative; z-index: 3; display: grid; justify-items: center; gap: 1.25rem; width: var(--c-texto); margin-inline: auto; padding-top: clamp(2.5rem, 5vw, 4.5rem); text-align: center; }
.pv-esq { display: grid; justify-items: inherit; }
.pv-rot { display: inline-flex; align-items: center; gap: 0.625rem; font-size: 11px; font-weight: 500; letter-spacing: 0.02em; text-transform: uppercase; color: rgb(246 248 252 / 0.76); }
.pv-mono { width: 1.75rem; height: 1.75rem; padding: 0.3rem; border-radius: 999px; box-shadow: inset 0 0 0 1px rgb(246 248 252 / 0.5); mix-blend-mode: screen; object-fit: contain; }
.pv-tit { max-width: 24rem; margin-top: 1rem; font-size: clamp(1.875rem, 3vw, 2.625rem); font-weight: 400; line-height: 1.04; letter-spacing: -0.045em; text-wrap: balance; }
.pv-tit span { display: block; color: rgb(221 230 248 / 0.7); }
.pv-lado { display: grid; justify-items: center; gap: 1rem; }
.pv-apoio { max-width: 22rem; font-size: 0.9375rem; line-height: 1.55; color: rgb(246 248 252 / 0.92); text-wrap: balance; }
.pv-palavra {
  position: relative;
  z-index: 1;
  left: 50%;
  width: max-content;
  margin-top: calc(clamp(1.5rem, 3vw, 2.75rem) - 0.2em);
  padding-top: 0.2em;
  font-size: var(--tam);
  font-weight: 400;
  line-height: 0.74;
  letter-spacing: -0.06em;
  text-transform: uppercase;
  white-space: nowrap;
  background: var(--c-prata-viva);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  transform: translate(calc(-50% - 0.03em));
}
.pv-retrato {
  position: absolute;
  z-index: 2;
  bottom: 0;
  left: 50%;
  width: auto;
  max-width: none;
  height: calc(var(--trio) * 1.22);
  object-fit: contain;
  object-position: center bottom;
  transform: translate(-50%);
  mask-image: linear-gradient(#000 78%, transparent);
}
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .pv-palavra { animation: pv-deriva linear both; animation-timeline: view(); }
  }
  .pv-retrato { transform-origin: 50% 100%; transition: opacity 1.2s var(--curva), translate 1.4s var(--curva), scale 1.4s var(--curva); transition-delay: 0.14s; }
  .pv-contraluz { transition: opacity 1.6s var(--c-ease), scale 1.8s var(--curva); }
  .pv-ceu[data-estado='espera'] .pv-retrato { opacity: 0; translate: 0 34%; scale: 1.06; }
  .pv-ceu[data-estado='espera'] .pv-contraluz { opacity: 0; scale: 0.55; }
}
@keyframes pv-deriva {
  from { transform: translate(calc(-50% - 0.03em + var(--deriva))); }
  to { transform: translate(calc(-50% - 0.03em - var(--deriva))); }
}

/* cartões de vidro canelado */
.pv-cartoes { display: grid; gap: 1.5rem; width: var(--c-larga); margin: clamp(2rem, 4.2vw, 3.75rem) auto 0; }
.pv-c {
  --respiro: clamp(1.5rem, 3vw, 2.5rem);
  container-type: inline-size;
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-rows: auto 1fr auto;
  gap: 1.5rem;
  min-height: clamp(19rem, 25vw, 22rem);
  padding: var(--respiro) var(--respiro) clamp(1rem, 2vw, 1.75rem);
  overflow: hidden;
  border-radius: var(--c-raio);
  background: #070C14;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.22), inset 0 0 0 1px rgb(255 255 255 / 0.08);
  color: #F6F8FC;
}
.pv-c-zap { --onde: 84% 50%; }
.pv-c-ajuste { --onde: 86% 34%; }
.pv-sup {
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    radial-gradient(62% 78% at var(--onde), #4C78E694, transparent 70%),
    radial-gradient(50% 60% at 0% 100%, #C3B7F233, transparent 70%),
    radial-gradient(45% 50% at 100% 0%, #8FC6E838, transparent 70%),
    linear-gradient(160deg, #31498D 0%, #243C82 50%, #0E1C49 100%);
}
.pv-sup::before, .pv-sup::after { content: ''; position: absolute; inset: 0; }
.pv-sup::before {
  opacity: 0.45;
  background:
    linear-gradient(90deg, #040A1752, transparent 30%, #060C1A33 57%, #989FC23B 90%, transparent),
    repeating-linear-gradient(90deg, #ADBED824 0, #6B7EA20D 1px, transparent 4px, #03081433 10px, #03081447 12px, #ADBED824 13px);
}
.pv-sup::after { background: linear-gradient(180deg, transparent 48%, #050A1E42); }
.pv-luz {
  --tam: calc(100cqi * 0.5);
  position: absolute;
  z-index: 0;
  left: calc(100cqi * 0.84 - var(--tam) / 2);
  top: calc(50% - var(--tam) / 2);
  width: var(--tam);
  height: auto;
  max-width: none;
  aspect-ratio: 1;
  opacity: 0.8;
  mix-blend-mode: screen;
  pointer-events: none;
  transform: rotate(8deg);
  mask-image: radial-gradient(circle, #000 30%, transparent 68%);
}
.pv-c-ajuste .pv-luz { left: calc(100cqi * 0.86 - var(--tam) / 2); top: calc(34% - var(--tam) / 2); transform: rotate(-14deg) scaleX(-1); }
.pv-c-topo, .pv-c-corpo, .pv-nome { position: relative; z-index: 1; }
.pv-c-topo { font-size: 11px; letter-spacing: 0.02em; text-transform: uppercase; color: rgb(246 248 252 / 0.86); }
.pv-c-corpo { align-self: end; display: grid; gap: 0.75rem; }
.pv-bat { font-size: clamp(1.375rem, 2vw, 1.875rem); line-height: 1.08; letter-spacing: -0.035em; text-wrap: balance; color: #fff; }
.pv-bat span { display: block; color: rgb(221 230 248 / 0.74); }
.pv-leg { max-width: 28rem; font-size: 0.8125rem; line-height: 1.625; color: rgb(246 248 252 / 0.78); text-wrap: pretty; }
.pv-nome {
  margin: 0 0 -0.06em -0.04em;
  font-size: clamp(2.25rem, 4.08vw, 3.75rem);
  font-weight: 400;
  line-height: 0.8;
  letter-spacing: -0.06em;
  text-transform: uppercase;
  white-space: nowrap;
  background: var(--c-prata-viva);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

@media (min-width: 1024px) {
  .pv-cabeca { grid-template-columns: 1.4fr 1fr; place-items: end start; gap: 5rem; text-align: left; }
  .pv-lado { justify-items: start; }
  .pv-cartoes { grid-template-columns: 1.4fr 1fr; }
  .pv-c { min-height: 22rem; }
}
@media (max-width: 639px) {
  .pv-ceu { --trio: clamp(15rem, 64vw, 17.5rem); --tam: calc((100vw - 2.5rem) / 3.6); --deriva: 0%; --cobre: calc(var(--tam) * 0.18); --luz: calc(var(--trio) * 2); }
  .pv-palavra { line-height: 0.8; }
  .pv-c { min-height: 20rem; }
  .pv-luz { --tam: calc(100cqi * 0.6); left: calc(100cqi * 0.8 - var(--tam) / 2); top: calc(35% - var(--tam) / 2); }
  .pv-c-ajuste .pv-luz { left: calc(100cqi * 0.76 - var(--tam) / 2); top: calc(35% - var(--tam) / 2); }
}
</style>
