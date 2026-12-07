<script setup lang="ts">
import { waLink } from '~/data/contato'

// Preço (07/12/2026, home B, ref. Human Academy): um cartão só para o site
// novo, dividido como o de preço da Human (painel azul riscado à esquerda,
// valor e botão à direita). A limpeza saiu do site em 07/12/2026 (decisão
// dele, por agora). Textos e valores são os mesmos do vault.
//
// Serviços v4 (27/11/2026). Histórico: v1 confusa (três botões, a limpeza
// maior que a oferta); v2 empilhada, alta demais; v3 lado a lado com o bloco
// preto roubando o olho e alturas desencontradas.
//
// v4: os dois cartões dividem a mesma grade (subgrid), então o corpo e o pé
// de cada um começam na mesma altura e os botões ficam alinhados. A
// hierarquia vem da elevação, não da cor: o site novo é o cartão branco com
// sombra e brilho atrás; a limpeza é plana, no papel, só com contorno.
//
// Vieses, todos com fato verdadeiro por trás (nada de prova inventada):
// - Âncora: o R$ 900 de depois do 5º cliente aparece junto do R$ 600. Não é
//   riscado: riscado diria que já custou 900.
// - Escassez real: "até o 5º cliente". Sem contador: contador esquecido vira
//   mentira.
// - Reversão de risco (aversão à perda): "não gostou do layout, não paga" no
//   selo ao lado do preço e de novo logo abaixo do botão, onde a dúvida bate.
// - Dor de pagar: o preço quebrado em 2× R$ 300, que é como ele é cobrado de
//   verdade (metade na aprovação, metade antes de ir ao ar).
// - O fator de decisão clássico (RichardX, "trunk on car rentals"): para o
//   dono de negócio, é a mensalidade. "Sem mensalidade" é verdade (vai ao ar
//   em link grátis; domínio próprio é à parte).
// - Efeito de posse: o botão pede a prévia com o nome do negócio dele.
const waSite = waLink('Oi, Kouichi! Queria a prévia do site do meu negócio. Meu negócio é ')
const waMaior = waLink('Oi, Kouichi! Queria um site com mais de 5 páginas. Meu negócio é ')

// Bento (07/12/2026, ref. "o que vem no Academy Plus" da Human): o que vem no
// site, um cartão por fato, de tamanhos e papéis diferentes, com o nome no
// vão do meio. Desalinhado de propósito: a coluna da esquerda quebra numa
// altura, as outras duas em outra. Tudo aqui está nas Dúvidas e no vault.
const bento = [
  { id: 'prazo', ic: 'relogio', t: 'No ar em', tom: '5 a 15 dias úteis', d: 'depois que você aprova a prévia' },
  { id: 'celular', ic: 'celular', t: 'Feito para o celular,', tom: 'com o WhatsApp à vista', d: 'é onde o seu cliente abre o site' },
  { id: 'dono', ic: 'chave', t: 'O site', tom: 'é seu', d: 'domínio no seu nome, arquivos seus no fim' },
  { id: 'paginas', ic: 'paginas', t: 'Até 5 páginas', tom: 'e duas rodadas de ajuste', d: 'uma na página inicial, outra no resto' },
  { id: 'mensal', ic: 'zero', t: 'Sem mensalidade', tom: 'obrigatória', d: 'vai ao ar num link grátis' },
  { id: 'contrato', ic: 'contrato', t: 'Contrato', tom: 'e recibo', d: 'contrato em PDF, recibo de cada Pix' }
] as const

</script>

