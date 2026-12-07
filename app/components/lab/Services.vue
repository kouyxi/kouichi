<script setup lang="ts">
import { waLink } from '~/data/contato'

// A caixa do Google tinha cara de campo e não digitava; virou botão que copia
// a busca, para colar no Google do celular (27/11/2026).
const BUSCA = 'site:seudominio.com.br aposta'
const copiado = ref(false)
async function copiarBusca() {
  try {
    await navigator.clipboard.writeText(BUSCA)
    copiado.value = true
    setTimeout(() => { copiado.value = false }, 1800)
  } catch { /* sem permissão de área de transferência: a busca segue legível */ }
}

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
// - Limpeza: o teste que ele faz sozinho em 10 segundos (a dúvida vira
//   certeza antes de falar comigo) e o grátis no primeiro passo.
const waSite = waLink('Oi, Kouichi! Queria a prévia do site do meu negócio. Meu negócio é ')
const waMaior = waLink('Oi, Kouichi! Queria um site com mais de 5 páginas. Meu negócio é ')
const waInvadido = waLink('Oi, Kouichi! Queria o diagnóstico grátis do meu site. O endereço é ')

// v5: cada item abre com o fato em negrito (a pessoa lê só o começo) e
// fecha com o detalhe em cinza.
const inclui = [
  { f: 'No ar em 5 a 15 dias úteis', d: '' },
  { f: 'Feito para o celular,', d: 'com o WhatsApp sempre à vista' },
  { f: 'Até 5 páginas', d: 'e duas rodadas de ajuste' },
  { f: 'Sem mensalidade obrigatória.', d: 'Domínio próprio é à parte, se quiser' }
]
const limpezaInclui = [
  { f: 'Diagnóstico grátis,', d: 'sem acesso ao site' },
  { f: 'Você só paga', d: 'depois de ver o site limpo' },
  { f: 'Voltou em até 90 dias?', d: 'Limpo de novo' }
]

</script>

