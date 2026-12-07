<script setup lang="ts">
// "Faço site para" (molde: "Você aprende a fazer" da Human). Três faixas
// que andam com a rolagem, só em CSS (animation-timeline: view()); onde o
// navegador não tem isso, ficam paradas. g = gelo, a = acesa.
type P = [string, string?]
const largo: P[][] = [
  [['Clínicas'], ['Pet shops', 'g'], ['Dentistas'], ['Restaurantes', 'ga'], ['Salões'], ['Lojas', 'ga'], ['Barbearias'], ['Academias', 'g'], ['Escolas'], ['Cafés', 'g']],
  [['Advogados', 'g'], ['Contadores'], ['Arquitetos', 'g'], ['Psicólogos', 'a'], ['Fotógrafos', 'g'], ['Imobiliárias'], ['Oficinas', 'ga'], ['Floriculturas'], ['Óticas', 'g'], ['Padarias']],
  [['Nutricionistas'], ['Estúdios', 'g'], ['Confeitarias', 'a'], ['Pousadas', 'g'], ['Autônomos'], ['Consultórios', 'ga'], ['Ateliês'], ['Hamburguerias', 'g'], ['Personal'], ['Lojas de bairro', 'g']]
]
const celular: P[][] = [
  [['Clínicas'], ['Pet shops', 'g'], ['Lojas', 'a'], ['Salões', 'g'], ['Dentistas'], ['Cafés', 'g']],
  [['Advogados', 'g'], ['Oficinas'], ['Imobiliárias', 'g'], ['Escritórios', 'a'], ['Óticas', 'g'], ['Padarias']],
  [['Estúdios'], ['Ateliês', 'g'], ['Consultórios', 'a'], ['Academias', 'g'], ['Cafés'], ['Pousadas', 'g']],
  [['Contadores', 'g'], ['Restaurantes', 'a'], ['Arquitetos', 'g'], ['Barbearias'], ['Escolas', 'g'], ['Floriculturas']],
  [['Psicólogos'], ['Confeitarias', 'g'], ['Autônomos', 'a'], ['Fotógrafos', 'g'], ['Personal'], ['Padarias', 'g']]
]
</script>

<template>
  <section class="pa" aria-labelledby="pa-h">
    <h2 id="pa-h" class="pa-tit">Faço site para</h2>
    <div v-for="(grupo, g) in [largo, celular]" :key="g" class="pa-faixas" :class="g ? 'pa-cel' : 'pa-largo'" aria-hidden="true">
      <div v-for="(linha, l) in grupo" :key="l" class="pa-faixa" :class="{ 'pa-volta': l % 2 === 1 }">
        <div class="pa-trilho">
          <template v-for="n in 2" :key="n">
            <template v-for="(p, i) in linha" :key="`${n}-${i}`">
              <span class="pa-p" :class="{ 'e-gelo': p[1]?.includes('g'), 'e-acesa': p[1]?.includes('a') }">{{ p[0] }}</span>
              <img class="pa-estrela" src="/img/marca/glifo.webp" alt="" width="160" height="160" loading="lazy" decoding="async" />
            </template>
          </template>
        </div>
      </div>
    </div>
    <p class="pa-leitor">Clínicas, pet shops, dentistas, restaurantes, salões, lojas, escritórios e outros negócios locais.</p>
  </section>
</template>

<style scoped>
.pa { position: relative; overflow: clip; padding: clamp(4rem, 9vw, 8rem) 0; background: var(--c-noite); }
.pa-tit {
  margin-bottom: clamp(1.75rem, 3.5vw, 3rem);
  padding-inline: var(--c-folga);
  font-size: clamp(1.875rem, 3vw, 2.625rem);
  font-weight: 400;
  line-height: 1.1;
  letter-spacing: -0.035em;
  text-align: center;
  color: var(--c-gelo);
}
.pa-faixas { display: grid; gap: clamp(0.25rem, 1vw, 0.75rem); }
.pa-cel { display: none; }
.pa-faixa { overflow: clip; }
.pa-trilho {
  display: flex;
  align-items: center;
  gap: 0.28em;
  width: max-content;
  font-size: clamp(2.25rem, 3.5vw, 3.75rem);
  line-height: 1.04;
  letter-spacing: -0.05em;
  white-space: nowrap;
  color: #fff;
  transform: translate(-12%);
}
.pa-volta .pa-trilho { transform: translate(-30%); }
.pa-p { padding-block: 0.06em; opacity: 0.4; }
.pa-p.e-gelo { color: var(--c-gelo); }
.pa-p.e-acesa { color: #fff; opacity: 1; }
.pa-estrela { flex-shrink: 0; width: 0.62em; height: 0.62em; mix-blend-mode: screen; mask-image: radial-gradient(#000 36%, transparent 62%); }
.pa-leitor { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .pa-trilho { animation: pa-ida linear both; animation-timeline: view(); animation-range: cover; }
    .pa-volta .pa-trilho { animation-name: pa-volta; }
  }
}
@keyframes pa-ida { from { transform: translate(-4%); } to { transform: translate(-24%); } }
@keyframes pa-volta { from { transform: translate(-38%); } to { transform: translate(-18%); } }
@media (max-width: 639px) {
  .pa-largo { display: none; }
  .pa-cel { display: grid; }
  .pa-trilho { font-size: 10vw; }
}
</style>
