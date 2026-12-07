<script setup lang="ts">
import { waLink } from '~/data/contato'

// Trabalhos v4 (07/12/2026, home B, ref. Human Academy): galeria. Saiu a
// história na rolagem (o notebook 3D preso por 3,6 telas). A Tenda, o único
// trabalho real no ar, abre num cartão largo; as duas demos vêm lado a lado,
// cada uma com o print do computador e o do celular por cima.
// Prints: computador 1440 × 900 e celular 390 × 844, das demos no ar.
const tenda = {
  url: 'https://tendaoriental.com.br/',
  wa: waLink('Oi, Kouichi! Vi o site da Tenda Oriental e queria um assim. Meu negócio é ')
}

const demos = [
  {
    nome: 'toalha, banho e tosa',
    ganho: 'O cliente escolhe porte, serviço e dia, vê o preço na hora, e o pedido chega pronto no WhatsApp da loja.',
    url: 'https://toalha-demo.pages.dev/',
    img: '/img/trab-toalha.webp',
    cel: '/img/trab-toalha-cel.webp',
    track: 'proj_toalha',
    waNome: 'do pet shop toalha'
  },
  {
    nome: 'matiz, implante e estética dental',
    ganho: 'O paciente passeia pelas salas da clínica, entende o implante peça por peça e pede a avaliação pelo WhatsApp.',
    url: 'https://matiz-demo.pages.dev/',
    img: '/img/trab-matiz.webp',
    cel: '/img/trab-matiz-cel.webp',
    track: 'proj_matiz',
    waNome: 'da clínica Matiz'
  }
].map((t) => ({
  ...t,
  wa: waLink(`Oi, Kouichi! Vi a demonstração ${t.waNome} e queria um site assim. Meu negócio é `)
}))
</script>

<template>
  <section id="trabalhos" class="wk sec" aria-labelledby="wk-h">
    <div class="sec-in">
      <header v-reveal class="cab">
        <div>
          <p class="sec-rotulo">trabalhos</p>
          <h2 id="wk-h" class="sec-h2">Dá pra abrir e testar.</h2>
        </div>
        <p class="cab-p">Um mercado de verdade no ar e duas demonstrações com negócios fictícios. Abra no celular, que é onde o seu cliente vai ver.</p>
      </header>

      <!-- o único trabalho real, em destaque. Decisão dele (18/11): a Tenda
           entra como trabalho, sem dizer que ele é o gerente. -->
      <article v-reveal class="wk-real placa" aria-labelledby="wk-tenda">
        <div class="wk-real-txt">
          <p class="wk-selo"><span class="pulso" aria-hidden="true" />no ar · loja de verdade</p>
          <h3 id="wk-tenda" class="wk-nome">Tenda Oriental, mercado asiático em Goiânia</h3>
          <p class="wk-ganho">O catálogo inteiro da loja, com busca e filtro por categoria. O cliente monta o pedido, manda pelo WhatsApp e retira pronto no Setor Oeste.</p>
          <div class="wk-acoes">
            <a :href="tenda.url" target="_blank" rel="noopener" data-track="proj_tenda" class="wk-abrir">Abrir o site <span aria-hidden="true">↗</span></a>
            <a :href="tenda.wa" target="_blank" rel="noopener" data-track="wa_proj_tenda" class="wk-quero">Quero um site assim</a>
          </div>
        </div>
        <a :href="tenda.url" target="_blank" rel="noopener" data-track="proj_tenda" class="wk-tela" tabindex="-1" aria-hidden="true">
          <img src="/img/proj-tenda.webp" alt="" width="1200" height="750" loading="lazy" decoding="async" />
        </a>
      </article>

      <div class="wk-demos">
        <article v-for="(t, i) in demos" :key="t.track" v-reveal="{ delay: i * 120 }" class="wk-demo placa" :aria-labelledby="`wk-${t.track}`">
          <a :href="t.url" target="_blank" rel="noopener" :data-track="t.track" class="wk-par" tabindex="-1" aria-hidden="true">
            <img class="wk-pc" :src="t.img" alt="" width="1200" height="750" loading="lazy" decoding="async" />
            <img class="wk-cel" :src="t.cel" alt="" width="360" height="779" loading="lazy" decoding="async" />
          </a>
          <div class="wk-demo-txt">
            <p class="wk-selo">demo · sem cliente real</p>
            <h3 :id="`wk-${t.track}`" class="wk-nome">{{ t.nome }}</h3>
            <p class="wk-ganho">{{ t.ganho }}</p>
            <div class="wk-acoes">
              <a :href="t.url" target="_blank" rel="noopener" :data-track="t.track" class="wk-abrir">Abrir e testar <span aria-hidden="true">↗</span></a>
              <a :href="t.wa" target="_blank" rel="noopener" :data-track="`wa_${t.track}`" class="wk-quero">Quero um site assim</a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.wk .sec-in { gap: var(--sp-3); }
