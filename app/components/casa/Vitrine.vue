<script setup lang="ts">
// "Chega de site genérico" (molde: o filme do Human Soul). No lugar do
// vídeo, uma parede inclinada de telas dos trabalhos, andando devagar.
const telas = [
  { src: '/img/trab-toalha.webp', w: 1200, h: 750 },
  { src: '/img/trab-matiz-cel.webp', w: 360, h: 779 },
  { src: '/img/previa/matiz-museu.webp', w: 1672, h: 941 },
  { src: '/img/proj-tenda.webp', w: 1200, h: 750 },
  { src: '/img/trab-toalha-cel.webp', w: 360, h: 779 },
  { src: '/img/trab-matiz.webp', w: 1200, h: 750 }
]
const filas = [telas, [...telas.slice(3), ...telas.slice(0, 3)]]
</script>

<template>
  <section class="vi" aria-labelledby="vi-h">
    <div class="vi-caixa">
      <p class="vi-nome"><KStudio class="vi-logo" aria-label="Kouichi Studio" /></p>
      <div class="vi-filme">
        <div class="vi-parede" aria-hidden="true">
          <div v-for="(f, i) in filas" :key="i" class="vi-fila" :class="{ 'vi-volta': i }">
            <template v-for="n in 2" :key="n">
              <img v-for="s in f" :key="`${n}${s.src}`" class="vi-tela" :class="{ 'e-cel': s.h > s.w }" :src="s.src" alt="" :width="s.w" :height="s.h" loading="lazy" decoding="async" />
            </template>
          </div>
        </div>
      </div>
      <div class="vi-legenda">
        <h2 id="vi-h" class="vi-tit">Chega de site genérico</h2>
        <p class="vi-txt">Cada site sai do zero, com a cara do seu negócio. Nada de modelo pronto com a sua logo em cima.</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.vi { position: relative; z-index: 3; padding: 0 0 var(--c-sec); background: var(--c-noite); scroll-margin-top: 1rem; }
.vi-caixa { position: relative; width: var(--c-larga); margin-inline: auto; }
.vi-filme { position: relative; aspect-ratio: 2 / 1; overflow: hidden; border-radius: var(--c-raio); background: #000; perspective: 1400px; }
.vi-filme::after { content: ''; position: absolute; inset: 0; z-index: 3; border-radius: inherit; pointer-events: none; box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.08); background: linear-gradient(90deg, #000 4%, rgb(0 0 0 / 0.72) 30%, transparent 52%); }
.vi-nome { margin: 0 0 1.25rem; display: grid; justify-items: center; line-height: 0; }
.vi-logo { width: 12rem; height: auto; color: #F0F0F0; }
.vi-parede {
  position: absolute;
  inset: -4% -10% -4% 34%;
  display: grid;
  align-content: center;
  gap: 1.6vw;
  transform: rotateY(-22deg) rotateX(6deg) rotateZ(-2deg);
  transform-origin: 0 50%;
}
.vi-fila { display: flex; gap: 1.6vw; width: max-content; }
.vi-tela.e-cel { aspect-ratio: 9 / 16; }
.vi-tela {
  flex: none;
  width: auto;
  height: clamp(7rem, 18vw, 16rem);
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: top center;
  border-radius: 0.75rem;
  box-shadow: 0 1.5rem 3rem -1rem rgb(0 0 0 / 0.8), inset 0 0 0 1px rgb(255 255 255 / 0.1);
}
@media (prefers-reduced-motion: no-preference) {
  .vi-fila { animation: vi-anda 60s linear infinite; }
  .vi-volta { animation-direction: reverse; }
}
@keyframes vi-anda { to { transform: translateX(-50%); } }
.vi-legenda { display: grid; justify-items: center; gap: 0.75rem; margin-top: 1.25rem; padding-top: 1.25rem; border-top: 1px solid rgb(255 255 255 / 0.1); text-align: center; }
.vi-tit { font-size: clamp(1.875rem, 3vw, 2.625rem); font-weight: 400; line-height: 1; letter-spacing: -0.04em; color: #fff; }
.vi-txt { max-width: 26rem; font-size: 1rem; line-height: 1.5; color: var(--c-suave); text-wrap: balance; }
@media (min-width: 768px) {
  .vi-nome { position: absolute; z-index: 4; top: clamp(1.25rem, 2.6vw, 2.5rem); left: clamp(1.25rem, 2.6vw, 2.5rem); margin: 0; justify-items: start; }
  .vi-logo { width: clamp(11rem, 15vw, 15rem); }
  .vi-legenda { grid-template-columns: 1fr auto; place-items: end stretch; gap: 2rem; text-align: left; }
  .vi-txt { font-size: 1.0625rem; text-align: right; }
}
</style>
