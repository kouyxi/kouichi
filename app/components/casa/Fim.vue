<script setup lang="ts">
// Próximo capítulo (molde: horizonte do fim da Human). Planeta, brilho e poeira
// em CSS; o pulso e a órbita só rodam com a seção na tela.
import { waLink } from '~/data/contato'
const wa = waLink('Oi, Kouichi! Quero a prévia do meu site. Meu negócio é ')
const atalhos = [
  { n: 'Trabalhos', h: '#trabalhos' },
  { n: 'Como funciona', h: '#previa' },
  { n: 'Preço', h: '#preco' },
  { n: 'Perguntas', h: '#faq' }
]
const raiz = ref<HTMLElement | null>(null)
const rodando = ref(false)
let io: IntersectionObserver | undefined
onMounted(() => {
  io = new IntersectionObserver(([e]) => { rodando.value = !!e?.isIntersecting })
  if (raiz.value) io.observe(raiz.value)
})
onBeforeUnmount(() => io?.disconnect())
</script>

<template>
  <section ref="raiz" class="fm" :class="{ rodando }" aria-labelledby="fm-h">
    <div class="fm-universo" aria-hidden="true">
      <div class="fm-ar" />
      <div class="fm-brilho" />
      <div class="fm-planeta"><div class="fm-luzes" /></div>
    </div>
    <div class="fm-convite">
      <KStudio class="fm-marca" aria-hidden="true" />
      <h2 id="fm-h" class="fm-tit">Sua prévia está <span>a uma mensagem</span></h2>
      <p class="fm-data">Agenda aberta · Goiânia</p>
      <a class="c-botao" :href="wa" target="_blank" rel="noopener" data-track="wa_fim">Ver minha prévia</a>
    </div>
    <nav class="fm-nav" aria-label="Atalhos da página">
      <a v-for="(a, i) in atalhos" :key="a.h" :href="a.h">
        <span class="fm-num">{{ String(i + 1).padStart(2, '0') }}</span>
        <span>{{ a.n }}</span>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 11.5l7-7M5.5 4.5h6v6" fill="none" stroke="currentColor" stroke-width="1.3" /></svg>
      </a>
    </nav>
  </section>
</template>

