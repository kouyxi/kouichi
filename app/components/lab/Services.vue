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

// Preço (07/12/2026, home B, ref. Human Academy): um cartão só para o site
// novo, dividido como o de preço da Human (painel com luz à esquerda, valor e
// botão à direita), e a limpeza num cartão menor embaixo. Textos e valores
// são os mesmos do vault.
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
  <section id="servicos" class="sv sec claro" aria-labelledby="sv-h">
    <div class="sec-in">
      <header v-reveal class="cab">
        <div>
          <p class="sec-rotulo">preço</p>
          <h2 id="sv-h" class="sec-h2">Um site que leva o cliente direto para o seu WhatsApp.</h2>
        </div>
        <p class="cab-p">O preço está aqui, sem orçamento escondido. Você só paga depois de ver a prévia.</p>
      </header>

      <article id="site-novo" v-reveal class="sv-card placa" aria-labelledby="sv-site-h">
        <div class="sv-luz">
          <p class="sv-tag">site novo · até 5 páginas</p>
          <h3 id="sv-site-h" class="sv-luz-h">Você vê pronto, aprova e só então paga.</h3>
          <ul class="sv-inclui">
            <li v-for="i in inclui" :key="i.f"><b>{{ i.f }}</b> {{ i.d }}</li>
          </ul>
        </div>

        <div class="sv-preco">
          <p class="sv-escassez">preço de começo · até o 5º cliente</p>
          <p class="sv-valor">R$&nbsp;600</p>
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

      <!-- Segundo serviço. Sem medo, sem pressa, sem nome de casa de aposta:
           o dono chega desconfiado, e o que convence é conferir sozinho e
           pagar depois de ver limpo. -->
      <article id="site-invadido" v-reveal="{ delay: 100 }" class="sv-inv" aria-labelledby="sv-inv-h">
        <div class="sv-inv-txt">
          <p class="sv-tag">site invadido · wordpress</p>
          <h3 id="sv-inv-h" class="sv-inv-h">Página de aposta no Google com o nome do seu site? É invasão, e eu limpo.</h3>
          <p class="sv-inv-p">Confira em 10 segundos, colando isto no Google:</p>
          <button type="button" class="sv-busca" data-track="copiar_busca" @click="copiarBusca">
            <LabGoogleG :size="16" />
            <code>{{ BUSCA }}</code>
            <span class="sv-copiar" aria-live="polite">{{ copiado ? 'Copiado ✓' : 'Copiar' }}</span>
          </button>
        </div>
        <div class="sv-inv-lado">
          <p class="sv-inv-valor"><strong>R$&nbsp;300</strong> por site, até a 5ª limpeza · depois, R$ 450</p>
          <ul class="sv-inclui sv-inclui-inv">
            <li v-for="i in limpezaInclui" :key="i.f"><b>{{ i.f }}</b> {{ i.d }}</li>
          </ul>
          <a :href="waInvadido" target="_blank" rel="noopener" data-track="wa_invadido" class="sv-cta-inv">Pedir diagnóstico grátis</a>
          <p class="sv-nota">Autorização por escrito antes de qualquer acesso. <a href="#faq-invadido">Passo a passo e garantia</a></p>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.sv .sec-in { gap: var(--sp-3); }
.sv .cab { margin-bottom: var(--sp-2); }
.sv-tag { font-family: var(--font-mono); font-size: 0.8125rem; color: var(--lab-dim); }
.sv-inclui { display: grid; gap: 0.6rem; margin: 0; padding: 0; list-style: none; }
.sv-inclui li { position: relative; padding-left: 1.4rem; line-height: 1.45; color: var(--lab-dim); }
.sv-inclui li::before { content: ''; position: absolute; left: 0; top: 0.5em; width: 7px; height: 7px; border-radius: 1px; background: var(--lab-accent); }
.sv-inclui b { font-weight: 500; color: var(--lab-fg); }