<template>
  <section id="servicos" class="sv sec claro" aria-labelledby="sv-h">
    <div class="sec-in">
      <header v-reveal class="sv-cab">
        <p class="sec-rotulo">o que vem no site</p>
        <h2 id="sv-h" class="sec-h2">Um site que leva o cliente <span class="tom">direto para o seu WhatsApp.</span></h2>
      </header>

      <ul class="bento">
        <li v-for="(b, i) in bento" :key="b.id" v-reveal="{ delay: i * 70 }" class="bt" :class="`bt-${b.id}`">
          <svg class="bt-ic" viewBox="0 0 24 24" aria-hidden="true">
            <template v-if="b.ic === 'relogio'"><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></template>
            <template v-else-if="b.ic === 'celular'"><rect x="7" y="3" width="10" height="18" rx="2.5" /><path d="M11 17.5h2" /></template>
            <template v-else-if="b.ic === 'chave'"><circle cx="8.5" cy="12" r="3.5" /><path d="M12 12h8.5M17.5 12v3M20.5 12v2" /></template>
            <template v-else-if="b.ic === 'paginas'"><rect x="5" y="5" width="11" height="14" rx="1.5" /><path d="M8 3h9.5A1.5 1.5 0 0 1 19 4.5V17" /></template>
            <template v-else-if="b.ic === 'zero'"><rect x="3.5" y="6" width="17" height="12" rx="2" /><path d="M3.5 10h17M7 14.5h4" /></template>
            <template v-else><path d="M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-10A.5.5 0 0 1 7 20z" /><path d="M14 3.5V8h4M9.5 12.5h5M9.5 16h3" /></template>
          </svg>
          <p class="bt-t">{{ b.t }} <span class="tom">{{ b.tom }}</span></p>
          <p class="bt-d">{{ b.d }}</p>
        </li>
        <li class="bt-marca" aria-hidden="true"><KStudio class="bt-logo" /></li>
      </ul>

      <!-- o cartão de preço da Human: painel azul riscado com a frase, e o
           valor do outro lado, com a moeda "prévia grátis" por cima -->
      <article id="site-novo" v-reveal class="sv-card placa" aria-labelledby="sv-site-h">
        <div class="sv-luz">
          <KStudio class="sv-logo" aria-hidden="true" />
          <h3 id="sv-site-h" class="sv-luz-h">Você vê pronto, aprova <span class="tom">e só então paga.</span></h3>
        </div>

        <div class="sv-preco">
          <p class="sv-escassez">preço de começo · até o 5º cliente</p>
          <div class="sv-valor-linha">
            <p class="sv-valor">R$&nbsp;600</p>
            <img class="sv-moeda" src="/img/icones/selo-previa.webp" alt="" width="320" height="320" loading="lazy" decoding="async" />
          </div>
          <p class="sv-preco-sub">em 2× no Pix: metade quando aprova a prévia, metade antes de ir ao ar. Depois do 5º cliente, a partir de <b>R$ 900</b>.</p>
          <a :href="waSite" target="_blank" rel="noopener" data-track="wa_plano_ate_5_paginas" class="botao sv-cta">Ver minha prévia</a>
          <p class="sv-garantia"><span class="pulso" aria-hidden="true" /><span><strong>Não gostou da prévia? Não paga.</strong> A prévia é grátis.</span></p>
          <p class="sv-extra">
            Mais de 5 páginas?
            <a :href="waMaior" target="_blank" rel="noopener" data-track="wa_plano_mais_de_5_paginas">Me chama</a>:
            o valor sai na primeira conversa.
          </p>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.sv .sec-in { gap: var(--sp-3); }
.sv-cab { display: grid; justify-items: center; gap: var(--sp-2); margin-bottom: var(--sp-3); text-align: center; }
.sv-cab .sec-h2 { max-width: 20ch; }

