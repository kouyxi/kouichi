<script setup lang="ts">
import { waLink } from '~/data/contato'

// Topo v6 (07/12/2026, home B pelo manual v2, ref. Human Academy): o título
// no centro, o símbolo 3D no meio da tela, o texto à esquerda dele e a
// oferta (R$ 600, botão, quem faz) à direita. Embaixo do botão, a faixa com
// os três trabalhos. O navegador da prévia saiu daqui: virou a seção
// "A prévia", que também absorveu o "Como funciona".
const nome = useState('lab-nome', () => '')
const ctaHref = computed(() =>
  nome.value.trim()
    ? waLink(`Oi, Kouichi! Quero a prévia do site de ${nome.value.trim()}.`)
    : waLink('Oi, Kouichi! Quero a prévia do meu site. Meu negócio é ')
)

const trabalhos = [
  { nome: 'Tenda Oriental', selo: 'no ar', img: '/img/proj-tenda.webp' },
  { nome: 'toalha', selo: 'demo · pet shop', img: '/img/trab-toalha.webp' },
  { nome: 'matiz', selo: 'demo · dentista', img: '/img/trab-matiz.webp' }
]
</script>

<template>
  <section id="topo" class="intro noite" aria-labelledby="intro-h1">
    <!-- o símbolo bate asa (manual: "a borboleta mora no movimento"): a
         mesma imagem duas vezes, cortada na fenda, cada metade girando no
         corte. Mesmo arquivo, um download só. -->
    <div class="intro-3d" aria-hidden="true">
      <picture class="asa asa-e">
        <source type="image/avif" srcset="/img/marca/topo-3d-900.avif 900w, /img/marca/topo-3d-1600.avif 1600w" sizes="(max-width: 700px) 180vw, 110vw" />
        <img src="/img/marca/topo-3d-1600.webp" srcset="/img/marca/topo-3d-900.webp 900w, /img/marca/topo-3d-1600.webp 1600w" sizes="(max-width: 700px) 180vw, 110vw" alt="" width="1600" height="900" fetchpriority="high" />
      </picture>
      <picture class="asa asa-d">
        <source type="image/avif" srcset="/img/marca/topo-3d-900.avif 900w, /img/marca/topo-3d-1600.avif 1600w" sizes="(max-width: 700px) 180vw, 110vw" />
        <img src="/img/marca/topo-3d-1600.webp" srcset="/img/marca/topo-3d-900.webp 900w, /img/marca/topo-3d-1600.webp 1600w" sizes="(max-width: 700px) 180vw, 110vw" alt="" width="1600" height="900" fetchpriority="high" />
      </picture>
    </div>
    <!-- a luz atrás do símbolo (ref. Human): gelo, lilás e um fio de rosé,
         se movendo devagar. Só gradiente e transform: nada de blur nem JS. -->
    <div class="intro-luz" aria-hidden="true"><i class="lz-gelo" /><i class="lz-lilas" /><i class="lz-rose" /></div>

    <div class="intro-in">
      <p class="intro-rot intro-fade"><span class="pulso" aria-hidden="true" />agenda aberta · goiânia</p>
      <h1 id="intro-h1" class="intro-title">
        <span class="ln"><span style="--i: 0">Você vê</span></span><br class="br-e" /> <span class="ln"><span style="--i: 1">o site pronto</span></span><br /> <span class="ln"><span class="intro-brilho" style="--i: 2">antes de pagar.</span></span>
      </h1>

      <div class="intro-base">
        <div class="intro-esq intro-fade">
          <p class="intro-sub">
            Sites para negócios de Goiânia. Você vê a prévia com o seu nome, aprova,
            e em 5 a 15 dias úteis ele está no ar.
          </p>
          <!-- quem chega com o site invadido não se acha num título de site novo -->
          <a href="#site-invadido" class="intro-inv" data-track="hero_invadido">Site mostrando aposta no Google? Eu limpo.</a>
        </div>

        <!-- R$ 600 é o número que vende: citrino, Mona larga (manual v2) -->
        <div class="intro-oferta intro-fade">
          <!-- o selo em pérola, par do "70% OFF" da Human: a prévia grátis
               encostada no preço (ChatGPT, 07/12/2026). O texto está no
               botão e na linha de baixo; aqui é só imagem. -->
          <img class="intro-moeda" src="/img/icones/selo-previa.webp" alt="" width="320" height="320" decoding="async" />
          <p class="intro-selo"><strong>R$&nbsp;600</strong><span>até o 5º cliente</span></p>
          <a :href="ctaHref" target="_blank" rel="noopener" data-track="wa_hero" class="botao intro-cta">Ver minha prévia</a>
          <p class="intro-risco">A prévia não custa nada. Não gostou, não paga.</p>
          <!-- quem faz, perto do botão: o rosto é a prova de que não é golpe -->
          <div class="intro-quem">
            <img src="/img/kouichi-rosto.webp" alt="" width="40" height="40" />
            <p>Quem faz: <strong>Victor Kouichi</strong></p>
          </div>
        </div>
      </div>
    </div>

    <!-- trabalho real logo abaixo do botão (manual v2): o lugar da faixa de
         logos da Human. Cada miniatura leva à galeria. -->
    <nav class="intro-trab intro-fade" aria-label="Trabalhos">
      <p class="intro-trab-rot">trabalhos para abrir e testar</p>
      <ul>
        <li v-for="t in trabalhos" :key="t.nome">
          <a href="#trabalhos" data-track="hero_trabalhos">
            <img :src="t.img" alt="" width="1200" height="750" decoding="async" />
            <span><strong>{{ t.nome }}</strong><small>{{ t.selo }}</small></span>
          </a>
        </li>
      </ul>
    </nav>
  </section>
