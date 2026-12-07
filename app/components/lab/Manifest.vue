<script setup lang="ts">
import { waLink } from '~/data/contato'

// Quem faz v2 (27/11/2026): retrato + carta (escolha dele). A v1 era um
// parágrafo grande com metade da largura vazia e sem rosto. Agora o cliente
// vê quem atende. Os princípios "Sem exagero" e "Nada sobrando" viraram uma
// frase da carta; "Combinado antes" saiu porque o Como funciona já diz.
// Foto: a que ele escolheu (27/11, ~/Downloads/20260329_1846271.webp, 528x612).
// A de camiseta branca com o leque foi vetada ("troque essa selfie").
const waSobre = waLink('Oi, Kouichi! Vi o seu site e queria conversar sobre o meu. Meu negócio é ')
</script>

<template>
  <section id="sobre" class="mf sec cap-laranja">
    <div class="sec-in mf-grade">
      <figure class="mf-foto">
        <img
          src="/img/kouichi-retrato.webp"
          alt="Victor Kouichi, sorrindo, de óculos e camiseta escura"
          width="490"
          height="612"
          loading="lazy"
          decoding="async"
        />
      </figure>

      <div class="mf-carta">
        <p class="sec-rotulo">Quem faz</p>
        <h2 class="mf-h2">Sou o Victor Kouichi, de Goiânia.</h2>

        <div class="mf-texto">
          <p>
            <strong>Faço site para negócio local e limpo site invadido.</strong> No caminho,
            conserto o que quebra: o formulário que não envia, a página torta
            no celular, o site que começou a mostrar aposta.
          </p>
          <p>
            <strong>Site bonito que não gera contato é despesa.</strong> Por isso tudo na página
            leva até o seu WhatsApp, e nada promete o que não dá pra provar.
          </p>
          <p>
            <strong>Minha carteira ainda é curta.</strong> Daí o prazo curto, o valor justo e a
            prévia de graça: estou construindo reputação, e isso joga a seu favor.
          </p>
        </div>

        <div class="mf-pe">
          <p class="mf-eu">Respondo eu mesmo, no WhatsApp.</p>
          <a :href="waSobre" target="_blank" rel="noopener" data-track="wa_sobre" class="mf-cta">
            <i class="mf-sinal" aria-hidden="true" />
            Falar comigo
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* .mf na frente: o .lab .sec-in do index define gap e ganhava */
.mf .mf-grade {
  display: grid;
  gap: var(--sp-4);
}
@media (min-width: 900px) {
  .mf .mf-grade {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    column-gap: clamp(2.5rem, 6vw, 6rem);
    align-items: center;
  }
}

/* ---------- retrato ---------- */
.mf-foto {
  margin: 0;
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  aspect-ratio: 4 / 5;
  background: #DDD3EC;
}
.mf-foto img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 35%;
}
@media (max-width: 899px) {
  .mf-foto { aspect-ratio: 1; max-width: 26rem; }
}

/* ---------- carta ---------- */
.mf-h2 {
  margin-top: var(--sp-1);
  font-family: var(--font-display);
  font-weight: var(--w-display, 500);
  font-size: clamp(1.9rem, 3.4vw, 2.9rem);
  line-height: 1.1;
  letter-spacing: -0.025em;
  text-wrap: balance;
}
.mf-texto {
  display: grid;
  gap: var(--sp-2);
  margin-top: var(--sp-3);
  max-width: 34rem;
  font-size: 1.0625rem;
  line-height: 1.6;
  color: var(--lab-fg);
}
.mf-texto p { text-wrap: pretty; }
/* a abertura de cada parágrafo em negrito: dá para ler a carta só por elas */
.mf-texto strong { font-weight: 600; }

.mf-pe {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--sp-2) var(--sp-3);
  margin-top: var(--sp-3);
  padding-top: var(--sp-3);
  border-top: 1px solid var(--lab-line);
  max-width: 34rem;
}
.mf-eu { font-weight: 500; }
.mf-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  min-height: 3rem;
  padding: 0 1.5rem;
  border-radius: 8px;
  background: var(--lab-act);
  color: var(--lab-act-ink);
  font-weight: 500;
  transition: background-color 0.2s ease-out, transform 0.15s ease-out;
}
.mf-cta:hover { background: var(--lab-act-hover); }
/* secundário do manual: o quadrado menta diz que a conversa está aberta */
.mf-sinal { width: 8px; height: 8px; border-radius: 1px; background: #8EE3C0; }
.mf-cta:active { transform: translateY(1px); }
</style>
