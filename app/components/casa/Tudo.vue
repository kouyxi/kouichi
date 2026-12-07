<script setup lang="ts">
// "Tudo num lugar só" (molde: o manifesto da Human). Seis painéis em fila;
// o aberto cresce e mostra a tela, os outros ficam com o nome em pé.
// Os três primeiros são trabalhos de verdade (um real, duas demos); os
// outros mostram o símbolo, como os painéis sem vídeo da Human.
const tipos = [
  { area: 'Pet shop e banho e tosa', nome: 'Pet shop', txt: 'Porte, serviço e dia escolhidos no site, pedido pronto no WhatsApp', img: '/img/trab-toalha.webp', luz: '72%' },
  { area: 'Saúde e estética', nome: 'Clínica', txt: 'A clínica explicada sala por sala, avaliação marcada no WhatsApp', img: '/img/trab-matiz.webp', luz: '42%' },
  { area: 'Comércio de bairro', nome: 'Loja', txt: 'Catálogo com busca e filtro, pedido montado no site', img: '/img/proj-tenda.webp', luz: '62%' },
  { area: 'Advocacia e contabilidade', nome: 'Escritório', txt: 'Áreas de atuação claras e um jeito simples de chamar', img: '', luz: '30%' },
  { area: 'Beleza', nome: 'Salão', txt: 'Serviços, preços e horário marcado sem ligação', img: '', luz: '56%' },
  { area: 'Comida', nome: 'Restaurante', txt: 'Cardápio no celular e pedido direto no WhatsApp', img: '', luz: '36%' }
]
const extras = [['Mais de 5 páginas', 'Landing page'], ['Catálogo', 'Cardápio']]
const ativa = ref(0)
const largo = ref(true)
onMounted(() => {
  const mq = window.matchMedia('(min-width: 640px)')
  largo.value = mq.matches
  mq.addEventListener('change', (e) => (largo.value = e.matches))
})
</script>

<template>
  <section id="tudo" class="tu" aria-labelledby="tu-h">
    <div class="tu-capa">
      <div class="tu-luz" aria-hidden="true"><i /></div>
      <h2 id="tu-h" class="c-tit tu-tit">
        Design, texto, código e publicação<br />
        <span class="c-prata tu-prata"><span class="tu-cola">Tudo<img class="c-glifo" src="/img/marca/glifo.webp" alt="" width="160" height="160" loading="lazy" decoding="async" /></span>num lugar só</span>
      </h2>
      <p class="c-pilula tu-etiqueta">Sem mensalidade obrigatória</p>
    </div>

    <p class="c-rot tu-rot">Tipos de site</p>
    <ul class="tu-lista">
      <li
        v-for="(t, i) in tipos"
        :key="t.nome"
        class="tu-p"
        :class="{ 'e-ativa': ativa === i }"
        :style="{ '--luz': t.luz }"
        @mouseenter="largo && (ativa = i)"
      >
        <button type="button" class="tu-aba" :aria-expanded="ativa === i" :aria-label="t.nome" @click="ativa = i" @focus="ativa = i" />
        <span class="tu-brilho" aria-hidden="true" />
        <span class="tu-num" aria-hidden="true">0{{ i + 1 }}</span>
        <span class="tu-vert" aria-hidden="true">{{ t.nome }}</span>
        <div class="tu-aberta">
          <div class="tu-tela" aria-hidden="true">
            <img v-if="t.img" :src="t.img" alt="" width="1200" height="750" loading="lazy" decoding="async" />
            <img v-else class="tu-estrela" src="/img/marca/glifo.webp" alt="" width="160" height="160" loading="lazy" decoding="async" />
          </div>
          <div class="tu-corpo">
            <p class="tu-area">{{ t.area }}</p>
            <h3 class="tu-nome c-prata">{{ t.nome }}</h3>
            <p class="tu-txt">{{ t.txt }}</p>
          </div>
        </div>
      </li>
    </ul>

    <div class="tu-extras">
      <span class="c-pilula">Sob consulta</span>
      <span class="tu-nomes">
        <template v-for="(linha, l) in extras" :key="l">
          <img v-if="l" class="tu-ex-estrela tu-ex-entre" src="/img/marca/glifo.webp" alt="" width="160" height="160" loading="lazy" decoding="async" />
          <span class="tu-linha">
            <span class="tu-ex">{{ linha[0] }}</span>
            <img class="tu-ex-estrela" src="/img/marca/glifo.webp" alt="" width="160" height="160" loading="lazy" decoding="async" />
            <span class="tu-ex">{{ linha[1] }}</span>
          </span>
        </template>
      </span>
    </div>
  </section>
</template>

