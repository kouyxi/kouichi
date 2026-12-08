<script setup lang="ts">
// Faixa de marcas (molde: "Marcas que confiam na Human"). Só os dois sites
// que estão no ar; o resto é lugar marcado para logo de cliente de verdade.
const marcas = ['Tenda Oriental', '[LOGO DE CLIENTE]', 'Gabo Garcia', '[LOGO DE CLIENTE]', '[LOGO DE CLIENTE]', '[LOGO DE CLIENTE]']
// a faixa repete a lista para o laço de translateX(-50%) fechar sem emenda
const trilho = [...marcas, ...marcas]
</script>

<template>
  <section class="mc" aria-labelledby="mc-h">
    <p id="mc-h" class="mc-tit">Negócios com site feito pelo estúdio</p>
    <ul class="sr-only">
      <li>Tenda Oriental</li>
      <li>Gabo Garcia Gallery</li>
    </ul>
    <div v-for="v in [0, 1]" :key="v" class="mc-janela" :class="{ volta: v }" aria-hidden="true">
      <div class="mc-trilho">
        <span v-for="(m, i) in trilho" :key="i" class="mc-logo" :class="{ 'c-falta': m.startsWith('[') }">{{ m }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mc { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1.5rem; padding: 2rem 0 3.5rem; background: var(--c-noite); color: #fff; overflow: hidden; }
.mc-tit { font-size: 0.75rem; line-height: 1.5; text-align: center; color: #A0ACBB; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.mc-janela { -webkit-mask-image: linear-gradient(90deg, transparent, #000 18%, #000 82%, transparent); mask-image: linear-gradient(90deg, transparent, #000 18%, #000 82%, transparent); }
.mc-janela.volta { display: none; }
.mc-trilho { --gap: 2.25rem; display: flex; align-items: center; gap: var(--gap); width: max-content; animation: mc-passa 40s linear infinite; }
.mc-logo { display: grid; place-items: center; min-width: 6.5rem; height: 3rem; font-size: 1.25rem; font-weight: 500; letter-spacing: -0.03em; white-space: nowrap; }
.mc-logo.c-falta { font-size: 0.6875rem; letter-spacing: 0; }
@keyframes mc-passa { to { transform: translateX(calc(-50% - var(--gap) / 2)); } }
@media (max-width: 639px) {
  .mc { gap: 1.5rem; padding-top: 3rem; }
  .mc-janela.volta { display: block; }
  .mc-janela.volta .mc-trilho { animation-direction: reverse; animation-duration: 21s; }
  .mc-trilho { --gap: 1.5rem; animation-duration: 24s; }
  .mc-logo { height: 2.25rem; min-width: 5rem; font-size: 1rem; }
}
@media (prefers-reduced-motion: reduce) {
  .mc-trilho { animation: none; }
  .mc-janela.volta { display: none; }
  .mc-janela { -webkit-mask-image: none; mask-image: none; padding-inline: var(--c-folga); }
  .mc-trilho { flex-wrap: wrap; justify-content: center; width: auto; row-gap: 0.25rem; }
  .mc-logo:nth-child(n + 7) { display: none; }
}
</style>
