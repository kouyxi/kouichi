<script setup lang="ts">
// Trabalhos. Saiu da home em 07/11 porque era um caso real e dois conceitos
// desenhados; volta com o que dá pra abrir e testar. O selo diz o que é cada
// um: cliente no ar ou demonstração (negócio fictício, o próprio site avisa).
const trabalhos = [
  {
    nome: 'Cafuné, pet shop',
    selo: 'Demonstração',
    real: false,
    d: 'O cliente escolhe serviço, porte e horário, e a mensagem chega pronta no WhatsApp da loja.',
    url: 'https://cafune-demo.pages.dev/',
    shot: '/img/proj-cafune.webp',
    track: 'proj_cafune'
  },
  {
    nome: 'Pilar Odontologia, implantes',
    selo: 'Demonstração',
    real: false,
    d: 'O implante se monta na tela conforme a pessoa rola, e o agendamento já sai com o tratamento e o período escolhidos.',
    url: 'https://pilar-demo.pages.dev/',
    shot: '/img/proj-pilar.webp',
    track: 'proj_pilar'
  }
]
</script>

<template>
  <section id="trabalhos" class="wk sec">
    <div class="sec-in">
      <p class="sec-rotulo">Trabalhos</p>
      <div>
        <header class="wk-head">
          <h2 class="sec-h2">Dá pra abrir e testar.</h2>
          <p class="sec-lead">Duas demonstrações, uma de pet shop e uma de clínica de implante, com negócios fictícios. Abra no celular, que é onde o seu cliente vai ver.</p>
        </header>

        <ul class="wk-grid">
          <li v-for="t in trabalhos" :key="t.nome">
            <a :href="t.url" target="_blank" rel="noopener" :data-track="t.track" class="wk-card">
              <span class="wk-shot">
                <img
                  :src="t.shot"
                  :alt="`${t.real ? 'Site' : 'Site de demonstração'} ${t.nome}, feito por Kouichi`"
                  width="1600"
                  height="1000"
                  loading="lazy"
                  decoding="async"
                />
                <span class="wk-selo"><span v-if="t.real" class="pulso" />{{ t.selo }}</span>
              </span>
              <span class="wk-body">
                <span class="wk-nome sec-h3">{{ t.nome }}</span>
                <span class="wk-d">{{ t.d }}</span>
                <span class="wk-abrir">Abrir o site <span aria-hidden="true">↗</span></span>
              </span>
            </a>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.wk-head { margin-bottom: var(--sp-4); }

.wk-grid { display: grid; gap: var(--sp-3); list-style: none; padding: 0; margin: 0; }
@media (min-width: 700px) { .wk-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }

/* mesmo cartão do Processo: superfície um degrau acima, filete, raio 4px */
.wk-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--lab-surface);
  color: var(--lab-fg);
  border: 1px solid var(--lab-line);
  border-radius: 4px;
  overflow: hidden;
  text-decoration: none;
  transition: border-color 0.25s var(--ease);
}
.wk-card:hover { border-color: var(--lab-line-2); }

.wk-shot {
  position: relative;
  display: block;
  aspect-ratio: 16 / 10;
  border-bottom: 1px solid var(--lab-line);
  overflow: hidden;
}
.wk-shot img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top left;
  transition: transform 0.5s var(--ease);
}
.wk-card:hover .wk-shot img { transform: scale(1.03); }

/* à direita: à esquerda cobre a logo no print */
.wk-selo {
  position: absolute;
  top: var(--sp-1);
  right: var(--sp-1);
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.3rem 0.75rem;
  border-radius: 999px;
  background: var(--lab-bg);
  color: var(--lab-fg);
  font-size: var(--t-xs);
  font-weight: 600;
}

.wk-body { display: grid; gap: var(--sp-1); padding: var(--sp-3); }
.wk-d { line-height: 1.6; color: var(--lab-dim); }
.wk-abrir { margin-top: var(--sp-1); font-weight: 600; color: var(--lab-accent); }

@media (prefers-reduced-motion: reduce) {
  .wk-card:hover .wk-shot img { transform: none; }
}
</style>