/* ---------- site novo: o cartão dividido ---------- */
.sv-card { display: grid; padding: 0; overflow: hidden; }
@media (min-width: 900px) { .sv-card { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); } }
/* o painel da luz: a placa com a luz gelo mais forte, vinda do canto */
.sv-luz {
  display: grid;
  align-content: space-between;
  gap: var(--sp-4);
  padding: clamp(1.5rem, 3.5vw, 3rem);
  background:
    radial-gradient(70% 90% at 88% 8%, rgb(169 200 216 / 0.32), transparent 70%),
    linear-gradient(160deg, #1C2546, #0E1222 75%);
}
.sv-luz-h { font-size: clamp(1.7rem, 3vw, 2.5rem); font-weight: 400; line-height: 1.06; letter-spacing: -0.03em; max-width: 18ch; text-wrap: balance; }
.sv-preco { display: grid; align-content: start; gap: 1rem; padding: clamp(1.5rem, 3.5vw, 3rem); }
.sv-escassez { font-family: var(--font-mono); font-size: 0.8125rem; color: var(--lab-dim); }
.sv-valor {
  font-size: clamp(3.4rem, 6vw, 5rem);
  font-weight: 520;
  font-stretch: 118%;
  line-height: 0.95;
  letter-spacing: -0.03em;
  color: #F6ED99;
}
.sv-preco-sub { font-size: 0.875rem; line-height: 1.5; color: var(--lab-dim); }
.sv-preco-sub b { font-weight: 500; color: var(--lab-fg); }
.sv-cta { width: 100%; margin-top: 0.5rem; }
.sv-garantia { display: flex; align-items: baseline; gap: 0.6rem; font-size: 0.92rem; color: var(--lab-dim); }
.sv-garantia .pulso { transform: translateY(-1px); }
.sv-garantia strong { font-weight: 500; color: var(--lab-fg); }
.sv-extra { padding-top: 1rem; border-top: 1px solid var(--lab-line-2); font-size: 0.875rem; color: var(--lab-dim); }
.sv-extra a { color: var(--lab-fg); font-weight: 500; text-decoration: underline; text-underline-offset: 4px; }

/* ---------- limpeza: o cartão menor ---------- */
/* papel claro, não placa: os dois cartões de preço não podem ser iguais */
.sv-inv {
  display: grid;
  gap: var(--sp-4);
  padding: clamp(1.5rem, 3vw, 2.5rem);
  border-radius: 12px;
  background: var(--lab-surface);
  box-shadow: 0 0 0 1px var(--lab-line), 0 24px 48px -32px rgb(7 8 15 / 0.35);
}
@media (min-width: 900px) { .sv-inv { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); } }
.sv-inv-txt { display: grid; gap: 0.9rem; align-content: start; }
.sv-inv-h { font-size: var(--t-h3); font-weight: 400; line-height: 1.12; letter-spacing: -0.025em; max-width: 26ch; text-wrap: balance; }
.sv-inv-p { color: var(--lab-dim); }
.sv-inv-lado { display: grid; gap: 1rem; align-content: start; justify-items: start; }
.sv-inv-valor { font-size: 0.875rem; color: var(--lab-dim); }
.sv-inv-valor strong { display: block; margin-bottom: 0.2rem; font-size: 2rem; font-weight: 500; letter-spacing: -0.02em; color: var(--lab-fg); }
.sv-cta-inv {
  display: inline-flex;
  align-items: center;
  min-height: 3rem;
  padding: 0 1.4rem;
  border-radius: 8px;
  background: var(--lab-act);
  color: var(--lab-act-ink);
  font-weight: 500;
  transition: background-color 0.2s ease-out;
}
.sv-cta-inv:hover { background: var(--lab-act-hover); }
.sv-nota { font-size: 0.85rem; color: var(--lab-dim); }
.sv-nota a { color: var(--lab-fg); text-decoration: underline; text-underline-offset: 4px; }

.sv-busca {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  width: 100%;
  max-width: 30rem;
  padding: 0.7rem 0.8rem 0.7rem 1rem;
  border: 1px solid var(--lab-line-2);
  border-radius: 8px;
  background: var(--lab-bg);
  color: var(--lab-dim);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: border-color 0.2s ease-out;
}
.sv-busca:hover { border-color: var(--lab-accent); }
.sv-busca code { flex: 1; min-width: 0; font-family: var(--font-mono); font-size: 0.875rem; color: var(--lab-fg); overflow-wrap: break-word; }
.sv-copiar { flex: none; padding: 0.3rem 0.7rem; border-radius: 4px; background: color-mix(in srgb, var(--lab-accent) 12%, transparent); color: var(--lab-accent); font-size: 0.8rem; font-weight: 500; }
@media (max-width: 420px) {
  .sv-busca { gap: 0.5rem; padding: 0.65rem 0.75rem; }
  .sv-busca code { font-size: 0.85rem; }
}
</style>
