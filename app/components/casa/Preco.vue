<script setup lang="ts">
// Preço (molde: ficha dividida da Human). Textos de preço e oferta são os
// mesmos de sempre: De R$ 900 por R$ 600, até o 5º cliente. Não mexer.
import { waLink } from '~/data/contato'

const waSite = waLink('Oi, Kouichi! Quero a prévia do meu site. Meu negócio é ')
const waMaior = waLink('Oi, Kouichi! Preciso de um site com mais de 5 páginas. Meu negócio é ')
const itens = [
  { t: 'Prévia grátis', d: 'Você vê o site pronto antes de pagar qualquer coisa' },
  { t: 'Feito para o celular', d: 'Com o WhatsApp à vista em todas as páginas' },
  { t: 'Duas rodadas de ajuste', d: 'Uma na página inicial, outra no resto' },
  { t: 'No ar em 5 a 15 dias úteis', d: 'Contando de quando você aprova a prévia' },
  { t: 'Contrato e recibo', d: 'Contrato simples em PDF e recibo de cada Pix' },
  { t: 'Sem mensalidade obrigatória', d: 'O site vai ao ar num link gratuito', selo: 'Incluso' },
  { t: 'Domínio no seu nome', d: 'Quando quiser o .com.br, com o custo na mesa antes' },
  { t: 'Conversa direto comigo', d: 'Respondo no mesmo dia, sem atendente' }
]
</script>

