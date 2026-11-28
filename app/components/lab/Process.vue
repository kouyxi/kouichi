<script setup lang="ts">
import { waLink } from '~/data/contato'

// Como funciona v2 (27/11/2026): linha do tempo (escolha dele).
//
// A v1 (cartas empilhadas) tinha três defeitos: o texto contradizia o
// Serviços ("eu digo o valor", com o preço já publicado acima), não dizia
// quando se paga nem em quantos dias fica pronto, e os cartões eram ~60%
// vazios (1505 px de seção para três frases). Agora são três passos numa
// linha que se desenha ao rolar, cada um com quando acontece e quanto se
// paga nele. A mikan anda pela linha (só no computador).
//
// "Metade" em vez de "R$ 300" de propósito: depois do 5º cliente o preço
// vira R$ 900 e o texto continua certo. O prazo da prévia não foi
// prometido (27/11: ele não deu um número), então o passo 2 diz "em seguida".
// Os rótulos de cima são todos de tempo; o prazo do passo 3 conta da aprovação,
// como no topo. O passo 1 diz o que mandar (só nome e ramo, confirmado por ele).
const passos = [
  {
    quando: 'Hoje',
    t: 'Você me chama no WhatsApp',
    d: 'Só preciso do nome e do que você faz. Logo e fotos, se tiver. Respondo no mesmo dia.',
    paga: 'R$ 0'
  },
  {
    quando: 'Em seguida',
    t: 'Você vê a prévia',
    d: 'Como o seu site vai ficar, já com o nome do seu negócio. Aprovou, eu começo.',
    paga: 'Metade, se aprovar'
  },
  {
    quando: '5 a 15 dias úteis após o seu ok',
    t: 'Seu site no ar',
    d: 'Rápido no celular e com o WhatsApp à vista. Duas rodadas de ajuste incluídas.',
    paga: 'A outra metade, antes de publicar'
  }
]
const waPrevia = waLink('Oi, Kouichi! Queria a prévia do site do meu negócio. Meu negócio é ')
</script>

<template>
  <section id="processo" class="pr sec">
    <div class="sec-in">
      <p class="sec-rotulo">Como funciona</p>
      <h2 class="sec-h2">Você sabe onde pisa.</h2>
      <p class="sec-lead pr-lead">Três passos. Você só paga depois de ver o seu site.</p>

      <ol class="pr-passos">
        <li v-for="(p, i) in passos" :key="p.t" class="pr-passo" :class="`pr-p${i + 1}`">
          <span class="pr-no" aria-hidden="true" />
          <span v-if="i < passos.length - 1" class="pr-seg" aria-hidden="true" />
          <p class="pr-quando">{{ p.quando }}</p>
          <h3 class="pr-t"><span class="pr-n">0{{ i + 1 }}</span>{{ p.t }}</h3>
          <p class="pr-d">{{ p.d }}</p>
          <p class="pr-paga" :class="{ 'pr-gratis': i === 0 }"><span>Você paga</span><b>{{ p.paga }}</b></p>
        </li>
        <li class="pr-andar" aria-hidden="true"><span class="pr-mikan"><LabMikan pose="pronto" preguicoso /></span></li>
      </ol>

      <div class="pr-fecho">
        <p class="pr-garantia">
          <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M12 2.5 4 5.6v6.1c0 4.7 3.3 8.6 8 9.8 4.7-1.2 8-5.1 8-9.8V5.6z" fill="#14291E" /><path d="m8.3 12.2 2.5 2.5 5-5" fill="none" stroke="#F3F3F1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
          <span>Não gostou da prévia? Não paga. Encerramos ali.</span>
        </p>
        <a :href="waPrevia" target="_blank" rel="noopener" data-track="wa_processo" class="pr-cta">
          <WaIcon :size="18" />
          Pedir minha prévia
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pr { --g: var(--sp-4); }
.pr .pr-lead { margin-top: 0; }

