<script setup lang="ts">
// Site no ar (molde: Comunidade). O número grande é fato do serviço (prazo),
// não métrica de cliente. Foto: ilustração feita no ChatGPT.
import { waLink } from '~/data/contato'

const whatsapp = waLink('Oi, Kouichi! Quero a prévia do meu site. Meu negócio é ')
</script>

<template>
  <section class="nt" aria-labelledby="nt-h">
    <div class="nt-caixa">
      <div class="nt-topo">
        <div>
          <p class="c-rot">Site no ar</p>
          <h2 id="nt-h" class="nt-tit">A loja fecha<br /><span class="c-prata">o site não</span></h2>
        </div>
        <p class="nt-apoio">Quem passa na frente pesquisa no celular antes de entrar. O site responde por você, até de noite.</p>
      </div>

      <div class="nt-filme">
        <picture>
          <source media="(max-width: 767px)" srcset="/img/comunidade-cel.webp" width="640" height="800" />
          <img src="/img/comunidade.webp" alt="Balcão de uma loja de bairro à noite, com um celular aceso sobre ele" width="1600" height="900" loading="lazy" decoding="async" />
        </picture>
        <span class="nt-sombra" aria-hidden="true" />
        <div class="nt-leg">
          <p class="nt-num"><span>15 dias</span><span class="nt-num-rot">úteis, no máximo, depois do sim</span></p>
          <p class="nt-frase">Seu negócio,<br />aberto a noite toda</p>
        </div>
      </div>

      <div class="nt-convite">
        <p>Seu próximo cliente pode te achar hoje à noite.</p>
        <a :href="whatsapp" target="_blank" rel="noopener" class="c-botao" data-track="noite_previa">Ver minha prévia</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.nt {
  position: relative;
  overflow: hidden;
  padding: var(--c-sec) 0;
  background: linear-gradient(180deg, var(--c-noite), transparent 18%), radial-gradient(ellipse at 50% 40%, #101F39, var(--c-noite) 70%);
  color: #F1F2EF;
}
.nt-caixa { width: var(--c-texto); margin-inline: auto; }
.nt-topo { display: flex; justify-content: space-between; align-items: flex-end; gap: 3rem; margin-bottom: 3rem; }
.nt-tit { margin-top: 1.25rem; font-size: var(--c-tit); font-weight: 400; line-height: 1.1; letter-spacing: -0.04em; }
.nt-apoio { max-width: 20rem; padding-bottom: 0.75rem; font-size: 1rem; line-height: 1.625; color: #A5B0BD; }

.nt-filme { position: relative; isolation: isolate; aspect-ratio: 16 / 8; overflow: hidden; border: 1px solid rgb(206 220 231 / 0.18); border-radius: 18px; background: #09111D; }
.nt-filme img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 40%; }
.nt-sombra { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(180deg, #0305074D 0%, transparent 30%, #03070E33 50%, #03070EE6 100%); }
.nt-leg { position: absolute; inset: auto clamp(1.5rem, 4vw, 3.5rem) clamp(1.5rem, 4vw, 3.5rem); display: flex; justify-content: space-between; align-items: flex-end; gap: clamp(1.5rem, 4vw, 3.5rem); color: #fff; pointer-events: none; }
.nt-num > span:first-child { display: block; font-size: clamp(5rem, 11vw, 10rem); line-height: 0.95; letter-spacing: -0.04em; }
.nt-num-rot { display: block; max-width: 22rem; margin-top: 0.75rem; font-size: clamp(1rem, 1.5vw, 1.25rem); line-height: 1.6; }
.nt-frase { font-size: clamp(1.5rem, 2.5vw, 2.25rem); line-height: 1.1; letter-spacing: -0.04em; }

.nt-convite { display: flex; justify-content: space-between; align-items: center; gap: 2rem; margin-top: 2rem; }
.nt-convite p { font-size: 1rem; line-height: 1.5; color: #A5B0BD; }
.nt-convite .c-botao { flex-shrink: 0; }

@media (max-width: 767px) {
  .nt { background: radial-gradient(ellipse 140% 42% at 50% 44%, #101F39, var(--c-noite) 70%); }
  .nt-topo { display: block; margin-bottom: 2rem; }
  .nt-apoio { margin-top: 2rem; padding-bottom: 0; }
  .nt-filme { aspect-ratio: 4 / 5; }
  .nt-frase { display: none; }
  .nt-num > span:first-child { font-size: 22vw; }
  .nt-convite { flex-direction: column; text-align: center; }
  .nt-convite p { max-width: 20rem; }
}
</style>