<template>
  <section id="preco" class="pc" aria-labelledby="pc-h">
    <div class="pc-ficha">
      <div class="pc-lado">
        <span class="pc-ribs" aria-hidden="true" />
        <KStudio class="pc-marca" aria-label="Kouichi Studio" />
        <h2 id="pc-h" class="pc-tit">Tudo isso<br /><span>por um preço<br />de começo</span></h2>
        <picture class="pc-estrela" aria-hidden="true">
          <source type="image/avif" srcset="/img/marca/glifo-640.avif" />
          <img src="/img/marca/glifo-640.webp" alt="" width="640" height="640" loading="lazy" decoding="async" />
        </picture>
      </div>

      <div class="pc-corpo">
        <div class="pc-oferta">
          <p class="pc-selo" aria-hidden="true"><small>até o</small><span>5º</span><small>cliente</small></p>
          <p class="pc-ancora">De <s>R$&nbsp;900</s></p>
          <p class="pc-valor"><span class="pc-x">por</span><span class="pc-prata">R$&nbsp;600</span></p>
          <p class="pc-avista">condição até o 5º cliente · <b>pagamento só depois de aprovar</b></p>
          <a :href="waSite" target="_blank" rel="noopener" class="c-botao pc-cta" data-track="wa_plano_ate_5_paginas">Ver minha prévia</a>
          <p class="pc-nota">A prévia não custa nada. Não gostou, não paga.</p>
        </div>

        <div class="pc-inclui">
          <p class="c-rot pc-rot">Tudo o que vem no site</p>
          <ul class="pc-lista">
            <li class="pc-largo pc-destaque">
              <svg class="pc-mk" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 0c.4 3.2 2.8 5.6 6 6-3.2.4-5.6 2.8-6 6-.4-3.2-2.8-5.6-6-6 3.2-.4 5.6-2.8 6-6Z" /></svg>
              <div><strong>Site sob medida de até 5 páginas</strong><span class="pc-txt">Feito do zero para o seu negócio: design, texto, código e publicação</span></div>
            </li>
            <li v-for="i in itens" :key="i.t">
              <svg class="pc-mk" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 0c.4 3.2 2.8 5.6 6 6-3.2.4-5.6 2.8-6 6-.4-3.2-2.8-5.6-6-6 3.2-.4 5.6-2.8 6-6Z" /></svg>
              <div><span v-if="i.selo" class="pc-bonus">{{ i.selo }}</span><strong>{{ i.t }}</strong><span class="pc-txt">{{ i.d }}</span></div>
            </li>
            <li class="pc-largo">
              <svg class="pc-mk" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 0c.4 3.2 2.8 5.6 6 6-3.2.4-5.6 2.8-6 6-.4-3.2-2.8-5.6-6-6 3.2-.4 5.6-2.8 6-6Z" /></svg>
              <div><strong>Mais de 5 páginas?</strong><span class="pc-txt"><a :href="waMaior" target="_blank" rel="noopener" data-track="wa_plano_mais_de_5_paginas">Me chama</a>: o valor sai na primeira conversa.</span></div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pc {
  --respiro: clamp(1.5rem, 3vw, 2.5rem);
  --valor: clamp(4rem, 1rem + 13vw, 6.5rem);
  --selo: 6rem;
  --selo-sobe: -0.62;
  --papel: #F6F8FC;
  --papel-forte: #F6F8FCDB;
  --papel-suave: #F6F8FCB8;
  --fio: #FFFFFF1F;
  --prata-ceu: linear-gradient(115deg, #F1F2EF 12%, #D3CDF3 46%, #BCD9EE 78%, #F1F2EF 98%);
  position: relative;
  overflow-x: clip;
  padding: var(--c-sec) 0 calc(var(--c-sec) / 2);
  background: var(--c-noite);
}
.pc-ficha {
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  width: var(--c-larga);
  margin-inline: auto;
  border-radius: var(--c-raio);
  background: radial-gradient(ellipse 60% 34% at 64% 8%, #5680EC38, transparent 70%), linear-gradient(160deg, #18275A 0%, #0F1A40 48%, #080E26 100%);
  color: var(--papel);
  box-shadow: rgb(0 0 0 / 0.45) 0 2rem 6rem;
}
.pc-ficha::after { content: ''; position: absolute; inset: 0; z-index: 3; border-radius: inherit; pointer-events: none; box-shadow: rgb(255 255 255 / 0.2) 0 1px inset, rgb(255 255 255 / 0.08) 0 0 0 1px inset; }

.pc-lado {
  --vao: 11rem;
  --luz-x: 54%;
  --luz-y: calc(100% - var(--vao) / 2 - 0.5rem);
  --luz-tam: 21rem;
  --luz-giro: 0deg;
  position: relative;
  isolation: isolate;
  overflow: clip;
  display: grid;
  align-content: start;
  padding: var(--respiro) var(--respiro) calc(var(--respiro) + var(--vao));
  border-radius: var(--c-raio) var(--c-raio) 0 0;
  background: radial-gradient(ellipse 62% 58% at var(--luz-x) var(--luz-y), #4C78E694, transparent 70%), radial-gradient(ellipse 50% 60% at 0% 100%, #C3B7F233, transparent 70%), radial-gradient(ellipse 45% 50% at 100% 0%, #8FC6E82E, transparent 70%), linear-gradient(160deg, #31498D 0%, #243C82 50%, #0E1C49 100%);
}
.pc-ribs { position: absolute; inset: 0; z-index: 0; opacity: 0.45; pointer-events: none; background: linear-gradient(90deg, #040A1752, transparent 30%, #060C1A33 57%, #989FC23B 90%, transparent), repeating-linear-gradient(90deg, #ADBED824 0, #6B7EA20D 1px, transparent 4px, #03081433 10px, #03081447 12px, #ADBED824 13px); }
.pc-lado > :not(.pc-ribs, .pc-estrela) { position: relative; z-index: 1; }
.pc-marca { width: clamp(10rem, 16vw, 14.5rem); height: auto; color: var(--papel); }
.pc-tit { margin-top: clamp(1.5rem, 3vw, 2.25rem); font-size: var(--c-tit); font-weight: 400; line-height: 1.02; letter-spacing: -0.045em; }
.pc-tit span { padding-block: 0.04em; background: var(--prata-ceu); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
.pc-estrela { position: absolute; z-index: 0; left: calc(var(--luz-x) - var(--luz-tam) / 2); top: calc(var(--luz-y) - var(--luz-tam) / 2); width: var(--luz-tam); aspect-ratio: 1; opacity: 0.95; mix-blend-mode: screen; pointer-events: none; transform: rotate(var(--luz-giro)); -webkit-mask-image: radial-gradient(circle, #000 30%, transparent 68%); mask-image: radial-gradient(circle, #000 30%, transparent 68%); }
.pc-estrela img { width: 100%; height: 100%; }

.pc-corpo { position: relative; display: grid; align-content: start; padding: var(--respiro); box-shadow: inset 0 1px 0 #FFFFFF1F; }
.pc-oferta { display: grid; justify-items: stretch; }
.pc-selo {
  position: absolute;
  z-index: 4;
  top: calc(var(--selo) * var(--selo-sobe));
  right: var(--selo-direita, 0);
  display: grid;
  place-content: center;
  justify-items: center;
  width: var(--selo);
  aspect-ratio: 1;
  border-radius: 50%;
  background: linear-gradient(115deg, #F1F2EF 15%, #8CAABD 60%, #D4E1E7 90%);
  color: var(--c-noite);
  line-height: 1;
  rotate: -12deg;
  box-shadow: rgb(255 255 255 / 0.6) 0 0 0 1px inset, rgb(0 0 0 / 0.55) 0 1.25rem 2.5rem -0.75rem;
}
.pc-selo span { font-size: calc(var(--selo) * 0.36); letter-spacing: -0.05em; }
.pc-selo small { font-size: calc(var(--selo) * 0.1); font-weight: 500; letter-spacing: 0.16em; text-transform: uppercase; }
.pc-selo small:first-child { margin-bottom: calc(var(--selo) * 0.04); }
.pc-selo small:last-child { margin-top: calc(var(--selo) * 0.03); }
@media (prefers-reduced-motion: no-preference) {
  .pc-selo { animation: pc-balanca 6s ease-in-out infinite alternate; }
}
@keyframes pc-balanca { from { rotate: -14deg; } to { rotate: -8deg; } }
.pc-ancora { font-size: clamp(1.25rem, 1.8vw, 1.625rem); line-height: 1.1; letter-spacing: -0.02em; color: var(--papel-suave); }
.pc-ancora s { position: relative; text-decoration: none; }
.pc-ancora s::after { content: ''; position: absolute; left: -0.12em; right: -0.12em; top: 52%; height: max(2px, 0.07em); border-radius: 999px; background: var(--c-gelo); }
.pc-valor { display: flex; align-items: flex-start; gap: 0.1em; margin-top: 0.5rem; font-size: var(--valor); line-height: 0.95; letter-spacing: -0.05em; white-space: nowrap; }
.pc-x { margin-top: 0.32em; font-size: 0.3em; letter-spacing: -0.01em; color: var(--c-gelo); }
.pc-prata { padding-block: 0.04em; background: var(--prata-ceu); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
.pc-avista { margin-top: 0.5rem; font-size: clamp(1rem, 1.3vw, 1.125rem); color: var(--papel-suave); }
.pc-avista b { font-weight: 400; color: var(--papel); }
.pc-cta { margin-top: clamp(1.75rem, 3vw, 2.25rem); }
.pc-nota { margin-top: 0.875rem; font-size: 0.75rem; color: var(--papel-suave); }

.pc-inclui { margin-top: clamp(2.5rem, 5vw, 3.5rem); }
.pc-rot { padding-bottom: 1rem; border-bottom: 1px solid var(--fio); color: var(--papel-forte); }
.pc-lista { display: grid; grid-template-columns: minmax(0, 1fr); column-gap: clamp(1.5rem, 3vw, 2.5rem); margin: 0; padding: 0; list-style: none; }
.pc-lista li { display: grid; grid-template-columns: 0.75rem minmax(0, 1fr); align-items: start; gap: 0.75rem; padding-block: 0.875rem 1rem; border-bottom: 1px solid var(--fio); }
.pc-lista li:last-child { border-bottom: 0; }
.pc-mk { width: 0.75rem; height: 0.75rem; margin-top: 0.3rem; fill: var(--c-gelo); }
.pc-lista strong { display: block; font-size: clamp(1rem, 0.9rem + 0.3vw, 1.125rem); font-weight: 400; line-height: 1.25; letter-spacing: -0.015em; text-wrap: balance; }
.pc-txt { display: block; margin-top: 0.3rem; font-size: 0.875rem; line-height: 1.45; color: var(--papel-suave); text-wrap: pretty; }
.pc-txt a { color: var(--papel); text-decoration: underline; text-underline-offset: 0.2em; }
.pc-destaque strong { font-size: clamp(1.375rem, 1.1rem + 0.9vw, 1.75rem); letter-spacing: -0.03em; background: linear-gradient(115deg, #F1F2EF 15%, #8CAABD 60%, #D4E1E7 90%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
.pc-destaque .pc-txt { color: var(--papel-forte); }
.pc-destaque .pc-mk { margin-top: 0.55rem; }
.pc-bonus { display: inline-block; margin-bottom: 0.4rem; padding: 0.1875rem 0.5rem; border-radius: 999px; box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--c-gelo) 42%, transparent); font-size: 11px; font-weight: 500; line-height: 1.2; letter-spacing: 0.06em; text-transform: uppercase; color: var(--c-gelo); }

@media (min-width: 640px) {
  .pc-lado { --vao: 0rem; --luz-x: 80%; --luz-y: 52%; --luz-tam: 24rem; --luz-giro: 6deg; }
  .pc-lista { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .pc-largo { grid-column: 1 / -1; }
  .pc-oferta { justify-self: start; width: fit-content; }
}
@media (min-width: 768px) { .pc { --selo: 6.5rem; --selo-sobe: -0.5; } }
@media (min-width: 1024px) {
  .pc { --valor: clamp(5.75rem, 2.6rem + 5vw, 7.5rem); }
  .pc-ficha { grid-template-columns: minmax(0, 0.84fr) minmax(0, 1.16fr); }
  .pc-lado { --luz-x: 52%; --luz-y: 66%; --luz-tam: 38rem; border-radius: var(--c-raio) 0 0 var(--c-raio); }
  .pc-corpo { padding-inline: clamp(2rem, 4vw, 3.5rem) var(--respiro); box-shadow: inset 1px 0 0 #FFFFFF1F; }
}
@media (min-width: 1280px) { .pc { --selo: 8.5rem; --selo-sobe: 0.3; --selo-direita: 2.5rem; } }
@media (max-width: 767px) { .pc-ficha { width: calc(100% - 2.5rem); } }
</style>