<template>
  <section id="servicos" class="sv sec">
   <div class="sec-in">
    <p class="sec-rotulo">Serviços</p>

    <div class="sv-corpo">
      <h2 class="sec-h2 sv-titulo">Um site que leva o cliente direto para o seu WhatsApp.</h2>

      <div class="sv-linha">
        <article
          id="site-novo"
          class="sv-card sv-oferta"
          aria-labelledby="sv-site-h"
        >
          <div class="sv-card-corpo">
            <h3 id="sv-site-h" class="sv-tag">Site novo</h3>

            <p class="sv-escassez">Preço de começo · até o 5º cliente</p>
            <p class="sv-preco">
              <strong class="sv-valor sv-marca">R$&nbsp;600</strong>
              <span class="sv-preco-sub">em 2× no Pix: metade quando aprova a prévia, metade antes de ir ao ar · depois do 5º cliente, a partir de <b>R$ 900</b></span>
            </p>

            <!-- a garantia logo abaixo do preço: é a segunda coisa que a pessoa lê -->
            <p class="sv-garantia">
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 2.5 4 5.6v6.1c0 4.7 3.3 8.6 8 9.8 4.7-1.2 8-5.1 8-9.8V5.6z" fill="#07080F" /><path d="m8.3 12.2 2.5 2.5 5-5" fill="none" stroke="#F3F0EE" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
              <span><strong>Não gostou da prévia? Não paga.</strong> A prévia é grátis.</span>
            </p>

            <ul class="sv-inclui">
              <li v-for="i in inclui" :key="i.f"><span><b>{{ i.f }}</b> {{ i.d }}</span></li>
            </ul>
          </div>

          <div class="sv-pe">
            <a
              :href="waSite"
              target="_blank"
              rel="noopener"
              data-track="wa_plano_ate_5_paginas"
              class="sv-cta"
            >
              Ver minha prévia
            </a>
            <p class="sv-pe-nota">A prévia vem com o nome do seu negócio. Respondo no mesmo dia.</p>
            <p class="sv-pe-extra">
              Mais de 5 páginas?
              <a :href="waMaior" target="_blank" rel="noopener" data-track="wa_plano_mais_de_5_paginas">Me chama</a>:
              o valor sai na primeira conversa.
            </p>
          </div>
        </article>

        <!-- Segundo serviço. Sem medo, sem pressa, sem nome de casa de aposta:
             o dono chega aqui desconfiado, e o que convence é conferir sozinho
             e pagar depois de ver limpo. -->
        <article id="site-invadido" class="sv-card sv-inv" aria-labelledby="sv-inv-h">
          <div class="sv-card-corpo">
            <p class="sv-tag sv-tag-inv">Site invadido</p>
            <h3 id="sv-inv-h" class="sv-inv-h">Página de aposta no Google com o nome do seu site?</h3>
            <p class="sv-inv-p">É invasão, e eu limpo. Confira em 10 segundos:</p>

            <!-- a busca que ele faz sozinho, desenhada como a barra do Google -->
            <button type="button" class="sv-busca" data-track="copiar_busca" @click="copiarBusca">
              <LabGoogleG :size="16" />
              <code>{{ BUSCA }}</code>
              <span class="sv-copiar" aria-live="polite">{{ copiado ? 'Copiado ✓' : 'Copiar' }}</span>
            </button>

            <p class="sv-preco sv-preco-inv">
              <strong class="sv-valor">R$&nbsp;300</strong>
              <span class="sv-preco-sub">por site WordPress, até a 5ª limpeza · depois, <b>R$ 450</b></span>
            </p>

            <ul class="sv-inclui sv-inclui-inv">
              <li v-for="i in limpezaInclui" :key="i.f"><span><b>{{ i.f }}</b> {{ i.d }}</span></li>
            </ul>
          </div>

          <div class="sv-pe">
            <a
              :href="waInvadido"
              target="_blank"
              rel="noopener"
              data-track="wa_invadido"
              class="sv-cta-inv"
            >
              Pedir diagnóstico grátis
            </a>
            <p class="sv-pe-nota">Autorização por escrito antes de qualquer acesso.</p>
            <p class="sv-pe-extra"><a href="#faq-invadido">Passo a passo e regras da garantia</a></p>
          </div>
        </article>
      </div>
    </div>
   </div>
  </section>
</template>

<style scoped>
.sv .sv-titulo { max-width: 32ch; }
.sv-corpo { display: grid; gap: var(--sp-4); min-width: 0; }


/* ---------- a grade dos dois cartões ----------
   Cada cartão ocupa duas linhas da grade (corpo e pé) com subgrid: o pé dos
   dois começa na mesma altura, e os botões ficam na mesma linha. */
.sv-linha { display: grid; gap: var(--sp-3); }
@media (min-width: 1000px) {
  .sv-linha { grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr); column-gap: var(--sp-3); perspective: 1400px; }
}
.sv-card {
  position: relative;
  display: grid;
  grid-row: span 2;
  grid-template-rows: subgrid;
  row-gap: var(--sp-4);
  padding: clamp(1.5rem, 3vw, 2.5rem);
  border-radius: 12px;
}
.sv-card-corpo { min-width: 0; }
.sv-pe { align-self: end; min-width: 0; }

/* principal: superfície clara com a sombra única do manual (o que flutua) */
.sv-oferta {
  grid-template-columns: minmax(0, 1fr);
  background: var(--lab-surface);
  border: 1px solid var(--lab-line);
  box-shadow: 0 1px 2px rgba(7, 8, 15, 0.04), 0 24px 48px -28px rgba(7, 8, 15, 0.22);
}
/* secundário: plano, no papel, só contorno */
.sv-inv {
  border: 1px solid var(--lab-line-2);
  background: transparent;
}

