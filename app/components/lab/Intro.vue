<script setup lang="ts">
import { waLink } from '~/data/contato'

// Topo v8 (10/12/2026, decisão dele): fim da estrutura copiada da Human. O
// fundo inteiro é "a luz da Órbita": o vidro fica fora do quadro, só os anéis
// de luz projetados na parede (gerados no ChatGPT a partir do símbolo E1).
// Layout 1 dele: título em cima à esquerda, texto e botão nos cantos de baixo,
// a troca de cena (noite/manhã/tarde) embaixo no meio. Abre na noite.
const nome = useState('lab-nome', () => '')
const ctaHref = computed(() =>
  nome.value.trim()
    ? waLink(`Oi, Kouichi! Quero a prévia do site de ${nome.value.trim()}.`)
    : waLink('Oi, Kouichi! Quero a prévia do meu site. Meu negócio é ')
)

const cenas = [
  { id: 'noite', nome: 'Noite' },
  { id: 'manha', nome: 'Manhã' },
  { id: 'tarde', nome: 'Tarde' }
] as const
// o cabeçalho lê a mesma cena para trocar de cor junto
const cena = useState<string>('lab-cena', () => 'noite')
</script>

<template>
  <section id="topo" class="intro" :class="[cena === 'noite' ? 'noite' : 'papel', `c-${cena}`]" aria-labelledby="intro-h1">
    <div class="intro-fundo" aria-hidden="true">
      <picture v-for="c in cenas" :key="c.id" :class="{ 'e-on': cena === c.id }">
        <source type="image/avif" :srcset="`/img/luz/${c.id}-900.avif 900w, /img/luz/${c.id}-1672.avif 1672w`" sizes="100vw" />
        <img
          :src="`/img/luz/${c.id}-1672.webp`"
          :srcset="`/img/luz/${c.id}-900.webp 900w, /img/luz/${c.id}-1672.webp 1672w`"
          sizes="100vw"
          alt=""
          width="1672"
          height="941"
          :fetchpriority="c.id === 'noite' ? 'high' : 'low'"
        />
      </picture>
    </div>

    <h1 id="intro-h1" class="intro-title">
      <span class="ln"><span style="--i: 0">Todo site que eu faço</span></span><br />
      <span class="ln"><span style="--i: 1">tem um número</span></span><br />
      <span class="ln"><span style="--i: 2">para melhorar</span></span>
    </h1>

    <p class="intro-sub intro-fade">
      Antes de desenhar, a gente combina o que conta como resultado:
      contatos, agendamentos, pedidos. Depois eu te mostro se subiu.
    </p>

    <div class="intro-troca intro-fade" role="group" aria-label="Luz do fundo">
      <button
        v-for="c in cenas"
        :key="c.id"
        type="button"
        :aria-pressed="cena === c.id"
        @click="cena = c.id"
      >{{ c.nome }}</button>
    </div>

    <a :href="ctaHref" target="_blank" rel="noopener" data-track="wa_hero" class="botao intro-cta intro-fade">Ver minha prévia</a>
  </section>
</template>