/* ---------- bento ---------- */
.bento { display: grid; gap: 0.75rem; margin: 0; padding: 0; list-style: none; }
.bt {
  position: relative;
  overflow: hidden;
  display: grid;
  align-content: space-between;
  justify-items: center;
  gap: 1.25rem;
  min-height: 11rem;
  padding: 1.5rem 1.25rem;
  border-radius: 16px;
  text-align: center;
  background: var(--lab-surface);
  box-shadow: 0 0 0 1px var(--lab-line), 0 20px 40px -30px rgb(7 8 15 / 0.3);
}
.bt-ic { width: 1.6rem; height: 1.6rem; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
.bt-t { font-size: clamp(1.35rem, 2.1vw, 1.75rem); line-height: 1.12; letter-spacing: -0.025em; text-wrap: balance; max-width: 16ch; }
.bt-d { font-size: 0.875rem; color: var(--lab-dim); max-width: 26ch; }

/* papéis diferentes: dois noite, os outros claros de luz diferente */
.bt-prazo, .bt-paginas {
  --lab-fg: #F3F0EE;
  --lab-dim: #9DA1AE;
  --lab-tom: #8E9DB3;
  color: var(--lab-fg);
  box-shadow: inset 0 1px 0 rgb(243 240 238 / 0.08), 0 24px 48px -28px rgb(7 8 15 / 0.6);
}
.bt-prazo {
  background:
    radial-gradient(90% 60% at 50% 115%, rgb(169 200 216 / 0.38), transparent 70%),
    linear-gradient(170deg, #141A30, #0B0E19 70%);
}
.bt-paginas {
  background:
    repeating-linear-gradient(90deg, rgb(243 240 238 / 0.035) 0 1px, transparent 1px 8px),
    radial-gradient(120% 45% at 50% 105%, rgb(120 150 235 / 0.5), transparent 70%),
    linear-gradient(180deg, #10163A, #1D2A66);
}
.bt-celular { background: radial-gradient(80% 90% at 85% 0%, #D6E8F1, transparent 70%), #EEF4F7; }
.bt-dono { background: radial-gradient(90% 80% at 10% 0%, #E2D5F4, transparent 70%), #F3EEFA; }
.bt-contrato { background: radial-gradient(90% 90% at 100% 100%, #F6E3EE, transparent 70%), #FBFAF8; }
.bt-marca { display: none; }

@media (min-width: 900px) {
  .bento {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.45fr) minmax(0, 1fr);
    grid-template-rows: repeat(7, 3.4rem);
    grid-template-areas:
      'prazo celular dono'
      'prazo celular dono'
      'prazo celular dono'
      'prazo marca paginas'
      'mensal marca paginas'
      'mensal contrato paginas'
      'mensal contrato paginas';
  }
  .bt { min-height: 0; }
  .bt-prazo { grid-area: prazo; }
  .bt-celular { grid-area: celular; }
  .bt-dono { grid-area: dono; }
  .bt-paginas { grid-area: paginas; }
  .bt-mensal { grid-area: mensal; }
  .bt-contrato { grid-area: contrato; }
  .bt-marca { grid-area: marca; display: grid; place-items: center; }
  .bt-logo { width: min(15rem, 80%); height: auto; color: var(--lab-fg); }
}

/* ---------- o cartão de preço ---------- */
.sv-card { display: grid; padding: 0; overflow: hidden; margin-top: var(--sp-4); border-radius: 18px; }
@media (min-width: 900px) { .sv-card { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); } }
.sv-luz {
  position: relative;
  display: grid;
  align-content: space-between;
  gap: var(--sp-5);
  min-height: 18rem;
  padding: clamp(1.5rem, 3.5vw, 3rem);
  background:
    repeating-linear-gradient(90deg, rgb(243 240 238 / 0.04) 0 1px, transparent 1px 8px),
    radial-gradient(70% 55% at 15% 105%, rgb(169 200 216 / 0.55), transparent 70%),
    radial-gradient(50% 40% at 90% 0%, rgb(176 152 232 / 0.25), transparent 70%),
    linear-gradient(175deg, #23306A, #141B3D);
}
.sv-logo { width: 9.5rem; height: auto; color: var(--lab-fg); }
.sv-luz-h { font-size: clamp(2rem, 3.4vw, 3rem); font-weight: 400; line-height: 1.04; letter-spacing: -0.035em; max-width: 12ch; text-wrap: balance; }
.sv-preco { display: grid; align-content: start; gap: 1rem; padding: clamp(1.5rem, 3.5vw, 3rem); }
.sv-escassez { font-family: var(--font-mono); font-size: 0.8125rem; color: var(--lab-dim); }
.sv-valor-linha { position: relative; justify-self: start; }
.sv-valor {
  font-size: clamp(3.6rem, 7vw, 6rem);
  font-weight: 520;
  font-stretch: 118%;
  line-height: 0.95;
  letter-spacing: -0.03em;
  color: #F6ED99;
}
/* a moeda sobre o fim do número, como o "70% OFF" da Human */
.sv-moeda {
  position: absolute;
  top: -2.4rem;
  right: -5.6rem;
  width: clamp(5rem, 8vw, 6.5rem);
  height: auto;
  rotate: 10deg;
  filter: drop-shadow(0 12px 18px rgb(0 0 0 / 0.5));
  pointer-events: none;
}
.sv-preco-sub { max-width: 46ch; font-size: 0.875rem; line-height: 1.5; color: var(--lab-dim); }
.sv-preco-sub b { font-weight: 500; color: var(--lab-fg); }
.sv-cta { width: 100%; max-width: 26rem; margin-top: 0.5rem; }
.sv-garantia { display: flex; align-items: baseline; gap: 0.6rem; font-size: 0.92rem; color: var(--lab-dim); }
.sv-garantia .pulso { transform: translateY(-1px); }
.sv-garantia strong { font-weight: 500; color: var(--lab-fg); }
.sv-extra { padding-top: 1rem; border-top: 1px solid var(--lab-line-2); font-size: 0.875rem; color: var(--lab-dim); }
.sv-extra a { color: var(--lab-fg); font-weight: 500; text-decoration: underline; text-underline-offset: 4px; }
@media (max-width: 899px) { .sv-moeda { top: -2.6rem; right: -4.4rem; } }
</style>