/* ---------- texto ---------- */
.sv-tag {
  font-family: var(--font-body);
  font-size: var(--t-s);
  font-weight: 600;
  letter-spacing: 0.01em;
  color: var(--lab-accent-txt);
}
.sv-tag-inv { color: var(--lab-dim); }
/* Hierarquia v5, de cima para baixo, em três níveis:
   1. o preço (display, ~84 px);
   2. a garantia e os itens (16 px, o começo de cada um em negrito, tinta);
   3. o resto (13 px, cinza): o depois do preço, as paradas do pagamento,
      as notas do pé. */
.sv-escassez {
  margin-top: var(--sp-3);
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  text-transform: lowercase;
  color: var(--lab-dim);
}
.sv-preco { display: grid; gap: 0.4rem; margin-top: var(--sp-2); }
.sv-valor {
  white-space: nowrap;
  font-family: var(--font-display);
  /* número que vende: Mona larga (118, 520), como o nome */
  font-weight: 520;
  font-stretch: 118%;
  font-size: clamp(3.25rem, 5.4vw, 5.25rem);
  line-height: 0.95;
  letter-spacing: -0.035em;
}
/* citrino: marca-texto no claro, um por tela (manual v2) */
.sv-marca {
  justify-self: start;
  padding: 0 0.12em;
  margin-left: -0.12em;
  background: linear-gradient(transparent 52%, #F6ED99 52%, #F6ED99 94%, transparent 94%);
}
/* 14 px (era 12,8): é a linha do pagamento, o que tira o medo de pagar */
.sv-preco-sub { font-size: 0.875rem; line-height: 1.5; color: var(--lab-dim); }
.sv-preco-sub b { font-weight: 600; color: var(--lab-fg); white-space: nowrap; }

/* a garantia: faixa em papel gelo, ícone de escudo, texto de 16 px */
.sv-garantia {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  margin-top: var(--sp-3);
  padding: 0.8rem 1rem;
  border-radius: 8px;
  background: #E8F2F7;
  color: #07080F;
  font-size: 1rem;
  line-height: 1.4;
}
.sv-garantia svg { flex: none; }
.sv-garantia strong { font-weight: 650; }

.sv-inclui { display: grid; gap: 0.55rem; margin-top: var(--sp-3); }
@media (min-width: 1000px) {
  /* quatro itens em 2 × 2: a oferta perde duas linhas de altura */
  .sv-oferta .sv-inclui { grid-template-columns: 1fr 1fr; gap: 0.6rem 1.5rem; }
}
.sv-inclui li { display: flex; gap: 0.7rem; font-size: 1rem; line-height: 1.45; color: var(--lab-dim); }
.sv-inclui b { font-weight: 600; color: var(--lab-fg); }
.sv-inclui li::before {
  content: '';
  flex: none;
  width: 0.375rem;
  height: 0.375rem;
  margin-top: 0.55em;
  border-radius: 1px;
  background: var(--lab-fg);
}
.sv-inclui-inv { margin-top: var(--sp-3); }

/* a linha do pagamento: três paradas ligadas por um fio */
.sv-pago {
  counter-reset: pago;
  list-style: none;
  padding-left: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.75rem;
  margin-top: var(--sp-4);
  padding-top: var(--sp-3);
  border-top: 1px dashed var(--lab-line-2);
}
.sv-pago li { counter-increment: pago; position: relative; display: grid; gap: 0.1rem; padding-left: 2rem; font-size: var(--t-xs); line-height: 1.35; color: var(--lab-dim); }
.sv-pago li::before {
  content: counter(pago);
  position: absolute;
  left: 0;
  top: 0;
  display: grid;
  place-items: center;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 4px;
  background: var(--lab-bg);
  border: 1px solid var(--lab-line-2);
  font-size: 0.75rem;
  font-weight: 600;
}
.sv-pago li:first-child::before { background: #07080F; border-color: #07080F; color: #F3F0EE; }
.sv-pago b { font-weight: 600; color: var(--lab-fg); }
.sv-pago span { color: var(--lab-dim); }
@media (max-width: 520px) {
  .sv-pago { grid-template-columns: 1fr; }
}

.sv-inv-h {
  margin-top: var(--sp-2);
  font-family: var(--font-display);
  font-weight: var(--w-display, 500);
  font-size: clamp(1.3rem, 1.6vw, 1.55rem);
  line-height: 1.12;
  letter-spacing: -0.02em;
  text-wrap: balance;
}
.sv-inv-p { margin-top: var(--sp-2); font-size: 1rem; line-height: 1.5; color: var(--lab-dim); }

/* a barra de busca do teste */
.sv-busca {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin-top: var(--sp-2);
  padding: 0.7rem 1rem;
  border: 1px solid var(--lab-line);
  border-radius: 8px;
  background: #FFFFFF;
  color: var(--lab-dim);
  width: 100%;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: box-shadow 0.2s ease-out;
}
.sv-busca:hover { border-color: var(--lab-line-2); }
/* celular estreito: o endereço inteiro numa linha, "aposta" desce sozinho */
@media (max-width: 420px) {
  .sv-busca { gap: 0.5rem; padding: 0.65rem 0.75rem; }
  .sv-busca code { font-size: 0.85rem; }
  .sv-copiar { padding: 0.3rem 0.55rem; }
}
.sv-copiar {
  flex: none;
  padding: 0.3rem 0.7rem;
  border-radius: 4px;
  background: #E8F2F7;
  color: #234D63;
  font-size: 0.8rem;
  font-weight: 600;
}
.sv-busca code {
  flex: 1;
  min-width: 0;
  font-family: var(--font-mono);
  font-size: 0.875rem;
  color: var(--lab-fg);
  overflow-wrap: break-word; /* quebra no espaço antes de partir o endereço */
}
.sv-preco-inv { margin-top: var(--sp-3); grid-auto-flow: column; justify-content: start; align-items: baseline; column-gap: 0.75rem; }
@media (max-width: 520px) { .sv-preco-inv { grid-auto-flow: row; } }
.sv-preco-inv .sv-valor { font-size: clamp(2.25rem, 3.4vw, 3rem); }

/* ---------- pé: botão, a frase que tira o risco, o caso à parte ---------- */
.sv-cta, .sv-cta-inv {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  min-height: 3rem;
  padding: 0 1.5rem;
  border-radius: 8px;
  font-weight: 500;
  font-size: 1rem;
  transition: background-color 0.2s ease-out, color 0.2s ease-out, transform 0.15s ease-out;
}
.sv-cta { background: var(--lab-act); color: var(--lab-act-ink); }
.sv-cta:hover { background: var(--lab-act-hover); }
.sv-cta-inv { border: 1px solid var(--lab-line-2); }
.sv-cta-inv:hover { background: var(--lab-fg); color: var(--lab-bg); }
.sv-cta:active, .sv-cta-inv:active { transform: translateY(1px); }
.sv-pe-nota { margin-top: var(--sp-2); font-size: var(--t-xs); line-height: 1.5; color: var(--lab-dim); }
.sv-pe-nota strong { font-weight: 600; color: var(--lab-fg); }
.sv-pe-extra {
  margin-top: var(--sp-3);
  padding-top: var(--sp-2);
  border-top: 1px solid var(--lab-line);
  font-size: var(--t-xs);
  color: var(--lab-dim);
}
.sv-pe-extra a { font-weight: 600; color: var(--lab-fg); text-decoration: underline; text-underline-offset: 4px; }

/* ---------- movimento ----------
   Tudo preso à rolagem pelo próprio navegador (scroll-driven animations):
   roda fora da thread principal, sem JS. Os cartões sobem e endireitam ao
   entrar. Navegador sem
   suporte ou quem pediu menos movimento vê tudo parado no lugar. */
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .sv-card { transform-origin: 50% 100%; animation: svEntra linear both; animation-timeline: view(); }
    .sv-oferta { animation-range: entry 0% entry 75%; }
    .sv-inv { animation-range: entry 12% entry 90%; }
  }
}
@keyframes svEntra { from { opacity: 0; transform: translateY(70px) rotateX(9deg); } }
</style>
