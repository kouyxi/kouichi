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

// O brilho que segue o ponteiro no cartão principal. Só onde há mouse; o
// valor vai para duas variáveis do próprio cartão, e o brilho anda com
// transform num pseudo-elemento, sem repintar o cartão.
const oferta = ref<HTMLElement | null>(null)
function mover(e: PointerEvent) {
  const el = oferta.value
  if (!el || e.pointerType !== 'mouse') return
  const r = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${e.clientX - r.left}px`)
  el.style.setProperty('--my', `${e.clientY - r.top}px`)
}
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
          ref="oferta"
          class="sv-card sv-oferta"
          aria-labelledby="sv-site-h"
          @pointermove="mover"
        >
          <span class="sv-brilho" aria-hidden="true"></span>
          <div class="sv-card-corpo">
            <h3 id="sv-site-h" class="sv-tag">Site novo</h3>

            <p class="sv-escassez">Preço de começo · até o 5º cliente</p>
            <p class="sv-preco">
              <strong class="sv-valor">R$ 600</strong>
              <span class="sv-preco-sub">em 2× no Pix: metade quando aprova a prévia, metade antes de ir ao ar · depois do 5º cliente, a partir de <b>R$ 900</b></span>
            </p>

            <!-- a garantia logo abaixo do preço: é a segunda coisa que a pessoa lê -->
            <p class="sv-garantia">
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 2.5 4 5.6v6.1c0 4.7 3.3 8.6 8 9.8 4.7-1.2 8-5.1 8-9.8V5.6z" fill="#14291E" /><path d="m8.3 12.2 2.5 2.5 5-5" fill="none" stroke="#F3F3F1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
              <span><strong>Não gostou da prévia? Não paga.</strong> A prévia é grátis.</span>
            </p>

            <ul class="sv-inclui">
              <li v-for="i in inclui" :key="i.f"><span><b>{{ i.f }}</b> {{ i.d }}</span></li>
            </ul>
          </div>

          <div class="sv-of-mikan"><LabMikan pose="pronto" preguicoso /></div>

          <div class="sv-pe">
            <a
              :href="waSite"
              target="_blank"
              rel="noopener"
              data-track="wa_plano_ate_5_paginas"
              class="sv-cta"
            >
              <WaIcon :size="19" />
              Pedir minha prévia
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
              <strong class="sv-valor">R$ 300</strong>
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
              <WaIcon :size="18" />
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

/* Fundo da seção: papel liso (o grão é só do topo) com um brilho tangerina
   parado atrás do cartão principal. Dá profundidade sem textura. */
.lab .sv.sec {
  background:
    radial-gradient(ellipse 42% 55% at 30% 72%, rgba(232, 99, 31, 0.13), rgba(232, 99, 31, 0) 70%),
    var(--lab-bg);
}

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
  border-radius: 20px;
}
.sv-card-corpo { min-width: 0; }
.sv-pe { align-self: end; min-width: 0; }

/* principal: branco, elevado, com a mikan saindo pela borda de cima */
.sv-oferta {
  grid-template-columns: minmax(0, 1fr);
  background: var(--lab-surface);
  border: 1px solid var(--lab-line);
  box-shadow:
    0 1px 2px rgba(18, 18, 18, 0.04),
    0 30px 60px -30px rgba(120, 50, 10, 0.28),
    0 12px 24px -16px rgba(18, 18, 18, 0.14);
  isolation: isolate;
}
/* brilho que segue o mouse (só move com transform), recortado no cartão
   por uma camada própria, para a mikan poder sair pela borda */
.sv-brilho { position: absolute; inset: 0; z-index: -1; border-radius: inherit; overflow: hidden; pointer-events: none; }
.sv-brilho::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 26rem;
  height: 26rem;
  margin: -13rem 0 0 -13rem;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(232, 99, 31, 0.10), rgba(232, 99, 31, 0) 65%);
  transform: translate(var(--mx, 70%), var(--my, 30%));
  opacity: 0;
  transition: opacity 0.4s ease-out;
  pointer-events: none;
}
@media (hover: hover) and (pointer: fine) {
  .sv-oferta:hover .sv-brilho::before { opacity: 1; }
}

/* a mikan senta na borda de cima do cartão, metade para fora */
.sv-of-mikan {
  position: absolute;
  top: clamp(-4.5rem, -5vw, -2.25rem);
  right: clamp(0.25rem, 2vw, 1.75rem);
  width: clamp(7rem, 9.5vw, 9.5rem);
  aspect-ratio: 1;
  pointer-events: none;
}

/* secundário: plano, no papel, só contorno */
.sv-inv {
  border: 1px solid var(--lab-line-2);
  background: rgba(255, 255, 255, 0.35);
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
  display: inline-block;
  margin-top: var(--sp-3);
  padding: 0.3rem 0.7rem;
  border-radius: 999px;
  background: rgba(232, 99, 31, 0.1);
  font-size: var(--t-xs);
  font-weight: 600;
  color: var(--lab-accent-txt);
}
.sv-preco { display: grid; gap: 0.4rem; margin-top: var(--sp-2); }
.sv-valor {
  white-space: nowrap;
  font-family: var(--font-display);
  font-weight: var(--w-display, 500);
  font-size: clamp(3.25rem, 5.4vw, 5.25rem);
  line-height: 0.95;
  letter-spacing: -0.035em;
}
/* 14 px (era 12,8): é a linha do pagamento, o que tira o medo de pagar */
.sv-preco-sub { font-size: 0.875rem; line-height: 1.5; color: var(--lab-dim); }
.sv-preco-sub b { font-weight: 600; color: var(--lab-fg); white-space: nowrap; }

/* a garantia: faixa verde-clara, ícone de escudo, texto de 16 px */
.sv-garantia {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  margin-top: var(--sp-3);
  padding: 0.8rem 1rem;
  border-radius: 10px;
  background: #E6EFE8;
  color: #14291E;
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
  width: 0.45rem;
  height: 0.45rem;
  margin-top: 0.5em;
  border-radius: 50%;
  background: var(--lab-accent);
}
.sv-inclui-inv li::before { background: #3F8A57; }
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
  border-radius: 50%;
  background: #F3F3F1;
  border: 1px solid var(--lab-line-2);
  font-size: 0.75rem;
  font-weight: 600;
}
.sv-pago li:first-child::before { background: #14291E; border-color: #14291E; color: #F3F3F1; }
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
  border: 1px solid rgba(18, 18, 18, 0.12);
  border-radius: 999px;
  background: #FFFFFF;
  box-shadow: 0 1px 6px rgba(32, 33, 36, 0.12);
  color: #4A4A45;
  width: 100%;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: box-shadow 0.2s ease-out;
}
.sv-busca:hover { box-shadow: 0 2px 10px rgba(32, 33, 36, 0.18); }
/* celular estreito: o endereço inteiro numa linha, "aposta" desce sozinho */
@media (max-width: 420px) {
  .sv-busca { gap: 0.5rem; padding: 0.65rem 0.75rem; }
  .sv-busca code { font-size: 0.85rem; }
  .sv-copiar { padding: 0.3rem 0.55rem; }
}
.sv-copiar {
  flex: none;
  padding: 0.3rem 0.7rem;
  border-radius: 999px;
  background: rgba(194, 80, 27, 0.1);
  color: #A9441A;
  font-size: 0.8rem;
  font-weight: 600;
}
.sv-busca code {
  flex: 1;
  min-width: 0;
  font-family: var(--font-body);
  font-size: 0.92rem;
  color: #121212;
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
  min-height: 3.25rem;
  padding: 0 1.4rem;
  border-radius: 6px;
  font-weight: 500;
  font-size: 1rem;
  transition: background-color 0.2s ease-out, color 0.2s ease-out, transform 0.15s ease-out;
}
.sv-cta { background: #C2501B; color: #FFFFFF; }
.sv-cta:hover { background: #A9441A; }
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
   entrar, o selo gira enquanto a seção passa, a mikan flutua. Navegador sem
   suporte ou quem pediu menos movimento vê tudo parado no lugar. */
@media (prefers-reduced-motion: no-preference) {
  .sv-of-mikan :deep(.mk) { animation: svFlutua 4.5s ease-in-out infinite; }
  @supports (animation-timeline: view()) {
    .sv-card { transform-origin: 50% 100%; animation: svEntra linear both; animation-timeline: view(); }
    .sv-oferta { animation-range: entry 0% entry 75%; }
    .sv-inv { animation-range: entry 12% entry 90%; }
  }
}
@keyframes svFlutua { 50% { translate: 0 -8px; } }
@keyframes svEntra { from { opacity: 0; transform: translateY(70px) rotateX(9deg); } }
</style>
