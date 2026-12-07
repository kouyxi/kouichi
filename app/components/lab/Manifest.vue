<script setup lang="ts">
import { waLink } from '~/data/contato'

// Quem faz v3 (07/12/2026, home B, ref. "faz parte" da Human): um cartão
// largo, retrato à esquerda sumindo na placa, duas frases e os fatos que dá
// para conferir. Saiu o papel lilás: a página toda é noite agora.
// Foto: a que ele escolheu (27/11). A de camiseta branca com o leque foi vetada.
const waSobre = waLink('Oi, Kouichi! Vi o seu site e queria conversar sobre o meu. Meu negócio é ')
const fatos = ['goiânia', 'respondo no mesmo dia', 'pix em nome de Victor Kouichi']
</script>

<template>
  <section id="sobre" class="mf sec" aria-labelledby="mf-h">
    <div class="sec-in">
      <article class="mf-card placa">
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

        <div class="mf-txt">
          <p class="sec-rotulo">quem faz</p>
          <h2 id="mf-h" class="sec-h2 mf-h2">Sou o Victor Kouichi, e quem te responde sou eu.</h2>
          <p class="mf-p">
            Faço site para negócio local e limpo site invadido. Minha carteira ainda é curta:
            daí o prazo curto, o valor justo e a prévia de graça.
          </p>
          <ul class="mf-fatos">
            <li v-for="f in fatos" :key="f">{{ f }}</li>
          </ul>
          <a :href="waSobre" target="_blank" rel="noopener" data-track="wa_sobre" class="mf-cta">
            <span class="pulso" aria-hidden="true" />
            Falar comigo no WhatsApp
          </a>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.mf-card { display: grid; padding: 0; overflow: hidden; }
@media (min-width: 900px) { .mf-card { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); } }

/* o retrato some na placa pela direita (por baixo no celular) */
.mf-foto { margin: 0; height: 20rem; }
.mf-foto img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 30%;
  -webkit-mask-image: linear-gradient(to bottom, #000 70%, transparent);
  mask-image: linear-gradient(to bottom, #000 70%, transparent);
}
@media (min-width: 900px) {
  .mf-foto { height: auto; min-height: 34rem; }
  .mf-foto img {
    -webkit-mask-image: linear-gradient(to right, #000 45%, transparent 98%);
    mask-image: linear-gradient(to right, #000 45%, transparent 98%);
  }
}

.mf-txt {
  display: grid;
  align-content: center;
  justify-items: start;
  gap: 1.25rem;
  padding: clamp(1.5rem, 4vw, 3.5rem);
}
.mf-h2 { max-width: 16ch; }
.mf-p { max-width: 40ch; font-size: 1.0625rem; line-height: 1.6; color: var(--lab-dim); }
.mf-fatos { display: flex; flex-wrap: wrap; gap: 0.5rem; margin: 0; padding: 0; list-style: none; }
.mf-fatos li {
  padding: 0.35rem 0.7rem;
  border: 1px solid var(--lab-line-2);
  border-radius: 6px;
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  color: var(--lab-dim);
}
.mf-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  min-height: 3rem;
  margin-top: 0.5rem;
  padding: 0 1.4rem;
  border-radius: 8px;
  border: 1px solid rgb(169 200 216 / 0.45);
  font-weight: 500;
  transition: background-color 0.2s ease-out, border-color 0.2s ease-out;
}
.mf-cta:hover { background: rgb(169 200 216 / 0.1); border-color: var(--lab-accent); }
</style>
