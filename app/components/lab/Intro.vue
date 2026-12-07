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

// As luzes e a íris giram para sempre; fora da tela, pausam (mesmo visual,
// sem gastar GPU enquanto a pessoa lê o resto da página).
const topo = ref<HTMLElement | null>(null)
const fora = ref(false)
onMounted(() => {
  if (!topo.value) return
  const io = new IntersectionObserver(([e]) => { fora.value = !e?.isIntersecting })
  io.observe(topo.value)
  onBeforeUnmount(() => io.disconnect())
})
</script>

<template>
  <section id="topo" ref="topo" class="intro noite" :class="{ 'e-fora': fora }" aria-labelledby="intro-h1">
    <!-- Topo v7 (07/12/2026, decisão dele: copiar a Human e adaptar): o
         símbolo em vidro numa luz azul forte, gerado no ChatGPT a partir do
         render do símbolo. A luz já vem na imagem; as bordas somem no fundo. -->
    <!-- três luzes que andam devagar, como na Human: azul, gelo e marinho -->
    <div class="intro-amb" aria-hidden="true"><i class="am-azul" /><i class="am-gelo" /><i class="am-marinho" /></div>
    <div class="intro-3d" aria-hidden="true">
      <picture>
        <source type="image/avif" srcset="/img/marca/vidro-deitado-900.avif 900w, /img/marca/vidro-deitado-1600.avif 1600w" sizes="(max-width: 760px) 160vw, max(92vw, 52rem)" />
        <img src="/img/marca/vidro-deitado-1600.webp" srcset="/img/marca/vidro-deitado-900.webp 900w, /img/marca/vidro-deitado-1600.webp 1600w" sizes="(max-width: 760px) 160vw, max(92vw, 52rem)" alt="" width="1600" height="900" fetchpriority="high" />
      </picture>
      <!-- a íris: um disco de cor girando, visível só no vidro (máscara feita
           do próprio render). Dá o rosa e o verde-água no centro. -->
      <div class="intro-iris"><i class="ir-a" /><i class="ir-b" /></div>
      <!-- o núcleo: rosa e verde-água parados no meio, atrás do vidro -->
      <div class="intro-nucleo" />
    </div>

    <div class="intro-in">
      <p class="intro-rot intro-fade">Goiânia <i aria-hidden="true" /> agenda aberta</p>
      <h1 id="intro-h1" class="intro-title">
        <span class="ln"><span style="--i: 0">Você vê o site pronto</span></span><br /> <span class="ln"><span class="intro-brilho" style="--i: 1">antes de pagar</span></span>
      </h1>
      <p class="intro-sub intro-fade">
        Sites para negócios de Goiânia, com a prévia
        no seu nome e no ar em 5 a 15 dias úteis
      </p>

      <div class="intro-oferta intro-fade">
        <p class="intro-pilula"><i aria-hidden="true" />condição até o 5º cliente</p>
        <div class="intro-preco">
          <s>De R$&nbsp;900</s>
          <p><small>por</small> <strong>R$&nbsp;600</strong></p>
          <span class="intro-av">pagamento só depois de aprovar</span>
          <img class="intro-moeda" src="/img/icones/selo-previa.webp" alt="" width="320" height="320" decoding="async" />
        </div>
        <a :href="ctaHref" target="_blank" rel="noopener" data-track="wa_hero" class="botao intro-cta">Ver minha prévia</a>
        <p class="intro-risco">A prévia não custa nada.<br />Não gostou, não paga.</p>
        <a href="#trabalhos" class="intro-link">Ver trabalhos</a>
        <a href="#previa" class="intro-link">Como funciona</a>
      </div>
    </div>

    <nav class="intro-trab intro-fade" aria-label="Trabalhos">
      <p class="intro-trab-rot">Sites que já fiz</p>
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
  position: relative;
  isolation: isolate;
  overflow: clip;
  color: #fff;
  /* Medido na Human (07/12): base quase preta com quatro luzes paradas
     (gelo no centro, azul embaixo do símbolo, lilás à esquerda, menta à
     direita) e três luzes que andam por cima (.intro-amb). */
  background:
    radial-gradient(34% 24% at 50% 58%, rgb(143 198 232 / 0.36), transparent 72%),
    radial-gradient(70% 46% at 50% 64%, rgb(63 119 238 / 0.48), transparent 74%),
    radial-gradient(40% 36% at 6% 74%, rgb(195 183 242 / 0.4), transparent 70%),
    radial-gradient(34% 30% at 96% 56%, rgb(180 232 214 / 0.26), transparent 70%),
    #030507;
}

