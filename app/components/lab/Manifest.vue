<script setup lang="ts">
import { waLink } from '~/data/contato'

// Quem faz v4 (07/12/2026): a seção inteira em aço-noite, o título em dois
// tons com a frase curta à direita, e o retrato sumindo num cartão noite.
// Foto com a cor real (manual: a paleta é direção, não filtro).
// Foto: a que ele escolheu (27/11). A de camiseta branca com o leque foi vetada.
const waSobre = waLink('Oi, Kouichi! Vi o seu site e queria conversar sobre o meu. Meu negócio é ')
const fatos = ['goiânia', 'respondo no mesmo dia', 'pix em nome de Victor Kouichi']
</script>

<template>
  <section id="sobre" class="mf sec cap-azul" aria-labelledby="mf-h">
    <div class="sec-in">
      <header v-reveal class="cab">
        <div>
          <p class="sec-rotulo">quem faz</p>
          <h2 id="mf-h" class="sec-h2 mf-h2">Sou o Victor Kouichi, <span class="tom">e quem te responde sou eu.</span></h2>
        </div>
        <p class="cab-p">Sem atendente, sem agência no meio: do primeiro oi ao site no ar, é comigo.</p>
      </header>

      <article class="mf-card" data-sobe>
        <figure class="mf-foto">
          <img
            src="/img/kouichi-retrato.webp"
            alt="Victor Kouichi, sorrindo, de óculos e camiseta escura"
            width="490"
            height="612"
            loading="lazy"
            decoding="async"
            data-parallax="6"
          />
        </figure>

        <div class="mf-txt">
          <p class="mf-p">
            Faço site para negócio local. Minha carteira ainda é curta:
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
.mf .sec-in { gap: var(--sp-4); }
.mf-h2 { max-width: 18ch; }

/* cartão noite dentro do aço-noite; o retrato some nele pela direita */
.mf-card {
  position: relative;
  display: grid;
  overflow: hidden;
  border-radius: 18px;
  background:
    radial-gradient(60% 70% at 100% 100%, rgb(169 200 216 / 0.14), transparent 70%),
    #07080F;
  box-shadow: inset 0 1px 0 rgb(243 240 238 / 0.08), 0 40px 80px -40px rgb(0 0 0 / 0.7);
}
@media (min-width: 900px) { .mf-card { grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); } }

.mf-foto { position: relative; margin: 0; height: 24rem; overflow: hidden; }
.mf-foto img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 30%;
  mask-image: linear-gradient(180deg, #000 55%, transparent 100%);
}
@media (min-width: 900px) {
  .mf-foto { height: auto; min-height: 30rem; }
  .mf-foto img { position: absolute; top: -8%; left: 0; height: 116%; mask-image: linear-gradient(90deg, #000 50%, transparent 100%); }
}

.mf-txt {
  display: grid;
  align-content: end;
  justify-items: start;
  gap: 1.25rem;
  padding: clamp(1.5rem, 4vw, 3.5rem);
  color: #F3F0EE;
}
@media (max-width: 899px) { .mf-txt { margin-top: -5rem; position: relative; } }
.mf-p { max-width: 36ch; font-size: clamp(1.125rem, 1.6vw, 1.375rem); line-height: 1.45; letter-spacing: -0.01em; }
.mf-fatos { display: flex; flex-wrap: wrap; gap: 0.5rem; margin: 0; padding: 0; list-style: none; }
.mf-fatos li {
  padding: 0.35rem 0.7rem;
  border: 1px solid rgb(243 240 238 / 0.18);
  border-radius: 6px;
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  color: rgb(201 205 214 / 0.75);
}
.mf-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  min-height: 3rem;
  margin-top: 0.5rem;
  padding: 0 1.4rem;
  border-radius: 8px;
  background: #F3F0EE;
  color: #07080F;
  font-weight: 500;
  transition: background-color 0.2s ease-out;
}
.mf-cta:hover { background: #fff; }
</style>