.wk .cab { margin-bottom: var(--sp-2); }

.wk-selo { display: inline-flex; align-items: center; gap: 0.55rem; font-family: var(--font-mono); font-size: 0.8125rem; color: var(--lab-dim); }
.wk-nome { font-size: var(--t-h3); font-weight: 400; line-height: 1.1; letter-spacing: -0.025em; text-wrap: balance; }
.wk-ganho { max-width: 40ch; line-height: 1.55; color: var(--lab-dim); }
.wk-acoes { display: flex; flex-wrap: wrap; gap: 0.5rem 1.5rem; margin-top: 0.4rem; }
.wk-abrir, .wk-quero { display: inline-flex; align-items: center; gap: 0.35rem; min-height: 2.75rem; font-weight: 500; }
.wk-abrir {
  padding: 0 1.1rem;
  border-radius: 8px;
  border: 1px solid rgb(169 200 216 / 0.45);
  color: var(--lab-fg);
  transition: background-color 0.2s ease-out, border-color 0.2s ease-out;
}
.wk-abrir:hover { background: rgb(169 200 216 / 0.1); border-color: var(--lab-accent); }
.wk-quero { color: var(--lab-dim); text-decoration: underline; text-decoration-color: var(--lab-line-2); text-underline-offset: 5px; }
.wk-quero:hover { color: var(--lab-fg); }

/* print sempre numa moldura escura fina, como tela de verdade */
.wk-tela, .wk-pc {
  display: block;
  border-radius: 8px;
  outline: 1px solid rgb(201 205 214 / 0.14);
  box-shadow: 0 30px 60px -30px rgb(0 0 0 / 0.8);
}
.wk-tela { overflow: hidden; }
.wk-tela img { display: block; width: 100%; height: auto; transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1); }
.wk-tela:hover img { transform: scale(1.02); }

/* ---------- Tenda: o cartão largo ---------- */
.wk-real { display: grid; gap: var(--sp-4); align-items: center; padding: clamp(1.25rem, 3vw, 2.5rem); }
.wk-real-txt { display: grid; gap: 1rem; justify-items: start; }
@media (min-width: 900px) {
  .wk-real { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); padding-right: 0; }
  .wk-real .wk-tela { border-radius: 8px 0 0 8px; }
}

/* ---------- as demos ---------- */
.wk-demos { display: grid; gap: var(--sp-3); }
@media (min-width: 900px) { .wk-demos { grid-template-columns: 1fr 1fr; } }
.wk-demo { display: grid; align-content: start; gap: var(--sp-4); padding: clamp(1.25rem, 2.5vw, 2rem); }
.wk-demo-txt { display: grid; gap: 0.9rem; justify-items: start; }
.wk-par { position: relative; display: block; padding: 0 12% 9% 0; }
.wk-pc { width: 100%; height: auto; }
.wk-cel {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 26%;
  height: auto;
  border-radius: 14px;
  border: 4px solid #0B0D16;
  outline: 1px solid rgb(201 205 214 / 0.2);
  box-shadow: 0 24px 40px -16px rgb(0 0 0 / 0.85);
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}
.wk-par:hover .wk-cel { transform: translateY(-6px); }
@media (prefers-reduced-motion: reduce) {
  .wk-tela:hover img, .wk-par:hover .wk-cel { transform: none; }
}
</style>