/* ---------- o vidro e a luz ---------- */
/* O centro do símbolo fica logo abaixo do título, como a estrela da Human:
   o título passa por cima da luz. */
.intro-3d {
  position: absolute;
  z-index: -1;
  left: 50%;
  top: clamp(6rem, 15vh, 9rem);
  width: max(92vw, 52rem);
  aspect-ratio: 16 / 9;
  translate: -53% 20px;
  pointer-events: none;
  -webkit-mask-image: radial-gradient(42% 50% at 50% 50%, #000 40%, transparent 100%);
  mask-image: radial-gradient(42% 50% at 50% 50%, #000 40%, transparent 100%);
  /* o preto do render some no marinho (screen) e o azul elétrico dele
     cai para o azul mais calmo da Human */
  mix-blend-mode: screen;
  filter: saturate(0.7) brightness(1.1);
}
.intro-3d img { display: block; width: 100%; height: 100%; object-fit: cover; }
/* ---------- as luzes que andam ---------- */
.intro-amb { position: absolute; inset: 0; z-index: -2; pointer-events: none; }
.intro-amb i { position: absolute; left: -24%; top: -24%; width: 148%; height: 148%; opacity: 0.8; }
.am-azul { background: radial-gradient(32% 26% at 48% 41%, rgb(63 119 238 / 0.7) 0%, rgb(27 63 143 / 0.6) 42%, transparent 78%); }
.am-gelo { background: radial-gradient(34% 19% at 51% 43%, rgb(143 198 232 / 0.18) 0%, rgb(63 119 238 / 0.4) 36%, transparent 78%); }
.am-marinho { background: radial-gradient(34% 24% at 53% 52%, rgb(27 47 122 / 0.9) 0%, rgb(63 119 238 / 0.3) 44%, transparent 79%); }

/* ---------- o núcleo ---------- */
.intro-nucleo {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(11% 15% at 45% 45%, rgb(240 150 215 / 0.55), transparent 72%),
    radial-gradient(12% 15% at 56% 57%, rgb(95 217 180 / 0.5), transparent 72%),
    radial-gradient(20% 24% at 50% 51%, rgb(226 218 247 / 0.35), transparent 75%);
}

/* ---------- a íris no vidro ---------- */
.intro-iris {
  position: absolute;
  inset: 0;
  overflow: hidden;
  mix-blend-mode: color;
  -webkit-mask: url(/img/marca/vidro-deitado-mascara.webp) center / cover luminance;
  mask: url(/img/marca/vidro-deitado-mascara.webp) center / cover luminance;
}
.intro-iris i { position: absolute; left: 50%; top: 50%; width: 70%; aspect-ratio: 1; margin: -35% 0 0 -35%; border-radius: 50%; }
.ir-a { background: conic-gradient(from 210deg, #E48FD0, #9D86F0 18%, #58B4EE 34%, #3FCFA6 48%, #5FD9B4 60%, #3F77EE 78%, #E48FD0); }
.ir-b { background: conic-gradient(from 30deg, #F0C4E4, #C3B7F2 22%, #8FC6E8 44%, #B4E8D6 62%, #C3B7F2 82%, #F0C4E4); opacity: 0.3; }

/* embaixo, o azul desce até o preto, como o chão da Human */
.intro::after {
  content: "";
  position: absolute;
  inset: auto 0 0;
  height: 100%;
  z-index: -1;
  /* o preto volta nas bordas, mais em cima e embaixo, menos à direita */
  background:
    linear-gradient(rgb(3 5 7 / 0.7), rgb(3 5 7 / 0) 22%, rgb(3 5 7 / 0) 72%, rgb(3 5 7 / 0.9)),
    radial-gradient(120% 70% at 52% 50%, rgb(3 5 7 / 0) 55%, rgb(3 5 7 / 0.55) 100%);
  pointer-events: none;
}

.intro-in {
  position: relative;
  max-width: var(--lab-wrap);
  margin-inline: auto;
  padding: clamp(5.5rem, 11vh, 6.75rem) var(--lab-edge) 0;
  min-height: min(100svh, 62rem);
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  grid-template-rows: auto auto auto 1fr;
  justify-items: center;
}
.intro-rot {
  grid-column: 1 / -1;
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  text-transform: uppercase;
}
.intro-rot i { position: relative; width: 6px; height: 6px; border-radius: 50%; background: #B4E8D6; box-shadow: 0 0 8px #B4E8D6; }
/* o pulso: um anel verde que abre e some, como o da Human */
.intro-rot i::after { content: ""; position: absolute; inset: 0; border-radius: 50%; background: #B4E8D6; opacity: 0; }
.intro-title {
  grid-column: 1 / -1;
  margin-top: 1.4rem;
  font-weight: 400;
  font-size: clamp(2.6rem, 5.4vw, 5.4rem);
  line-height: 1.02;
  letter-spacing: -0.045em;
  text-align: center;
}
/* a segunda linha em luz, o degradê frio da Human */
.intro-brilho {
  padding-bottom: 0.2em;
  margin-bottom: -0.2em;
  background: linear-gradient(115deg, #F1F2EF 12%, #D3CDF3 46%, #BCD9EE 78%, #F1F2EF 98%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
/* folga embaixo para a perna do p e do g não ser cortada pela máscara */
.ln { display: inline-block; overflow: hidden; padding-bottom: 0.2em; margin-bottom: -0.2em; vertical-align: top; }
.ln > span { display: inline-block; white-space: nowrap; }

/* o texto pequeno embaixo do título, na esquerda, alinhado à direita */
.intro-sub {
  grid-column: 1;
  justify-self: end;
  margin: clamp(4rem, 13.5vh, 8.5rem) clamp(3rem, 12.5vw, 13rem) 0 0;
  max-width: 20.5rem;
  text-align: right;
  font-size: 0.9rem;
  line-height: 1.55;
  color: rgb(241 242 239 / 0.75);
}

/* ---------- a oferta, embaixo à direita ---------- */
.intro-oferta {
  grid-column: 2;
  grid-row: 4;
  align-self: end;
  justify-self: center;
  display: grid;
  justify-items: start;
  gap: 0.5rem;
  width: min(100%, 17rem);
  margin: 2rem 0 clamp(1.25rem, 3vh, 2rem) 9rem;
}
.intro-pilula {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.32rem 0.95rem;
  border-radius: 999px;
  background: rgb(255 255 255 / 0.14);
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.26);
  font-size: 0.625rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.intro-pilula i { width: 6px; height: 6px; border-radius: 50%; background: #B4E8D6; box-shadow: 0 0 8px #B4E8D6; }
.intro-preco { position: relative; display: grid; gap: 0.1rem; margin-top: 0.4rem; }
.intro-preco s { font-size: 1rem; color: rgb(241 242 239 / 0.75); text-decoration-thickness: 1px; }
.intro-preco p { display: flex; align-items: baseline; gap: 0.6rem; }
.intro-preco small { font-size: 1.05rem; color: rgb(241 242 239 / 0.8); }
.intro-preco strong { font-size: clamp(2.25rem, 3vw, 2.8rem); font-weight: 400; letter-spacing: -0.03em; line-height: 1; }
.intro-av { font-size: 0.85rem; color: rgb(241 242 239 / 0.8); }
.intro-moeda {
  position: absolute;
  top: 0.2rem;
  right: -7rem;
  width: 6.25rem;
  height: auto;
  rotate: 8deg;
  pointer-events: none;
  filter: drop-shadow(0 16px 24px rgb(0 0 0 / 0.5));
}
.lab .intro-cta.botao {
  margin-top: 0.55rem;
  min-height: 3rem;
  padding: 0 1.75rem;
  border-radius: 999px;
  font-size: 0.625rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  /* o CTA do topo: mais claro em cima e com uma luz azul embaixo */
  background: linear-gradient(180deg, #CDE3EE, #A9C8D8);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.55), 0 14px 36px -10px rgb(63 119 238 / 0.75), 0 0 0 1px rgb(188 217 238 / 0.35);
}
.lab .intro-cta.botao:hover { box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.6), 0 18px 40px -10px rgb(63 119 238 / 0.9), 0 0 0 1px rgb(188 217 238 / 0.5); }
.intro-risco { margin-top: 0.1rem; font-size: 0.6875rem; line-height: 1.4; color: rgb(241 242 239 / 0.75); }
.intro-link + .intro-link { margin-top: -0.25rem; }
.intro-link {
  font-size: 0.6rem;
  font-weight: 500;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: #BCD9EE;
  border-bottom: 1px solid rgb(188 217 238 / 0.5);
  padding-bottom: 0.1rem;
}
.intro-link:hover { border-color: #BCD9EE; }

/* ---------- faixa dos trabalhos (o lugar do "marcas que confiam") ---------- */
.intro-trab {
  position: relative;
  max-width: var(--lab-wrap);
  margin: 0 auto;
  padding: 0 var(--lab-edge) clamp(3rem, 8vh, 5rem);
}
.intro-trab-rot { margin-bottom: 1rem; font-size: 0.8rem; color: rgb(241 242 239 / 0.7); text-align: center; }
.intro-trab ul { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.75rem; margin: 0; padding: 0; list-style: none; }
.intro-trab a {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding: 0.5rem;
  border-radius: 14px;
  border: 1px solid rgb(255 255 255 / 0.08);
  background: rgb(255 255 255 / 0.04);
  transition: border-color 0.2s ease-out, background-color 0.2s ease-out;
}
.intro-trab a:hover { border-color: rgb(188 217 238 / 0.4); background: rgb(188 217 238 / 0.08); }
.intro-trab img { flex: none; width: 6.5rem; aspect-ratio: 16 / 10; height: auto; border-radius: 8px; object-fit: cover; object-position: top; }
.intro-trab span { display: grid; gap: 0.15rem; min-width: 0; }
.intro-trab strong { font-weight: 500; font-size: 0.95rem; }
.intro-trab small { font-size: 0.75rem; color: rgb(241 242 239 / 0.6); }

/* ---------- celular ---------- */
@media (max-width: 760px) {
  .intro-in { grid-template-columns: minmax(0, 1fr); padding-top: 6rem; min-height: 0; }
  .intro-title { font-size: clamp(2.3rem, 10.5vw, 2.9rem); text-wrap: balance; }
  .ln > span { white-space: normal; }
  .intro-3d { width: 160vw; top: 16.75rem; translate: -50% 0; }
  .intro-sub { grid-column: 1; justify-self: center; text-align: center; margin: 1.2rem 0 0; }
  .intro-oferta { grid-column: 1; grid-row: auto; justify-self: start; margin: 13rem 0 3rem; }
  .intro-oferta { width: 100%; }
  .intro-preco { justify-self: stretch; }
  .intro-moeda { right: 0; top: 0.4rem; width: 4.75rem; }
  .intro-trab ul { grid-template-columns: 1fr; }
  .intro-trab img { width: 5rem; }
}

/* ---------- entrada ---------- */
@media (prefers-reduced-motion: no-preference) {
  .ln > span { animation: introLinha 0.9s cubic-bezier(0.16, 1, 0.3, 1) both; animation-delay: calc(0.08s + var(--i) * 0.08s); }
  .intro-fade { animation: introSobe 0.8s cubic-bezier(0.16, 1, 0.3, 1) both; animation-delay: 0.34s; }
  .intro-3d img { animation: introLuz 1.6s cubic-bezier(0.16, 1, 0.3, 1) both; }
  .intro-rot i::after { animation: pulso 2.4s cubic-bezier(0.2, 0.6, 0.4, 1) infinite; }
  .intro-moeda { animation: moeda 6s ease-in-out infinite alternate; }
  .intro-amb i { animation: deriva 8s cubic-bezier(0.45, 0, 0.55, 1) infinite alternate; }
  .am-azul { --de: translate3d(-23%, 15%, 0) scale(0.96); --para: translate3d(24%, -18%, 0) scale(1.12); animation-delay: -2s; }
  .am-gelo { --de: translate3d(23%, -17%, 0) rotate(-18deg) scale(0.94); --para: translate3d(-22%, 21%, 0) rotate(14deg) scale(1.14); animation-duration: 6s; animation-delay: -4s; }
  .am-marinho { --de: translate3d(-19%, -22%, 0) scale(1.12); --para: translate3d(21%, 18%, 0) scale(0.98); animation-duration: 10s; animation-delay: -6s; }
  .ir-a { animation: giro 36s linear infinite; }
  .ir-b { animation: giro 36s linear infinite reverse; }
}
/* fora da tela, tudo que se repete para */
.e-fora :is(.intro-amb i, .intro-iris i, .intro-moeda),
.e-fora .intro-rot i::after { animation-play-state: paused; }
@keyframes deriva { from { transform: var(--de); opacity: 0.72; } to { transform: var(--para); opacity: 1; } }
@keyframes giro { to { transform: rotate(1turn); } }
@keyframes pulso { 0% { opacity: 0.55; transform: scale(1); } 70%, 100% { opacity: 0; transform: scale(3.2); } }
@keyframes moeda { from { transform: translateY(0); } to { transform: translateY(-6px) rotate(-3deg); } }
@keyframes introLinha { from { transform: translateY(105%); } }
@keyframes introSobe { from { opacity: 0; transform: translateY(24px); } }
@keyframes introLuz { from { opacity: 0; transform: scale(1.04); } }
</style>
