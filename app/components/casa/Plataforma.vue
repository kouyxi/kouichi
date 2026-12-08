<script setup lang="ts">
// Dois cartões (molde: Biblioteca e Aura da Human). No lugar do vídeo,
// a tela do site; no segundo, os dois sites como abrem no celular.
</script>

<template>
  <section class="pl" aria-label="O que o site faz">
    <div class="pl-grade">
      <article class="pl-c">
        <div class="pl-filme">
          <img src="/img/trab-toalha.webp" alt="Site de pet shop com o botão de agendar pelo WhatsApp" width="1200" height="750" loading="lazy" decoding="async" />
        </div>
        <div class="pl-txt">
          <p class="pl-rot">Para vender</p>
          <h3 class="pl-nome c-prata">Pedido no WhatsApp</h3>
          <p class="pl-desc">O cliente escolhe no site e a mensagem já chega pronta, com o que ele quer e quando</p>
        </div>
      </article>
      <article class="pl-c">
        <div class="pl-filme pl-cels">
          <img src="/img/trab-matiz-cel.webp" alt="Site de clínica aberto no celular" width="360" height="779" loading="lazy" decoding="async" />
          <img src="/img/trab-toalha-cel.webp" alt="Site de pet shop aberto no celular" width="360" height="779" loading="lazy" decoding="async" />
        </div>
        <div class="pl-txt">
          <p class="pl-rot">Para o celular</p>
          <h3 class="pl-nome c-prata">Feito no celular</h3>
          <p class="pl-desc">Desenhado primeiro para a tela pequena, onde seu cliente está: abre rápido e o WhatsApp fica à vista</p>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.pl { position: relative; z-index: 3; padding: 0 0 var(--c-sec); background: var(--c-noite); }
.pl-grade { display: grid; gap: 1rem; width: var(--c-larga); margin-inline: auto; }
.pl-c { display: grid; align-content: start; padding: 0.5rem; border-radius: var(--c-raio); background: rgb(255 255 255 / 0.024); box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.08); }
.pl-filme { aspect-ratio: 16 / 9; overflow: hidden; border-radius: calc(var(--c-raio) - 0.5rem); background: #000; }
.pl-filme img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: top center; }
.pl-cels {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 6%;
  padding-top: 7%;
  background: radial-gradient(60% 80% at 50% 100%, rgb(76 120 230 / 0.35), transparent 70%), linear-gradient(180deg, #0B1220, #05080F);
}
.pl-cels img { width: 26%; height: auto; border-radius: 0.875rem; box-shadow: 0 0 0 1px rgb(255 255 255 / 0.12), 0 1.5rem 3rem -1rem rgb(0 0 0 / 0.8); }
.pl-cels img + img { margin-top: 5%; }
.pl-txt { display: grid; gap: 0.5rem; padding: 1.25rem 0.75rem 1rem; }
.pl-rot { font-size: 11px; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase; color: var(--c-suave); }
.pl-nome { width: fit-content; font-size: clamp(1.875rem, 3vw, 2.625rem); font-weight: 400; line-height: 1; letter-spacing: -0.04em; }
.pl-desc { max-width: 30rem; font-size: 1rem; line-height: 1.45; color: rgb(240 240 240 / 0.8); text-wrap: balance; }
@media (min-width: 768px) {
  .pl-grade { grid-template-columns: 1fr 1fr; gap: 1.25rem; }
  .pl-txt { padding: 1.5rem 1.25rem 1.25rem; }
}
</style>