<style scoped>
.intro {
  position: relative;
  isolation: isolate;
  overflow: clip;
  min-height: 100svh;
  /* as mesmas bordas do cabeçalho: a largura da página, centrada */
  padding: clamp(7rem, 17vh, 10rem) max(var(--lab-edge), (100% - var(--lab-wrap)) / 2) clamp(2rem, 6vh, 4rem);
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  grid-template-rows: auto 1fr auto;
  align-items: end;
  color: var(--lab-fg);
  /* a cor média da parede de cada cena, enquanto a foto carrega */
  background: #0E1620;
  transition: background-color 0.8s var(--ease);
}
.intro.c-manha { background-color: #7E7A74; }
.intro.c-tarde { background-color: #786F66; }

/* ---------- o fundo: as três cenas empilhadas, a ativa aparece ---------- */
.intro-fundo { position: absolute; inset: 0; z-index: -1; }
/* em tela larga a foto encolhe para a direita e a borda esquerda some na
   cor da parede: os anéis saem de baixo do título */
@media (min-width: 761px) {
  .intro-fundo { left: 14%; -webkit-mask-image: linear-gradient(90deg, transparent, #000 22%); mask-image: linear-gradient(90deg, transparent, #000 22%); }
}
.intro-fundo picture { position: absolute; inset: 0; opacity: 0; transition: opacity 0.9s var(--ease); }
.intro-fundo picture.e-on { opacity: 1; }
/* os anéis ficam na direita da foto; o corte puxa para a esquerda da foto
   para eles não subirem no título (a ponta direita pode sangrar) */
.intro-fundo img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: 40% 50%; }

.intro-title {
  grid-column: 1 / -1;
  align-self: start;
  margin: 0;
  font-weight: 400;
  font-size: clamp(2.6rem, 5.6vw, 5.5rem);
  line-height: 1;
  letter-spacing: -0.045em;
}
/* folga embaixo para a perna do p e do g não ser cortada pela máscara */
.ln { display: inline-block; overflow: hidden; padding-bottom: 0.12em; margin-bottom: -0.12em; vertical-align: top; }
.ln > span { display: inline-block; white-space: nowrap; }

.intro-sub {
  grid-column: 1;
  grid-row: 3;
  justify-self: start;
  max-width: 22rem;
  margin: 0;
  font-size: 1rem;
  line-height: 1.5;
  color: rgb(from var(--lab-fg) r g b / 0.82);
}

/* a troca de cena: três palavras, a ativa sublinhada */
.intro-troca { grid-column: 2; grid-row: 3; display: flex; gap: 1.25rem; padding-bottom: 0.9rem; }
.intro-troca button {
  font: inherit;
  font-size: 0.82rem;
  color: rgb(from var(--lab-fg) r g b / 0.55);
  background: none;
  border: 0;
  border-bottom: 1px solid transparent;
  padding: 0.2rem 0;
  cursor: pointer;
  transition: color 0.25s var(--ease), border-color 0.25s var(--ease);
}
.intro-troca button:hover { color: var(--lab-fg); }
.intro-troca button[aria-pressed='true'] { color: var(--lab-fg); border-color: currentColor; }

.lab .intro-cta.botao { grid-column: 3; grid-row: 3; justify-self: end; }

/* ---------- celular ---------- */
@media (max-width: 760px) {
  .intro { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto 1fr auto auto auto; row-gap: 1.25rem; padding-top: 6.5rem; }
  .intro-title { font-size: clamp(2.2rem, 9.6vw, 2.9rem); }
  .ln > span { white-space: normal; }
  /* no celular, a luz fica na faixa entre o título e o texto */
  .intro-fundo { top: 24%; bottom: 26%; -webkit-mask-image: linear-gradient(transparent, #000 18%, #000 82%, transparent); mask-image: linear-gradient(transparent, #000 18%, #000 82%, transparent); }
  .intro-fundo img { object-position: 66% 50%; }
  .intro-sub { grid-row: 3; }
  .lab .intro-cta.botao { grid-column: 1; grid-row: 4; justify-self: stretch; }
  .intro-troca { grid-column: 1; grid-row: 5; justify-self: center; padding: 0; }
}

/* ---------- entrada ---------- */
@media (prefers-reduced-motion: no-preference) {
  .ln > span { animation: introLinha 0.9s cubic-bezier(0.16, 1, 0.3, 1) both; animation-delay: calc(0.08s + var(--i) * 0.08s); }
  .intro-fade { animation: introSobe 0.8s cubic-bezier(0.16, 1, 0.3, 1) both; animation-delay: 0.34s; }
  .intro-fundo picture.e-on img { animation: introLuz 1.6s cubic-bezier(0.16, 1, 0.3, 1) both; }
}
@keyframes introLinha { from { transform: translateY(105%); } }
@keyframes introSobe { from { opacity: 0; transform: translateY(24px); } }
@keyframes introLuz { from { opacity: 0; transform: scale(1.04); } }
</style>