<style scoped>
.fm { position: relative; isolation: isolate; display: flex; flex-direction: column; align-items: center; height: 720px; padding: 126px 48px 0; overflow: hidden; background: var(--c-noite); color: #F1F2EF; }
.fm-universo { position: absolute; inset: 0; z-index: -1; overflow: hidden; pointer-events: none; -webkit-mask-image: linear-gradient(transparent 0, #000 clamp(3rem, 10svh, 7rem)); mask-image: linear-gradient(transparent 0, #000 clamp(3rem, 10svh, 7rem)); }
.fm-universo::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, transparent 74%, #06101A 100%); }
.fm-ar { position: absolute; inset: 0; background:
  radial-gradient(ellipse at 10% 72%, rgb(195 183 242 / 0.3), transparent 62%),
  radial-gradient(ellipse at 90% 74%, rgb(180 232 214 / 0.16), transparent 55%),
  linear-gradient(#030507 0%, #070C14 40%, #1B3F8F 66%, #8FC6E8 78%, #06101A 92%); }
.fm-brilho { position: absolute; inset: -8%; transform-origin: 50% 70%; opacity: 0.38; background:
  radial-gradient(ellipse 38% 18% at 76% 67%, rgb(182 164 216 / 0.36), rgb(133 149 201 / 0.16) 40%, transparent 78%),
  radial-gradient(ellipse 54% 10% at 50% 68%, rgb(212 225 231 / 0.45) 0%, rgb(212 225 231 / 0.22) 34%, transparent 78%),
  radial-gradient(ellipse 66% 30% at 50% 64%, rgb(40 77 105 / 0.8) 0%, rgb(19 41 72) 42%, transparent 76%);
  animation: fm-pulso 6s ease-in-out infinite paused; }
.fm-planeta { position: absolute; top: 68%; left: -25%; width: 150%; height: 42rem; overflow: hidden; border-top: 1px solid #D4E1E7; border-radius: 50%;
  background: radial-gradient(ellipse at 35% 0%, rgb(143 198 232 / 0.55), transparent 40%), linear-gradient(#3F6FC8 0%, #16307A 7%, #06101A 25%);
  box-shadow: 0 -2px 5px rgb(241 242 239 / 0.9), 0 -12px 28px rgb(143 198 232 / 0.65), 0 -35px 90px rgb(63 119 238 / 0.45); }
.fm-luzes { position: absolute; inset: 0; border-radius: inherit; opacity: 0.76; transform: scaleY(0.6); transform-origin: center top;
  -webkit-mask-image: linear-gradient(#000 0%, rgb(0 0 0 / 0.65) 18%, transparent 42%); mask-image: linear-gradient(#000 0%, rgb(0 0 0 / 0.65) 18%, transparent 42%); }
.fm-luzes::before { content: ''; position: absolute; inset: -15%; transform-origin: 50% 25%;
  background-image: radial-gradient(circle, rgb(241 242 239 / 0.78) 0.7px, transparent 1.3px), radial-gradient(circle, rgb(212 225 231 / 0.7) 0.6px, transparent 1.2px), radial-gradient(circle, rgb(140 170 189 / 0.7) 0.5px, transparent 1px), radial-gradient(ellipse, rgb(212 225 231 / 0.6) 0.7px, transparent 1.8px);
  background-size: 29px 23px, 37px 31px, 19px 41px, 53px 29px; background-position: 0 0, 9px 17px, 13px 4px, 21px 31px;
  animation: fm-orbita 60s ease-in-out infinite alternate paused; }
.fm.rodando .fm-brilho, .fm.rodando .fm-luzes::before { animation-play-state: running; }
@keyframes fm-pulso { 0%, 100% { opacity: 0.38; transform: translate3d(-4%, 2%, 0) scale(0.98); } 50% { opacity: 1; transform: translate3d(4%, -1%, 0) scale(1.1); } }
@keyframes fm-orbita { from { transform: translate3d(-7%, -1%, 0) rotate(-5deg); } to { transform: translate3d(7%, 1%, 0) rotate(5deg); } }

.fm-convite { display: flex; flex-direction: column; align-items: center; width: 100%; text-align: center; }
.fm-marca { width: 11rem; height: auto; margin-bottom: 2rem; color: #F1F2EF; }
.fm-tit { max-width: 12ch; font-size: clamp(2rem, 4.14vw, 4.75rem); font-weight: 400; line-height: 1.1; letter-spacing: -0.04em; text-wrap: pretty; }
.fm-tit span { white-space: nowrap; background: linear-gradient(115deg, #F1F2EF 12%, #D3CDF3 46%, #BCD9EE 78%, #F1F2EF 98%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
.fm-data { margin: 1.5rem 0; font-size: 11px; line-height: 1.5; letter-spacing: 0.02em; text-transform: uppercase; color: #A3ABB7; }

.fm-nav { position: relative; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); width: 100%; max-width: 72rem; margin-top: auto; border-top: 1px solid rgb(212 225 231 / 0.25); }
.fm-nav a { display: flex; align-items: center; justify-content: center; gap: 0.75rem; padding: 1.5rem 1rem; font-size: 14px; color: #F1F2EF; transition: background-color 0.15s var(--c-ease), transform 0.15s var(--c-ease); }
.fm-nav a + a { border-left: 1px solid rgb(212 225 231 / 0.25); }
.fm-num { font-size: 11px; letter-spacing: 0.02em; color: #A3ABB7; }
.fm-nav svg { flex: none; width: 1rem; opacity: 0.65; }
.fm-nav a:active { transform: scale(0.97); }
@media (hover: hover) and (pointer: fine) { .fm-nav a:hover { background: rgb(212 225 231 / 0.06); } }

@media (max-width: 767px) {
  .fm { height: 672px; padding: 80px 20px 0; }
  .fm-marca { width: 8.5rem; }
  .fm-planeta { top: 66%; left: -60%; width: 220%; }
  .fm-nav { grid-template-columns: 1fr 1fr; }
  .fm-nav a { justify-content: flex-start; padding: 1.5rem 0.75rem; }
  .fm-nav a:nth-child(3) { border-left: 0; }
  .fm-nav a:nth-child(n + 3) { border-top: 1px solid rgb(212 225 231 / 0.25); }
  .fm-num { display: none; }
  .fm-nav svg { margin-left: auto; }
}
@media (prefers-reduced-motion: reduce) {
  .fm-brilho, .fm-luzes::before { animation: none; }
}
</style>
