<script setup lang="ts">
// Depoimentos (molde: vídeos dos alunos). Ainda não há depoimento real:
// os cartões ficam marcados para preencher, nunca com texto inventado.
const trilho = ref<HTMLElement | null>(null)
const inicio = ref(true)
const fim = ref(false)
function medir() {
  const t = trilho.value
  if (!t) return
  inicio.value = t.scrollLeft < 4
  fim.value = t.scrollLeft + t.clientWidth > t.scrollWidth - 4
}
function andar(dir: number) {
  trilho.value?.scrollBy({ left: dir * 120, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
}
// o snap pode rolar o trilho antes da hidratação, sem evento: mede ao montar
onMounted(medir)
</script>

<template>
  <section class="dp" aria-labelledby="dp-h">
    <h2 id="dp-h" class="dp-tit">O que os clientes<br /><span class="c-prata">estão dizendo</span></h2>
    <ul ref="trilho" class="dp-trilho" @scroll.passive="medir">
      <li v-for="n in 5" :key="n" class="dp-capa">
        <span class="dp-moldura"><span class="c-falta">[DEPOIMENTO EM VÍDEO]</span></span>
        <span class="dp-nome c-falta">[NOME]</span>
      </li>
    </ul>
    <div class="dp-setas">
      <button type="button" aria-label="Anterior" :disabled="inicio" @click="andar(-1)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" /></svg></button>
      <button type="button" aria-label="Próximo" :disabled="fim" @click="andar(1)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 6 6 6-6 6" /></svg></button>
    </div>
  </section>
</template>

<style scoped>
.dp { background: var(--c-noite); color: #fff; text-align: center; }
.dp-tit { margin-bottom: 2.4rem; font-size: clamp(1.875rem, 3vw, 2.625rem); font-weight: 400; line-height: 1.02; letter-spacing: -0.045em; }
.dp-trilho { display: flex; justify-content: center; gap: 1rem; margin: 0; padding: 0 1.25rem; list-style: none; }
.dp-capa { flex: 0 0 140px; display: flex; flex-direction: column; align-items: center; gap: 0.5rem; }
.dp-moldura { display: grid; place-items: center; width: 100%; aspect-ratio: 9 / 16; padding: 0.5rem; border-radius: 8px; background: #070C14; border: 1px dashed rgb(246 237 153 / 0.35); font-size: 0.6875rem; line-height: 1.4; }
.dp-nome { font-size: 0.875rem; line-height: 1.25; }
.dp-setas { display: none; }
@media (max-width: 767px) {
  .dp-tit { margin-bottom: 1.5rem; }
  .dp-trilho { justify-content: flex-start; gap: 0.625rem; overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding-inline: 1.25rem; scrollbar-width: none; }
  .dp-trilho::-webkit-scrollbar { display: none; }
  .dp-capa { flex-basis: 110px; scroll-snap-align: start; }
  .dp-moldura { border-radius: 6px; font-size: 0.625rem; }
  .dp-nome { font-size: 0.75rem; }
  .dp-setas { display: flex; justify-content: center; gap: 0.5rem; margin-top: 1rem; }
  .dp-setas button { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; border: 1px solid rgb(212 225 231 / 0.18); border-radius: 50%; background: rgb(212 225 231 / 0.04); color: #fff; }
  .dp-setas button:disabled { opacity: 0.35; }
  .dp-setas svg { width: 1rem; height: 1rem; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
}
</style>