/* ---------- passos: no celular, uma coluna com a linha à esquerda ---------- */
.pr-passos {
  position: relative;
  display: grid;
  row-gap: var(--g);
  margin: var(--sp-4) 0 0;
  padding: 0;
  list-style: none;
}
.pr-passo {
  position: relative;
  display: grid;
  grid-template-columns: 1.1rem minmax(0, 1fr);
  column-gap: var(--sp-3);
  align-content: start;
}
.pr-passo > :not(.pr-no, .pr-seg) { grid-column: 2; }
.pr-no {
  grid-column: 1;
  grid-row: 1;
  align-self: center;
  position: relative;
  z-index: 1;
  width: 1.1rem;
  height: 1.1rem;
  border: 2px solid var(--lab-line-2);
  border-radius: 50%;
  background: var(--lab-bg);
}
.pr-p1 .pr-no, .pr-feito { border-color: #E8631F; background: #E8631F; }
/* o trecho de linha até o próximo passo; o laranja enche por cima */
.pr-seg {
  position: absolute;
  left: calc(0.55rem - 1px);
  top: 0.75rem;
  bottom: calc(-1 * var(--g) - 0.75rem);
  width: 2px;
  background: var(--lab-line);
}
.pr-seg::after { content: ''; position: absolute; inset: 0; background: #E8631F; transform-origin: 50% 0; }

.pr-quando { grid-row: 1; font-size: var(--t-s); font-weight: 600; line-height: 1.5rem; color: var(--lab-dim); }
.pr-t {
  margin-top: var(--sp-1);
  font-family: var(--font-display);
  font-weight: var(--w-display, 500);
  font-size: var(--t-h3);
  line-height: 1.15;
  letter-spacing: -0.02em;
  text-wrap: balance;
}
.pr-n { margin-right: 0.5rem; color: #C2501B; font-variant-numeric: tabular-nums; }
.pr-d { margin-top: var(--sp-1); max-width: 26rem; font-size: 1rem; line-height: 1.55; color: var(--lab-dim); }
.pr-paga {
  justify-self: start;
  display: inline-flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: var(--sp-2);
  padding: 0.55rem 0.9rem;
  border-radius: 10px;
  background: rgba(18, 18, 18, 0.06);
  color: var(--lab-fg);
}
.pr-paga span { font-size: var(--t-xs); font-weight: 500; opacity: 0.85; }
.pr-paga b { font-size: 1rem; font-weight: 700; }
.pr-gratis { background: #E6EFE8; color: #14291E; }
.pr-andar { display: none; }

/* ---------- computador: três colunas, a linha passa por cima ---------- */
@media (min-width: 900px) {
  .pr-passos {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-template-rows: repeat(5, auto);
    column-gap: var(--g);
    margin-top: calc(var(--sp-4) + 4.5rem);
  }
  .pr-passo {
    grid-row: span 5;
    grid-template-rows: subgrid;
    grid-template-columns: minmax(0, 1fr);
    row-gap: 0;
  }
  .pr-passo > * { grid-column: 1 !important; }
  .pr-no { grid-row: 1; align-self: start; }
  .pr-quando { grid-row: 2; margin-top: var(--sp-2); }
  .pr-t { grid-row: 3; }
  .pr-d { grid-row: 4; }
  .pr-paga { grid-row: 5; align-self: start; }
  .pr-seg {
    left: 0.55rem;
    top: calc(0.55rem - 1px);
    bottom: auto;
    width: calc(100% + var(--g));
    height: 2px;
  }
  .pr-seg::after { transform-origin: 0 50%; }

  /* a mikan fica em pé na linha; o trilho vai do 1º ao 3º passo e ela
     anda nele com translateX(100%) da largura do trilho */
  .pr-andar {
    display: block;
    position: absolute;
    left: 0.55rem;
    top: calc(0.55rem - 4.6rem);
    width: calc((200% + 2 * var(--g)) / 3);
    height: 4.6rem;
    pointer-events: none;
    transform: translateX(100%);
  }
  .pr-mikan { position: absolute; bottom: 0.1rem; left: -2.3rem; width: 4.6rem; }
}

/* ---------- fecho: garantia + botão ---------- */
.pr-fecho {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-3);
  margin-top: var(--sp-5);
  padding-top: var(--sp-4);
  border-top: 1px solid var(--lab-line);
}
.pr-garantia {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-family: var(--font-display);
  font-weight: var(--w-display, 500);
  font-size: var(--t-h3);
  line-height: 1.2;
  letter-spacing: -0.02em;
}
.pr-garantia svg { flex: none; }
.pr-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  min-height: 3rem;
  padding: 0 1.3rem;
  border-radius: 6px;
  background: #C2501B;
  color: #FFFFFF;
  font-weight: 500;
  transition: background-color 0.2s ease-out, transform 0.15s ease-out;
}
.pr-cta:hover { background: #A9441A; }
.pr-cta:active { transform: translateY(1px); }

/* ---------- movimento: a linha enche e a mikan anda com a rolagem ----------
   Uma linha do tempo só (a lista de passos entrando na tela), no
   compositor. Sem suporte ou com menos movimento: linha cheia, mikan no fim. */
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .pr-passos { view-timeline: --pr block; }
    .pr-seg::after, .pr-p2 .pr-no, .pr-p3 .pr-no, .pr-andar {
      animation-timeline: --pr;
      animation-range: entry 60% cover 55%;
      animation-fill-mode: both;
      animation-timing-function: linear;
      animation-duration: auto;
    }
    .pr-p1 .pr-seg::after { animation-name: prEnche1; }
    .pr-p2 .pr-seg::after { animation-name: prEnche2; }
    .pr-p2 .pr-no { animation-name: prAcende2; }
    .pr-p3 .pr-no { animation-name: prAcende3; }
    .pr-andar { animation-name: prAnda; }
    @media (min-width: 900px) {
      .pr-p1 .pr-seg::after { animation-name: prEnche1x; }
      .pr-p2 .pr-seg::after { animation-name: prEnche2x; }
      .pr-mikan { animation: prPula 0.5s ease-in-out infinite alternate; }
    }
  }
}
@keyframes prEnche1 { 0% { transform: scaleY(0); } 50%, 100% { transform: scaleY(1); } }
@keyframes prEnche2 { 0%, 50% { transform: scaleY(0); } 100% { transform: scaleY(1); } }
@keyframes prEnche1x { 0% { transform: scaleX(0); } 50%, 100% { transform: scaleX(1); } }
@keyframes prEnche2x { 0%, 50% { transform: scaleX(0); } 100% { transform: scaleX(1); } }
@keyframes prAcende2 { 0%, 49% { border-color: var(--lab-line-2); background: var(--lab-bg); } 50%, 100% { border-color: #E8631F; background: #E8631F; } }
@keyframes prAcende3 { 0%, 98% { border-color: var(--lab-line-2); background: var(--lab-bg); } 99%, 100% { border-color: #E8631F; background: #E8631F; } }
@keyframes prAnda { from { transform: translateX(0); } to { transform: translateX(100%); } }
@keyframes prPula { to { translate: 0 -4px; } }
</style>
