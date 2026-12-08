<script setup lang="ts">
// Baralho de telas (molde: o "universo de cursos" da Human). Um bloco alto
// com palco preso; a rolagem vira --p (0 a 1) e cada cartão vai da pilha em
// diagonal para um anel em volta do texto. Só transform e opacity.
const fotos = [
  '/img/trab-toalha.webp', '/img/trab-matiz.webp', '/img/proj-tenda.webp', '/img/previa/matiz-museu.webp',
  '/img/processo/previa.webp', '/img/processo/fachada.webp'
]
const N = 24
const cartas = Array.from({ length: N }, (_, i) => {
  const a = (i / N) * Math.PI * 2 - Math.PI / 2
  return {
    src: fotos[i % fotos.length]!,
    // pilha: de baixo-esquerda para cima-direita
    sx: (-1 + (2 * i) / (N - 1)) * 0.5,
    // anel: elipse
    ax: Math.cos(a),
    ay: Math.sin(a),
    giro: Math.round(Math.sin(a * 3) * 9),
    z: i
  }
})
const palco = ref<HTMLElement>()
const bloco = ref<HTMLElement>()
let raf = 0
function medir() {
  raf = 0
  const b = bloco.value
  if (!b) return
  const r = b.getBoundingClientRect()
  const curso = b.offsetHeight - window.innerHeight
  const bruto = curso > 0 ? -r.top / curso : 1
  const p = Math.min(1, Math.max(0, (bruto - 0.12) / 0.7))
  b.style.setProperty('--p', p.toFixed(4))
}
const agenda = () => { if (!raf) raf = requestAnimationFrame(medir) }
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  bloco.value?.setAttribute('data-movel', '')
  medir()
  window.addEventListener('scroll', agenda, { passive: true })
  window.addEventListener('resize', agenda)
  onBeforeUnmount(() => {
    window.removeEventListener('scroll', agenda)
    window.removeEventListener('resize', agenda)
    cancelAnimationFrame(raf)
  })
})
</script>

<template>
  <section ref="bloco" class="ba" aria-labelledby="ba-h">
    <div ref="palco" class="ba-palco">
      <span class="ba-luz" aria-hidden="true" />
      <div class="ba-meta" aria-hidden="true"><span>Kouichi Studio</span><span>Cada negócio, um site</span></div>
      <div class="ba-msg">
        <p class="c-rot">Sob medida</p>
        <h2 id="ba-h" class="ba-tit">Um site com a cara<br /><span class="c-prata">do seu negócio</span></h2>
        <p class="ba-txt">Pet shop, clínica, loja ou escritório<br />Cada um desenhado do zero</p>
        <a href="#trabalhos" class="c-botao vidro ba-cta">Ver trabalhos</a>
      </div>
      <ul class="ba-nuvem" aria-hidden="true">
        <li v-for="(c, i) in cartas" :key="i" class="ba-c" :style="{ '--sx': c.sx, '--ax': c.ax, '--ay': c.ay, '--giro': `${c.giro}deg`, zIndex: c.z }">
          <img :src="c.src" alt="" width="1200" height="750" loading="lazy" decoding="async" />
        </li>
      </ul>
      <p class="ba-dica" aria-hidden="true">Cada site, um negócio diferente <span>↓</span></p>
    </div>
  </section>
</template>

<style scoped>
.ba { --p: 1; position: relative; background: var(--c-noite); color: #F1F2EF; }
.ba[data-movel] { --p: 0; height: 245svh; }
.ba-palco { position: relative; isolation: isolate; height: 100svh; min-height: 36rem; overflow: clip; }
.ba[data-movel] .ba-palco { position: sticky; top: 0; }
.ba-luz { position: absolute; inset: 0; z-index: -1; pointer-events: none; background: radial-gradient(rgb(25 44 67 / 0.44), transparent 70%); mask-image: linear-gradient(transparent, #000 90px, #000 calc(100% - 90px), transparent); }
.ba-meta { position: absolute; z-index: 2; inset: 2.7rem 2.7rem auto; display: flex; justify-content: space-between; font-size: 11px; letter-spacing: 0.02em; text-transform: uppercase; color: #A5B0BD; pointer-events: none; }
.ba-msg {
  position: absolute;
  z-index: 2;
  top: 50%;
  left: 50%;
  width: min(32rem, 100% - 2.5rem);
  text-align: center;
  transform: translate(-50%, -50%);
  opacity: clamp(0, (var(--p) - 0.35) * 3, 1);
}
.ba-tit { margin-top: 1.25rem; font-size: var(--c-tit); font-weight: 400; line-height: 1.02; letter-spacing: -0.045em; }
.ba-tit .c-prata { display: inline-block; }
.ba-txt { margin-top: 1rem; font-size: 0.9375rem; line-height: 1.625; color: #A0ACBB; }
.ba-cta { margin-top: 1.5rem; min-height: 3rem; }
.ba-nuvem { position: absolute; inset: 0; z-index: 1; margin: 0; padding: 0; list-style: none; mask-image: linear-gradient(transparent, #000 90px, #000 calc(100% - 90px), transparent); }
.ba-c {
  --w: clamp(7.5rem, 16.75vw, 15rem);
  --rx: min(21vw, 19rem);
  --ry: min(40svh, 24rem);
  --kx: 27vw;
  --ky: -37svh;
  position: absolute;
  top: 50%;
  left: 50%;
  width: var(--w);
  margin: calc(var(--w) / -2.92) 0 0 calc(var(--w) / -2);
  transform:
    translate(
      calc((var(--sx) * var(--kx)) * (1 - var(--p)) + var(--ax) * var(--rx) * var(--p)),
      calc((var(--sx) * var(--ky) - 4svh) * (1 - var(--p)) + var(--ay) * var(--ry) * var(--p))
    )
    rotate(calc(var(--giro) * var(--p)))
    scale(calc(1 - 0.18 * var(--p)));
  will-change: transform;
}
.ba-c img { display: block; width: 100%; height: auto; aspect-ratio: 1.46; object-fit: cover; object-position: top center; border-radius: 8px; box-shadow: 0 10px 24px rgb(0 0 0 / 0.2), inset 0 0 0 1px rgb(255 255 255 / 0.1); }
.ba-dica { position: absolute; z-index: 2; left: 50%; bottom: 7.5rem; display: flex; align-items: center; gap: 0.75rem; font-size: 11px; letter-spacing: 0.02em; text-transform: uppercase; color: #A0ACBB; transform: translate(-50%); opacity: calc(1 - var(--p) * 3); white-space: nowrap; }
.ba-dica span { font-size: 1rem; }
@media (max-width: 1023px) {
  .ba-meta { display: none; }
}
@media (max-width: 639px) {
  .ba-c { --w: 22vw; --rx: 47vw; --ry: min(31svh, 17rem); --kx: 26vw; --ky: -14svh; }
  .ba[data-movel] { height: 171svh; }
}
</style>