</template>

<style scoped>
.intro {
  /* altura do centro do símbolo: o topo do quadro + metade da altura dele */
  /* o header é fixo por cima do topo: tudo sobe junto, sem a faixa dele */
  --sim-top: calc(clamp(15rem, 33vh, 19.5rem) - 1rem);
  --sim-y: calc(var(--sim-top) + max(70vw, 52rem) * 0.28125);
  position: relative;
  isolation: isolate;
  overflow: clip;
  /* o chão aço-noite embaixo do símbolo, como o campo azul da Human */
  background:
    radial-gradient(70% 45% at 50% var(--sim-y), #1C2546, transparent 75%),
    var(--lab-bg);
  color: var(--lab-fg);
}

/* ---------- a luz ---------- */
.intro-luz { position: absolute; inset: 0; z-index: -2; pointer-events: none; }
.intro-luz i {
  position: absolute;
  left: 50%;
  top: var(--sim-y);
  border-radius: 50%;
  translate: -50% -50%;
}
.lz-gelo {
  width: min(58rem, 120vw);
  aspect-ratio: 16 / 11;
  background: radial-gradient(closest-side, rgb(160 198 226 / 0.62), rgb(169 200 216 / 0.16) 42%, transparent 78%);
}
.lz-lilas {
  width: min(40rem, 90vw);
  aspect-ratio: 1;
  margin-left: -24%;
  margin-top: 11%;
  background: radial-gradient(closest-side, rgb(176 152 232 / 0.32), transparent);
}
.lz-rose {
  width: min(30rem, 70vw);
  aspect-ratio: 1;
  margin-left: 20%;
  margin-top: -8%;
  background: radial-gradient(closest-side, rgb(244 191 220 / 0.2), transparent);
}

/* a segunda metade do título em luz: pérola → gelo → lilás */
.intro-brilho {
  /* o degradê só pinta dentro da caixa: o padding leva ele até a perna do g */
  padding-bottom: 0.2em;
  margin-bottom: -0.2em;
  background: linear-gradient(95deg, #F3F0EE 10%, #C6DBE6 50%, #C9B9EE 90%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* ---------- o 3D, no centro ---------- */
/* O símbolo fica a 70% da largura do render: o quadro é deslocado para ele
   cair no meio da tela, logo abaixo do título. As bordas somem no noite. */
.intro-3d {
  position: absolute;
  z-index: -1;
  left: 50%;
  top: var(--sim-top);
  width: max(70vw, 52rem);
  aspect-ratio: 16 / 9;
  transform: translateX(-70.3%);
  pointer-events: none;
  /* o render tem fundo escuro opaco: em lighten o escuro some na luz de
     trás e o vidro, mais claro que ela, fica inteiro */
  mix-blend-mode: lighten;
  /* elipse em volta do símbolo: o quadro do render nunca aparece */
  -webkit-mask-image: radial-gradient(30% 50% at 70.3% 50%, #000 15%, rgb(0 0 0 / 0.45) 55%, transparent 100%);
  mask-image: radial-gradient(30% 50% at 70.3% 50%, #000 15%, rgb(0 0 0 / 0.45) 55%, transparent 100%);
}
.intro-3d img { width: 100%; height: 100%; object-fit: cover; }
/* a fenda do símbolo fica a 69% da largura do render */
.intro-3d { perspective: 1600px; }
.asa { position: absolute; inset: 0; transform-origin: 69% 50%; }
.asa-e { clip-path: inset(0 31% 0 0); }
.asa-d { clip-path: inset(0 0 0 69%); }

.intro-in {
  max-width: var(--lab-wrap);
  margin-inline: auto;
  padding: clamp(6.5rem, 13vh, 8rem) var(--lab-edge) 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}
.intro-rot {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  color: var(--lab-dim);
}
.intro-title {
  margin-top: 1.25rem;
  font-weight: 400;
  font-size: clamp(2.7rem, 6.4vw, 6rem);
  line-height: 1.04;
  letter-spacing: -0.04em;
}
/* folga embaixo para a perna do g, do p e do ç não ser cortada pela máscara */
.ln { display: inline-block; overflow: hidden; padding-bottom: 0.2em; margin-bottom: -0.2em; vertical-align: top; }
.ln > span { display: inline-block; white-space: nowrap; }
.br-e { display: none; }

/* texto à esquerda do símbolo, oferta à direita, como na Human */
.intro-base {
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: 2rem;
  margin-top: clamp(4rem, 11vh, 7rem);
  text-align: left;
}
.intro-esq { display: grid; gap: 1rem; justify-items: start; max-width: 25rem; }
.intro-sub { font-size: 1.0625rem; line-height: 1.55; color: var(--lab-dim); }
.intro-inv {
  padding-block: 0.4rem;
  font-size: 0.9rem;
  color: var(--lab-dim);
  text-decoration: underline;
  text-decoration-color: var(--lab-line-2);
  text-underline-offset: 4px;
  transition: color 0.2s ease-out;
}
.intro-inv:hover { color: var(--lab-fg); }

.intro-oferta { position: relative; justify-self: end; display: grid; gap: 0.9rem; justify-items: start; width: min(100%, 19rem); }
.intro-selo { display: flex; align-items: baseline; gap: 0.75rem; font-size: 0.95rem; color: var(--lab-dim); }
.intro-selo strong {
  font-size: clamp(2.2rem, 3.2vw, 2.75rem);
  font-weight: 520;
  font-stretch: 118%;
  letter-spacing: -0.02em;
  line-height: 1;
  color: #F6ED99;
}
.intro-cta { width: 100%; }
/* PNG com fundo transparente (a animação de entrada isola a oferta, e o
   lighten não alcançava a luz de trás); flutua devagar, só transform */
.intro-moeda {
  position: absolute;
  top: -4.6rem;
  right: -2.4rem;
  width: 5.75rem;
  height: auto;
  rotate: 8deg;
  pointer-events: none;
  filter: drop-shadow(0 12px 18px rgb(0 0 0 / 0.45));
}
.intro-risco { font-size: 0.875rem; color: var(--lab-dim); }
.intro-quem { display: flex; align-items: center; gap: 0.65rem; padding-top: 0.9rem; border-top: 1px solid var(--lab-line-2); width: 100%; }
.intro-quem img { width: 2.5rem; height: 2.5rem; border-radius: 50%; object-fit: cover; }
.intro-quem p { font-size: 0.92rem; color: var(--lab-dim); }
.intro-quem strong { color: var(--lab-fg); font-weight: 500; }

/* ---------- faixa dos trabalhos ---------- */
.intro-trab {
  max-width: var(--lab-wrap);
  margin: clamp(6rem, 15vh, 9rem) auto 0;
  padding: 0 var(--lab-edge) clamp(3rem, 8vh, 5rem);
}
.intro-trab-rot { margin-bottom: 1rem; font-family: var(--font-mono); font-size: 0.8125rem; color: var(--lab-dim); text-align: center; }
.intro-trab ul { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.75rem; margin: 0; padding: 0; list-style: none; }
.intro-trab a {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding: 0.5rem;
  border-radius: 12px;
  border: 1px solid var(--lab-line-2);
  background: rgb(21 24 38 / 0.6);
  transition: border-color 0.2s ease-out, background-color 0.2s ease-out;
}
.intro-trab a:hover { border-color: rgb(169 200 216 / 0.45); background: rgb(28 37 70 / 0.6); }
.intro-trab img { flex: none; width: 6.5rem; aspect-ratio: 16 / 10; height: auto; border-radius: 6px; object-fit: cover; object-position: top; }
.intro-trab span { display: grid; gap: 0.15rem; min-width: 0; }
.intro-trab strong { font-weight: 500; font-size: 0.95rem; }
.intro-trab small { font-family: var(--font-mono); font-size: 0.75rem; color: var(--lab-dim); }

/* ---------- celular ---------- */
@media (max-width: 760px) {
  .br-e { display: inline; }
  .intro-in { padding-top: 5.75rem; }
  .intro { --sim-top: 14.25rem; --sim-y: calc(var(--sim-top) + 125vw * 0.28125); }
  .intro-3d { width: 125vw; }
  /* no celular a oferta sobe: o botão precisa caber na primeira tela */
  .intro-base { grid-template-columns: 1fr; margin-top: 12.5rem; gap: 2.5rem; }
  .intro-oferta { order: -1; justify-self: stretch; width: 100%; }
  .intro-moeda { top: -3.6rem; right: 0; width: 4.75rem; }
  .intro-trab ul { grid-template-columns: 1fr; }
  .intro-trab img { width: 5rem; }
}

/* ---------- entrada ---------- */
@media (prefers-reduced-motion: no-preference) {
  .ln > span { animation: introLinha 0.9s cubic-bezier(0.16, 1, 0.3, 1) both; animation-delay: calc(0.08s + var(--i) * 0.08s); }
  .intro-fade { animation: introSobe 0.8s cubic-bezier(0.16, 1, 0.3, 1) both; animation-delay: 0.34s; }
  .intro-3d img { animation: introLuz 1.6s cubic-bezier(0.16, 1, 0.3, 1) both; }
  /* a luz respira: só transform, ciclos longos e desencontrados */
  .lz-gelo { animation: luzA 9s ease-in-out infinite alternate; }
  .lz-lilas { animation: luzB 11s ease-in-out infinite alternate; }
  .lz-rose { animation: luzC 7s ease-in-out infinite alternate; }
  .intro-moeda { animation: moeda 6s ease-in-out infinite alternate; }
  .asa-e { animation: asaE 5s ease-in-out infinite alternate; }
  .asa-d { animation: asaD 5s ease-in-out infinite alternate; }
}
@keyframes asaE { from { transform: rotateY(-4deg); } to { transform: rotateY(22deg); } }
@keyframes asaD { from { transform: rotateY(4deg); } to { transform: rotateY(-22deg); } }
@keyframes moeda { from { transform: translateY(0); } to { transform: translateY(-6px) rotate(-3deg); } }
/* amplitude que se vê (a de 3% ninguém notava), ainda lenta */
@keyframes luzA { from { transform: translate(-8%, 4%) scale(0.88); opacity: 0.8; } to { transform: translate(9%, -6%) scale(1.12); opacity: 1; } }
@keyframes luzB { from { transform: translate(-22%, 10%) scale(0.9); } to { transform: translate(18%, -12%) scale(1.2); } }
@keyframes luzC { from { transform: translate(20%, 8%) scale(0.85); opacity: 0.6; } to { transform: translate(-25%, -10%) scale(1.25); opacity: 1; } }
@keyframes introLinha { from { transform: translateY(105%); } }
@keyframes introSobe { from { opacity: 0; transform: translateY(24px); } }
@keyframes introLuz { from { opacity: 0; transform: scale(1.04); } }
</style>