<style scoped>
.tu { position: relative; padding-bottom: var(--c-sec); background: var(--c-noite); color: #F1F2EF; }
.tu-capa {
  position: relative;
  isolation: isolate;
  display: grid;
  place-items: center;
  align-content: center;
  min-height: clamp(24rem, 58svh, 38rem);
  padding: clamp(3.5rem, 7vw, 6rem) 0 clamp(5.5rem, 10vw, 8.5rem);
  overflow: hidden;
  text-align: center;
}
/* a faixa de luz atravessando por trás do título */
.tu-luz {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  overflow: hidden;
  mask-image: linear-gradient(transparent 0, #000 90px, #000 calc(100% - 90px), transparent);
}
.tu-luz i {
  position: absolute;
  inset: -12% -6%;
  background:
    radial-gradient(30% 9% at 10% 58%, rgb(240 245 250 / 0.8), transparent 72%),
    radial-gradient(48% 16% at 26% 63%, rgb(214 224 236 / 0.55), transparent 72%),
    radial-gradient(44% 18% at 55% 70%, rgb(205 196 232 / 0.4), transparent 74%),
    radial-gradient(40% 16% at 84% 78%, rgb(176 166 210 / 0.32), transparent 74%),
    radial-gradient(90% 34% at 45% 70%, rgb(120 135 180 / 0.22), transparent 78%);
  rotate: 5deg;
  filter: blur(8px);
}
.tu-luz::after { content: ''; position: absolute; inset: 0; background: var(--c-grao); opacity: 0.1; mix-blend-mode: overlay; }
@media (prefers-reduced-motion: no-preference) {
  .tu-luz i { animation: tu-verniz 24s ease-in-out infinite alternate; }
}
@keyframes tu-verniz { to { transform: translate(-3%, 2%) scale(1.06); } }
.tu-tit { width: var(--c-texto); color: #fff; }
.tu-cola { white-space: nowrap; }
.tu-etiqueta { margin-top: clamp(1.125rem, 2.2vw, 1.75rem); }

.tu-rot { margin-bottom: 1.25rem; text-align: center; }
.tu-lista {
  display: flex;
  gap: 0.5rem;
  width: var(--c-larga);
  height: clamp(32rem, 76svh, 44rem);
  margin: 0 auto;
  padding: 0;
  list-style: none;
}
.tu-p {
  --cor: rgb(76 120 230 / 0.52);
  position: relative;
  isolation: isolate;
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  border-radius: var(--c-raio);
  background:
    radial-gradient(140% 52% at 50% var(--luz), var(--cor), transparent 72%),
    linear-gradient(180deg, #121D42 0%, #0D1735 55%, #080E24 100%);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.18), inset 0 0 0 1px rgb(255 255 255 / 0.07);
  color: #fff;
  cursor: pointer;
  transition: flex-grow 0.3s var(--c-ease);
}
/* as nervuras de vidro e o grão */
.tu-p::before, .tu-p::after { content: ''; position: absolute; inset: 0; z-index: -1; pointer-events: none; }
.tu-p::before { background: repeating-linear-gradient(90deg, rgb(255 255 255 / 0.035) 0 1px, transparent 1px 0.875rem); }
.tu-p::after { background: var(--c-grao); opacity: 0.12; mix-blend-mode: overlay; }
.tu-aba { position: absolute; inset: 0; z-index: 3; width: 100%; background: none; border: 0; cursor: pointer; }
.tu-p.e-ativa .tu-aba { cursor: default; }
.tu-aba:focus-visible { outline: 2px solid var(--c-gelo); outline-offset: 2px; border-radius: var(--c-raio); }
.tu-brilho { position: absolute; inset: 0; z-index: -1; background: radial-gradient(90% 34% at 50% var(--luz), rgb(255 255 255 / 0.16), transparent 70%); opacity: 0; transition: opacity 0.3s var(--c-ease); }
.tu-num { position: absolute; top: 1.25rem; left: 1.25rem; font-size: 11px; letter-spacing: 0.12em; font-variant-numeric: tabular-nums; color: rgb(246 248 252 / 0.72); transition: opacity 0.3s var(--c-ease); }
.tu-vert {
  position: absolute;
  bottom: 1.25rem;
  left: 50%;
  writing-mode: vertical-rl;
  transform: translate(-50%) rotate(180deg);
  font-size: clamp(1.75rem, 2.6vw, 2.75rem);
  line-height: 1;
  letter-spacing: -0.035em;
  white-space: nowrap;
  color: rgb(246 248 252 / 0.92);
  transition: opacity 0.3s var(--c-ease);
}
.tu-aberta { display: contents; }
.tu-tela {
  position: absolute;
  top: 6px;
  left: 6px;
  right: 6px;
  height: calc(100% - 6px - 13rem);
  overflow: hidden;
  border-radius: calc(var(--c-raio) - 6px);
  background: radial-gradient(circle, var(--cor), transparent 72%), rgb(255 255 255 / 0.04);
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.14);
  opacity: 0;
  transform: translateY(0.5rem);
  transition: opacity 0.3s var(--c-ease), transform 0.3s var(--c-ease);
}
.tu-tela img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: top center; }
.tu-tela .tu-estrela { position: absolute; top: 50%; left: 50%; width: 62%; height: auto; aspect-ratio: 1; object-fit: contain; transform: translate(-50%, -50%); mix-blend-mode: screen; mask-image: radial-gradient(circle, #000 34%, transparent 66%); }
.tu-corpo {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: grid;
  gap: 0.625rem;
  padding: 1.75rem;
  opacity: 0;
  transform: translateY(0.75rem);
  pointer-events: none;
  transition: opacity 0.3s var(--c-ease), transform 0.3s var(--c-ease);
}
.tu-area { font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: rgb(246 248 252 / 0.78); }
.tu-nome { font-size: var(--c-tit); font-weight: 400; line-height: 0.95; letter-spacing: -0.05em; white-space: nowrap; }
.tu-txt { max-width: 22rem; font-size: 1rem; line-height: 1.4; color: rgb(246 248 252 / 0.88); text-wrap: balance; }
.tu-p.e-ativa .tu-brilho, .tu-p.e-ativa .tu-tela, .tu-p.e-ativa .tu-corpo { opacity: 1; transform: none; }
.tu-p.e-ativa .tu-vert { opacity: 0; }
@media (min-width: 640px) {
  .tu-p.e-ativa { flex-grow: 4; }
  .tu-p.e-ativa .tu-num { opacity: 0; }
}

.tu-extras {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.625rem 0.875rem;
  width: var(--c-larga);
  margin: clamp(1.25rem, 2.5vw, 2rem) auto 0;
  padding-top: clamp(1.25rem, 2.5vw, 2rem);
  border-top: 1px solid rgb(255 255 255 / 0.09);
}
.tu-nomes, .tu-linha { display: flex; align-items: center; gap: 0.875rem; }
.tu-ex { font-size: clamp(1.25rem, 2vw, 1.875rem); line-height: 1.1; letter-spacing: -0.035em; white-space: nowrap; color: rgb(246 248 252 / 0.72); }
.tu-ex-estrela { width: 1.375rem; height: 1.375rem; opacity: 0.8; mix-blend-mode: screen; mask-image: radial-gradient(#000 36%, transparent 62%); }

@media (max-width: 639px) {
  .tu-lista { flex-direction: column; gap: 0.375rem; height: auto; }
  .tu-p {
    display: grid;
    grid-template-rows: 0fr;
    flex: 0 0 auto;
    min-height: 4.75rem;
    background:
      radial-gradient(62% 190% at var(--luz) 50%, var(--cor), transparent 72%),
      linear-gradient(90deg, #121D42 0%, #0D1735 55%, #080E24 100%);
    transition: grid-template-rows 0.3s var(--c-ease);
  }
  .tu-p.e-ativa { grid-template-rows: 1fr; }
  .tu-p::before { background: repeating-linear-gradient(rgb(255 255 255 / 0.03) 0 1px, transparent 1px 0.75rem); }
  .tu-brilho { background: radial-gradient(50% 90% at var(--luz) 40%, rgb(255 255 255 / 0.14), transparent 70%); }
  .tu-num { top: 2.375rem; transform: translateY(-50%); transition: top 0.3s var(--c-ease), transform 0.3s var(--c-ease); }
  .tu-p.e-ativa .tu-num { top: 1.25rem; transform: none; }
  .tu-vert { top: 2.375rem; bottom: auto; left: 3.5rem; writing-mode: horizontal-tb; transform: translateY(-50%); font-size: 1.875rem; }
  .tu-aberta { display: flex; flex-direction: column; min-height: 0; overflow: hidden; }
  .tu-tela { position: relative; inset: auto; height: auto; aspect-ratio: 16 / 9; margin: 1.25rem; }
  .tu-tela .tu-estrela { width: 34%; }
  .tu-corpo { position: static; order: -1; gap: 0.5rem; padding: 1.25rem 1.25rem 0 3.5rem; }
  .tu-txt { font-size: 0.9375rem; }
  .tu-extras { flex-direction: column; gap: 0.5rem 0.625rem; }
  .tu-nomes { flex-direction: column; gap: 0.375rem; }
  .tu-linha { gap: 0.625rem; }
  .tu-ex-entre { display: none; }
  .tu-ex-estrela { width: 1rem; height: 1rem; }
  .tu-ex { font-size: min(1.25rem, (100vw - 2.5rem) / 16); }
}
@media (prefers-reduced-motion: reduce) {
  .tu-p, .tu-brilho, .tu-num, .tu-vert, .tu-tela, .tu-corpo { transition: none; }
}
</style>
