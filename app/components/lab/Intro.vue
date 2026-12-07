<script setup lang="ts">
import { waLink } from '~/data/contato'

// Topo v2 (27/11/2026, direção A): a prévia é o palco. Um navegador grande em
// que as abas são os ramos e a pessoa digita o nome do negócio na própria
// barra de endereço.
// v5 (07/12, manual v2): topo noite com o 3D; a mikan e o sol saíram. O
// preço de começo (R$ 600 até o 5º cliente) fica embaixo do botão.
// v4 (27/11): cartões da história nas laterais (pede no WhatsApp, vê no
// celular, entra no ar), todos com o nome que a pessoa digitar. Só a partir
// de 1200 px; abaixo disso não há lateral para preencher.
const whatsapp = waLink('Oi, Kouichi! Quero a prévia do meu site. Meu negócio é ')



type Ramo = {
  id: string
  label: string
  exemplo: string
  foto: string
  recorte?: boolean
  titulo: string
  sub: string
  cta: string
  fundo: string
  tinta: string
  destaque: string
}

// Três ramos de quem compra. As cores são do mini-site do cliente, não da
// Kouichi: mostram que cada negócio sai com a cara dele.
const ramos: Ramo[] = [
  {
    // 28/11/2026: a toalha, a demo de pet shop refeita (toalha-demo.pages.dev),
    // com o caramelo de capuz e as cores da marca dela
    id: 'pet', label: 'Pet shop', exemplo: 'toalha', foto: '/img/previa/toalha-cliente.webp', recorte: true,
    titulo: 'Chega sujo. Volta de toalha.',
    sub: 'Banho e tosa com busca em casa. Você marca pelo WhatsApp.',
    cta: 'Agendar banho', fundo: '#F7E3C9', tinta: '#2A1D17', destaque: '#E4572E'
  },
  {
    // 29/11/2026: a Matiz, a demo de clínica de implante (matiz-demo.pages.dev),
    // com a cena do museu e as cores da marca dela
    id: 'dentista', label: 'Dentista', exemplo: 'matiz', foto: '/img/previa/matiz-museu.webp',
    titulo: 'Implante com calma e com plano.',
    sub: 'Na primeira consulta você faz a tomografia e sai com o plano por escrito.',
    cta: 'Agendar avaliação', fundo: '#E3D9D3', tinta: '#1E2733', destaque: '#D93A4A'
  },
  {
    id: 'clinica', label: 'Clínica', exemplo: 'Espaço Viver Bem', foto: '/img/previa/clinica.webp',
    titulo: 'Atendimento sem pressa, com hora marcada.',
    sub: 'Conheça a equipe, os tratamentos e marque pelo WhatsApp.',
    cta: 'Falar com a recepção', fundo: '#F4ECEE', tinta: '#2A1218', destaque: '#84354D'
  }
]

// useState: o fecho da página lê o mesmo nome e ramo para montar a mensagem
const nome = useState('lab-nome', () => '')
const ramoId = useState('lab-ramo', () => 'pet')
const escolheu = ref(false)

const ramo = computed(() => ramos.find((r) => r.id === ramoId.value) ?? ramos[0]!)
const nomeMostrado = computed(() => nome.value.trim() || ramo.value.exemplo)
const slug = computed(() =>
  nomeMostrado.value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '') || 'seunegocio'
)
const waPrevia = computed(() =>
  waLink(`Oi, Kouichi! Quero ver a prévia do site de ${nomeMostrado.value} (${ramo.value.label.toLowerCase()}).`)
)

function escolher(id: string) {
  ramoId.value = id
  escolheu.value = true
}

// Um botão só no topo. Depois que a pessoa mexeu na prévia, ele leva a
// mensagem com o nome e o ramo dela; antes disso, a mensagem genérica.
const mexeu = computed(() => escolheu.value || !!nome.value.trim())
const ctaHref = computed(() => (mexeu.value ? waPrevia.value : whatsapp))

// MOCKUP (27/11/2026): prova social de mentira só para desenhar o lugar dela.
// Trocar por avaliação real (Google, com link) antes de publicar. Lista de
// todos os mockups na nota do vault "Design do site — Pesquisa".
// 28/11/2026: saiu a prova inventada ("5,0 de 12 negócios" e a avaliação da
// "Ana Paula"). Sem cliente ainda, a prova é a pessoa (foto e nome no topo) e
// a garantia (o Pix só depois de aprovar, no cartão do exemplo). Quando
// houver 3 avaliações reais no Perfil de Empresa, a nota volta, com os números
// de verdade.
// O Pix é a metade do preço de começo (R$ 600). Depois do 5º cliente: R$ 450.
const pixMetade = 'R$ 300,00'

// v6: o palco reage à rolagem. --p vai de 0 (topo da página) a 1 (rolou
// ~480 px): o navegador endireita, os cartões assentam.
// --p não pula para o valor da rolagem: persegue o alvo a cada quadro (14% da
// distância), o que dá o amortecido sem biblioteca. Quem pediu menos
// movimento recebe direto o estado final.
const palco = ref<HTMLElement | null>(null)
// Link de prospecção (28/11/2026): ?nome=Sorriso%20Leve já traz o nome do lead
// digitado no exemplo e no botão do WhatsApp. Só no navegador: o HTML estático
// não conhece a query. Lê do endereço do navegador e só depois que o Nuxt
// termina de hidratar: gravado no onMounted, o estado voltava para '' (o da
// página pré-gerada) logo em seguida.
onNuxtReady(() => {
  const q = new URLSearchParams(location.search).get('nome')
  if (q && q.trim()) nome.value = q.trim().slice(0, 40)
})
onMounted(() => {
  const el = palco.value
  if (!el) return
  // v7: onde o navegador sabe prender animação à rolagem (Chrome, Edge,
  // Safari 26), quem move os cartões é o CSS, fora da thread principal: sem
  // JS a cada quadro e sem o atraso do amortecido, que dava a sensação de
  // lag. Este laço fica só para quem não tem (Firefox), mais rápido.
  const cssRola = CSS.supports('animation-timeline: scroll()')
  if (cssRola || matchMedia('(prefers-reduced-motion: reduce)').matches) { el.style.setProperty('--p', '1'); return }
  let raf = 0
  let atual = Math.min(Math.max(scrollY / 480, 0), 1)
  const quadro = () => {
    const alvo = Math.min(Math.max(scrollY / 480, 0), 1)
    atual += (alvo - atual) * 0.3
    if (Math.abs(alvo - atual) < 0.001) atual = alvo
    el.style.setProperty('--p', atual.toFixed(4))
    raf = atual === alvo ? 0 : requestAnimationFrame(quadro)
  }
  const pedir = () => { if (!raf) raf = requestAnimationFrame(quadro) }
  el.style.setProperty('--p', atual.toFixed(4))
  addEventListener('scroll', pedir, { passive: true })
  onBeforeUnmount(() => { removeEventListener('scroll', pedir); cancelAnimationFrame(raf) })
})
</script>

<template>
  <section id="topo" class="intro noite" aria-labelledby="intro-h1">
    <!-- Manual v2 (07/12/2026): o topo é noite com o 3D, que é a vitrine.
         A cor vem da luz da cena; a página continua neutra. -->
    <picture class="intro-3d" aria-hidden="true">
      <source type="image/avif" srcset="/img/marca/topo-3d-900.avif 900w, /img/marca/topo-3d-1600.avif 1600w" sizes="(max-width: 700px) 100vw, 70vw" />
      <img src="/img/marca/topo-3d-1600.webp" srcset="/img/marca/topo-3d-900.webp 900w, /img/marca/topo-3d-1600.webp 1600w" sizes="(max-width: 700px) 100vw, 70vw" alt="" width="1600" height="900" fetchpriority="high" />
    </picture>

    <div class="intro-in">
      <div class="intro-txt">
        <p class="intro-rot intro-fade"><span class="pulso" aria-hidden="true" />agenda aberta · goiânia</p>
        <h1 id="intro-h1" class="intro-title">
          <!-- cada palavra aparece uma vez só (27/11/2026): o Google lê o
               título inteiro. As quebras mudam com a largura; as palavras, não. -->
          <span class="ln"><span style="--i: 0">Você vê</span></span><br class="br-e" /> <span class="ln"><span style="--i: 1">o site pronto</span></span><br /> <span class="ln"><span style="--i: 2">antes de pagar.</span></span>
        </h1>

        <p class="intro-sub intro-fade">
          Sites para negócios de Goiânia. Você vê a prévia com o seu nome, aprova,
          e em 5 a 15 dias úteis ele está no ar.
        </p>

        <div class="intro-acao intro-fade">
          <a :href="ctaHref" target="_blank" rel="noopener" data-track="wa_hero" class="intro-cta">Ver minha prévia</a>
          <a href="#trabalhos" class="intro-link" data-track="hero_trabalhos">Ver os trabalhos</a>
        </div>
        <!-- Escassez verdadeira, não a frase fixa de "projetos este mês".
             R$ 600 é o número que vende: citrino, Mona larga (manual v2). -->
        <p class="intro-selo intro-fade">
          <strong>R$&nbsp;600</strong>
          <span>até o 5º cliente. A prévia não custa nada.</span>
        </p>
        <!-- Quem faz, perto do botão: o rosto é a prova de que não é golpe -->
        <div class="intro-quem intro-fade">
          <img src="/img/kouichi-rosto.webp" alt="" width="48" height="48" />
          <p>Quem faz: <strong>Victor Kouichi</strong></p>
        </div>
        <!-- quem chega com o site invadido não se acha num título de site novo (27/11/2026) -->
        <a href="#site-invadido" class="intro-inv intro-fade" data-track="hero_invadido">Site mostrando aposta no Google? Eu limpo.</a>
      </div>

      <!-- O palco: um navegador de verdade, com o site da pessoa dentro. -->
      <div ref="palco" class="intro-palco" :class="{ 'tem-nome': !!nome.trim() }">
        <label for="pv-nome" class="pv-balao">escreva o nome do seu negócio na barra</label>

        <div class="pv-nav">
          <div class="pv-abas" role="group" aria-label="Tipo de negócio">
            <span class="pv-luzes" aria-hidden="true"><i /><i /><i /></span>
            <button
              v-for="r in ramos"
              :key="r.id"
              type="button"
              class="pv-aba"
              :aria-pressed="r.id === ramoId"
              :data-track="`previa_ramo_${r.id}`"
              @click="escolher(r.id)"
            >
              <i class="pv-fav" :style="{ background: r.destaque }" aria-hidden="true" />{{ r.label }}
            </button>
          </div>

          <div class="pv-barra">
            <div class="pv-omni">
              <!-- lápis, não cadeado: o cadeado dizia "trancado" num campo de escrever -->
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z" /><path d="m13.5 6.5 4 4" /></svg>
              <input
                data-clarity-mask="true"
                id="pv-nome"
                v-model="nome"
                type="text"
                autocomplete="organization"
                maxlength="40"
                :placeholder="`Ex.: ${ramo.exemplo}`"
              />
              <span class="pv-dominio" aria-hidden="true">{{ slug }}.com.br</span>
            </div>
          </div>

          <!-- O mini-site: o que a pessoa vai receber, com o nome dela. -->
          <div class="pv-tela" aria-live="polite" :style="{ background: ramo.fundo, color: ramo.tinta }">
            <!-- Pet shop = o topo da toalha (toalha-demo.pages.dev) em miniatura,
                 com o nome digitado no lugar de "toalha" (28/11/2026). Antes era
                 o mesmo molde genérico dos outros ramos, e parecia a demo velha. -->
            <div v-if="ramo.id === 'pet'" class="tl-pagina">
              <!-- a barra do site real: deixa claro que o exemplo é inventado -->
              <span class="tl-aviso">Pet shop fictício. Site de demonstração do <u>Kouichi Studio</u>.</span>
              <div class="tl-nav">
                <span class="tl-marca"><img src="/img/previa/toalha-avatar.webp" alt="" width="120" height="87" class="tl-cao" />{{ nomeMostrado }}</span>
                <span class="tl-links" aria-hidden="true"><span>Como é o banho</span><span>Preços</span><span>Clientes</span><span>Onde fica</span></span>
                <span class="tl-btn tl-btn-p">Agendar pelo WhatsApp</span>
              </div>
              <div class="tl-corpo">
                <span class="tl-servico">Banho e tosa para cachorro no Setor Bueno, Goiânia</span>
                <span class="tl-palco">
                  <span class="tl-frase tl-antes">Chega <br />sujo.</span>
                  <span class="tl-disco"><img :src="ramo.foto" alt="" width="260" height="303" decoding="async" /></span>
                  <span class="tl-frase tl-depois">Volta de <br />toalha.</span>
                </span>
                <span class="tl-btn">Agendar pelo WhatsApp</span>
              </div>
              <span class="tl-faixa" aria-hidden="true" />
            </div>
            <!-- Dentista = a entrada da Matiz (matiz-demo.pages.dev) em miniatura,
                 com o nome digitado no lugar de "matiz" (29/11/2026). O site real
                 anda de lado: aqui a cena também corre para a esquerda na rolagem,
                 com a barra, a marca e a planta paradas. -->
            <div v-else-if="ramo.id === 'dentista'" class="mz-pagina">
              <span class="mz-aviso">Clínica fictícia. Site de demonstração do <u>Kouichi Studio</u>.</span>
              <span class="mz-janela">
                <span class="mz-trilho">
                  <span class="mz-atrio">
                    <img :src="ramo.foto" alt="" width="1672" height="941" decoding="async" class="mz-cena" />
                    <span class="mz-vinil">
                      <span class="mz-olho">Implante e estética dental<br />Setor Marista, Goiânia</span>
                      <span class="mz-t">Implante <br />com calma <br />e com <br />plano.</span>
                      <span class="mz-sub">Na primeira consulta você faz a tomografia e sai com o plano por escrito. A decisão você toma depois, em casa.</span>
                    </span>
                  </span>
                </span>
                <span class="mz-marca">{{ nomeMostrado }}</span>
                <span class="mz-doca" aria-hidden="true">
                  <span class="mz-planta"><i class="is-aqui" /><i /><i /><i /><i /><i /><i /></span>
                  <span class="mz-btn">Agendar avaliação</span>
                </span>
              </span>
            </div>
            <template v-else>
            <div class="pv-tela-nav">
              <span class="pv-marca">{{ nomeMostrado }}</span>
              <span class="pv-links" aria-hidden="true"><span>Serviços</span><span>Sobre</span><span>Contato</span></span>
            </div>
            <div class="pv-tela-corpo">
              <div class="pv-tela-txt">
                <span class="pv-titulo">{{ ramo.titulo }}</span>
                <span class="pv-tela-sub">{{ ramo.sub }}</span>
                <span class="pv-botao" :style="{ background: ramo.destaque }">{{ ramo.cta }}</span>
              </div>
              <img
                :key="ramo.id"
                :src="ramo.foto"
                alt=""
                class="pv-foto"
                :class="{ 'is-recorte': ramo.recorte }"
                width="400"
                height="460"
                decoding="async"
              />
            </div>
            </template>
          </div>
        </div>

        <!-- Cartões da história: enfeite que repete o que o texto já diz, por
             isso fora do leitor de tela. O rosto que responde é o do Victor. -->
        <div class="pv-extra" aria-hidden="true">
          <div class="pv-card pv-wa">
            <div class="pv-wa-topo">
              <img src="/img/kouichi-rosto.webp" alt="" width="36" height="36" />
              <span><strong>Victor Kouichi</strong><small>online</small></span>
              <WaIcon :size="18" />
            </div>
            <div class="pv-wa-chat">
              <p class="pv-msg pv-msg-eu">Oi! Quero a prévia do site de {{ nomeMostrado }}.<small>09:12 <b>✓✓</b></small></p>
              <p class="pv-msg pv-msg-ele">Opa! Já começo a sua prévia.<small>09:14</small></p>
            </div>
          </div>

          <!-- o passo do meio da história: aprovou a prévia, paga metade. Fica na
               posição e no movimento do antigo cartão de avaliação (.pv-rev). -->
          <div class="pv-card pv-rev pv-pix">
            <div class="pv-rev-cab">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#3F8A57" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="m7.5 12.3 3 3 6-6.3" /></svg>
              <span>Prévia aprovada</span>
            </div>
            <small class="pv-pix-rot">Pix enviado · metade</small>
            <strong class="pv-pix-valor">{{ pixMetade }}</strong>
            <small class="pv-pix-para">para Victor Kouichi</small>
            <p class="pv-pix-nota">A outra metade só antes de publicar.</p>
          </div>

          <div class="pv-cel">
            <span class="pv-cel-ilha" />
            <div class="pv-cel-tela" :style="{ background: ramo.fundo, color: ramo.tinta }">
              <!-- a notificação cai quando a pessoa rola: o site entrou no ar -->
              <div class="pv-notif">
                <KSimboloPequeno class="pv-notif-ic" />
                <span><strong>Seu site está no ar</strong><small>{{ slug }}.com.br</small></span>
                <small class="pv-notif-hora">agora</small>
              </div>
              <template v-if="ramo.id === 'pet'">
                <span class="tl-aviso tl-aviso-cel">Pet shop fictício · demonstração</span>
                <span class="tl-marca tl-marca-cel"><img src="/img/previa/toalha-avatar.webp" alt="" width="120" height="87" class="tl-cao" />{{ nomeMostrado }}</span>
                <span class="tl-frase tl-cel-frase">Chega sujo.</span>
                <span class="tl-disco tl-disco-cel"><img :src="ramo.foto" alt="" width="260" height="303" decoding="async" /></span>
                <span class="tl-frase tl-cel-frase">Volta de toalha.</span>
                <span class="tl-btn tl-btn-cel">Agendar pelo WhatsApp</span>
                <span class="tl-faixa tl-faixa-cel" aria-hidden="true" />
              </template>
              <template v-else-if="ramo.id === 'dentista'">
                <span class="mz-aviso mz-aviso-cel">Clínica fictícia · demonstração</span>
                <span class="mz-marca-cel">{{ nomeMostrado }}</span>
                <span class="mz-olho mz-olho-cel">Implante e estética dental</span>
                <span class="mz-t mz-t-cel">Implante com calma e com plano.</span>
                <img :src="ramo.foto" alt="" width="1672" height="941" decoding="async" class="mz-cena-cel" />
                <span class="mz-btn mz-btn-cel">Agendar avaliação</span>
              </template>
              <template v-else>
              <span class="pv-cel-marca">{{ nomeMostrado }}</span>
              <span class="pv-cel-titulo">{{ ramo.titulo }}</span>
              <span class="pv-cel-botao" :style="{ background: ramo.destaque }">{{ ramo.cta }}</span>
              <img :key="ramo.id" :src="ramo.foto" alt="" class="pv-cel-foto" :class="{ 'is-recorte': ramo.recorte }" width="400" height="460" decoding="async" />
              </template>
            </div>
          </div>
        </div>

        <p class="pv-depois">
          Gostou? Eu faço a versão de verdade, com as suas fotos.
          <a :href="waPrevia" target="_blank" rel="noopener" data-track="wa_previa">Quero essa prévia →</a>
        </p>
      </div>

    </div>
  </section>
</template>

<style scoped>
.intro {
  position: relative;
  isolation: isolate;
  overflow: clip;
  background: var(--lab-bg);
  color: var(--lab-fg);
  font-family: var(--font-papel);
}
.intro-in {
  position: relative;
  max-width: var(--lab-wrap);
  margin-inline: auto;
  padding: clamp(6rem, 18vh, 10rem) var(--lab-edge) clamp(3rem, 7vh, 4.5rem);
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: clamp(3.5rem, 9vh, 6rem);
}

/* ---------- o 3D ---------- */
/* A cena ocupa a direita da primeira tela e some no noite por baixo e pela
   esquerda, sem borda: o texto fica sobre a parte escura dela. */
.intro-3d {
  position: absolute;
  z-index: -1;
  top: 0;
  right: 0;
  width: min(100%, 118rem);
  height: min(100svh, 62rem);
  pointer-events: none;
  -webkit-mask-image: linear-gradient(to bottom, #000 62%, transparent), linear-gradient(to right, transparent, #000 34%);
  -webkit-mask-composite: source-in;
  mask-image: linear-gradient(to bottom, #000 62%, transparent), linear-gradient(to right, transparent, #000 34%);
  mask-composite: intersect;
}
.intro-3d img { width: 100%; height: 100%; object-fit: cover; object-position: 62% 40%; }

/* ---------- texto ---------- */
.intro-txt {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.5rem;
  max-width: 48rem;
  min-height: min(calc(100svh - clamp(6rem, 18vh, 10rem) - 3rem), 44rem);
  justify-content: center;
}
.intro-rot {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  text-transform: lowercase;
  color: var(--lab-dim);
}
.intro-title {
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(2.6rem, 4.9vw, 4.75rem);
  line-height: 1.04;
  letter-spacing: -0.035em;
}
.ln { display: inline-block; overflow: hidden; padding-bottom: 0.08em; margin-bottom: -0.08em; vertical-align: top; }
.ln > span { display: inline-block; white-space: nowrap; }
.br-e { display: none; }
@media (max-width: 700px) {
  .br-l { display: none; }
  .br-e { display: inline; }
}
.intro-sub { max-width: 44ch; font-size: 1.125rem; line-height: 1.55; color: var(--lab-dim); }

.intro-acao { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem 1.75rem; margin-top: 0.5rem; }
/* botão do manual: retângulo de raio 8, gelo com texto noite, nunca pílula */
.intro-cta {
  display: inline-flex;
  align-items: center;
  min-height: 3rem;
  padding: 0 1.5rem;
  border-radius: 8px;
  background: var(--lab-act);
  color: var(--lab-act-ink);
  font-weight: 500;
  font-size: 1rem;
  transition: background-color 0.2s ease-out, transform 0.15s ease-out;
}
.intro-cta:hover { background: var(--lab-act-hover); }
.intro-cta:active { background: #94B6C8; transform: translateY(1px); }
.intro-link {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: var(--lab-line-2);
  text-underline-offset: 6px;
  text-decoration-thickness: 1px;
  transition: text-decoration-color 0.2s ease-out;
}
.intro-link:hover { text-decoration-color: var(--lab-fg); }
.intro-selo {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.25rem 0.75rem;
  font-size: 0.95rem;
  color: var(--lab-dim);
}
.intro-selo strong {
  font-size: 1.6rem;
  font-weight: 520;
  font-stretch: 118%;
  letter-spacing: -0.02em;
  color: #F6ED99;
}
.intro-quem { display: flex; align-items: center; gap: 0.75rem; }
.intro-quem img { width: 3rem; height: 3rem; border-radius: 50%; object-fit: cover; background: #151826; }
.intro-quem p { font-size: 0.95rem; color: var(--lab-dim); }
.intro-quem strong { color: var(--lab-fg); font-weight: 500; }
.intro-inv {
  padding-block: 0.45rem;
  font-size: 0.92rem;
  color: var(--lab-dim);
  text-decoration: underline;
  text-decoration-color: var(--lab-line-2);
  text-underline-offset: 4px;
  transition: color 0.2s ease-out, text-decoration-color 0.2s ease-out;
}
.intro-inv:hover { color: var(--lab-fg); text-decoration-color: var(--lab-fg); }

/* ---------- palco ---------- */
.intro-palco {
  position: relative;
  align-self: center;
  width: 100%;
  --pw: min(100vw - 2 * var(--lab-edge), 68rem);
  max-width: var(--pw);
}
/* o rótulo do campo: rótulo mono acima do navegador, tocar nele foca a barra */
.pv-balao {
  display: block;
  margin-bottom: 0.9rem;
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  text-transform: lowercase;
  color: var(--lab-dim);
  cursor: text;
  transition: opacity 0.3s ease-out;
}
.tem-nome .pv-balao { opacity: 0.5; }

.pv-nav {
  position: relative;
  z-index: 2;
  background: #E6E6E2;
  border: 1px solid #2E3346;
  border-radius: 12px;
  overflow: hidden;
}
.pv-abas { display: flex; align-items: flex-end; gap: 0.2rem; padding: 0.5rem 0.6rem 0; }
.pv-luzes { display: flex; gap: 0.4rem; align-self: center; margin: 0 0.75rem 0.3rem 0.35rem; }
.pv-luzes i { width: 0.7rem; height: 0.7rem; border-radius: 50%; background: #C9CDD6; }
.pv-aba {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
  min-width: 0;
  padding: 0 1rem;
  border-radius: 10px 10px 0 0;
  background: transparent;
  color: #4A4A45;
  font-size: 0.86rem;
  font-weight: 500;
  white-space: nowrap;
  transition: background-color 0.18s ease-out, color 0.18s ease-out;
}
.pv-aba:hover { background: rgba(250, 250, 248, 0.55); color: #121212; }
.pv-aba[aria-pressed='true'] { background: #FAFAF8; color: #121212; }
.pv-aba:focus-visible { outline: 2px solid #234D63; outline-offset: -2px; }
.pv-fav { width: 0.7rem; height: 0.7rem; flex: none; border-radius: 3px; }

.pv-barra { padding: 0.5rem 0.6rem 0.6rem; background: #FAFAF8; border-bottom: 1px solid rgba(18, 18, 18, 0.08); }
.pv-omni {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  height: 2.9rem;
  padding: 0 0.6rem 0 1rem;
  border: 1px solid transparent;
  border-radius: 999px;
  background: #EEEEEA;
  color: #6B6B66;
  transition: background-color 0.2s ease-out, border-color 0.2s ease-out, box-shadow 0.2s ease-out;
}
.pv-omni:hover { background: #E8E8E4; }
.pv-omni:focus-within { background: #FFFFFF; border-color: #234D63; box-shadow: 0 0 0 3px rgba(169, 200, 216, 0.55); }
.pv-omni input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: 0;
  outline: none; /* o anel fica na barra inteira, em :focus-within */
  background: transparent;
  color: #121212;
  font: inherit;
  font-size: 1rem; /* 16px: abaixo disso o iPhone dá zoom ao tocar */
}
.pv-omni input::placeholder { color: #85857F; }
.pv-dominio {
  flex: none;
  max-width: 42%;
  padding: 0.35rem 0.7rem;
  border-radius: 999px;
  background: rgba(18, 18, 18, 0.06);
  color: #3D3D39;
  font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace; /* fonte do sistema: a Geist Mono baixava 1 arquivo só para este rótulo */
  font-size: 0.74rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pv-tela { transition: background-color 0.3s ease-out, color 0.3s ease-out; }
.pv-tela-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.95rem clamp(1.1rem, 3vw, 2.5rem);
  border-bottom: 1px solid rgba(0, 0, 0, 0.07);
}
.pv-marca { font-size: 0.95rem; font-weight: 600; letter-spacing: -0.01em; overflow-wrap: anywhere; }
.pv-links { display: flex; gap: 1.25rem; font-size: 0.8rem; opacity: 0.7; }
.pv-tela-corpo {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  /* altura fixa: a foto preenche, não estica o site */
  height: clamp(17rem, 27vw, 22rem);
}
.pv-tela-txt {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.9rem;
  padding: clamp(1.25rem, 3vw, 2.5rem);
  min-width: 0;
}
.pv-titulo { font-size: clamp(1.45rem, 3vw, 2.6rem); line-height: 1.04; font-weight: 600; letter-spacing: -0.035em; }
.pv-tela-sub { max-width: 34ch; font-size: clamp(0.84rem, 1.15vw, 0.98rem); line-height: 1.5; opacity: 0.82; }
.pv-botao {
  align-self: flex-start;
  margin-top: 0.3rem;
  padding: 0.7rem 1rem;
  border-radius: 6px;
  color: #FFFFFF;
  font-size: 0.86rem;
  font-weight: 600;
  transition: background-color 0.3s ease-out;
}
.pv-foto { width: 100%; height: 100%; min-height: 0; object-fit: cover; object-position: center 25%; }
.pv-foto.is-recorte { object-fit: contain; object-position: center bottom; padding-top: 1rem; }

.pv-depois { position: relative; z-index: 2; margin-top: 1.1rem; text-align: center; font-size: 0.92rem; color: var(--lab-dim); }
.pv-depois a {
  display: inline-block;
  padding-block: 0.6rem;
  color: var(--lab-fg);
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 4px;
  text-decoration-thickness: 1px;
}

/* ---------- cartões da história (só com lateral) ---------- */
/* --p (0 a 1, da rolagem, amortecida no JS) move tudo. Cada cartão tem a sua
   janela dentro dela (--a, --b, --c), para chegarem um depois do outro.
   Uma perspectiva só, no centro do navegador, para todos: os cartões giram
   para ele, como telas em volta de quem olha. */
.pv-extra { display: none; }
@media (min-width: 1200px) {
  .intro-palco {
    --p: 0;
    --card: clamp(13rem, 16vw, 19rem);
    --cel: clamp(11rem, 13vw, 15rem);
    --sobra: 1.5rem; /* quanto cada cartão invade o navegador */
    /* 28/11/2026: o teto subiu de 68 para 80rem. Em 1920+ sobravam ~200 px
       de papel vazio de cada lado; até ~1680 nada muda, a conta já limitava. */
    --pw: min(80rem, 100vw - 2 * var(--card) - 2 * var(--lab-edge) + 2 * var(--sobra));
    perspective: 1800px;
    perspective-origin: 50% 30%;
  }
  .pv-extra {
    display: block;
    position: absolute;
    inset: 0;
    z-index: 4; /* os cartões ficam na frente do navegador */
    pointer-events: none;
    perspective: 1500px;
    perspective-origin: 50% 40%;
    --a: clamp(0, var(--p) / 0.7, 1);
    --b: clamp(0, (var(--p) - 0.12) / 0.7, 1);
    --c: clamp(0, (var(--p) - 0.24) / 0.7, 1);
  }
  /* o palco passa da largura do resto da página, centrado nela */
  .intro-palco { width: var(--pw); }
  /* o navegador começa deitado e endireita */
  .pv-nav {
    transform-origin: 50% 0;
    will-change: transform;
    /* sem escala (28/11/2026): mudar a escala faz o Chrome redesenhar a maior
       camada do topo quando a animação termina; a inclinação basta */
    transform: rotateX(calc((1 - var(--p)) * 12deg));
  }
}
.pv-card, .pv-cel { position: absolute; z-index: 4; overflow: hidden; backface-visibility: hidden; will-change: transform; }
.pv-card {
  width: var(--card);
  border-radius: 18px;
  background: #FFFFFF;
  color: #121212;
  /* borda de luz em cima e três sombras: perto, médio e longe */
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.9),
    0 0 0 1px rgba(18, 18, 18, 0.07),
    0 2px 4px rgba(18, 18, 18, 0.06),
    0 18px 36px -12px rgba(18, 18, 18, 0.26),
    0 50px 80px -30px rgba(18, 18, 18, 0.32);
}
/* reflexo: uma faixa de luz que atravessa o cartão enquanto ele assenta.
   Anda com transform (só compõe, não repinta a cada quadro da rolagem). */
.pv-card::after, .pv-cel::after {
  content: '';
  position: absolute;
  z-index: 3;
  top: 0;
  bottom: 0;
  left: 0;
  width: 250%;
  background: linear-gradient(115deg, transparent 30%, rgba(255, 255, 255, 0.35) 45%, transparent 60%);
  transform: translateX(calc((var(--k, 1) - 1) * 60%));
  pointer-events: none;
}

/* WhatsApp: à esquerda, no alto */
.pv-wa {
  --k: var(--a);
  left: calc(var(--sobra) - var(--card));
  top: calc(var(--topo-nav) - 6rem);
  overflow: hidden;
  transform:
    translate3d(calc((1 - var(--a)) * 10%), calc((1 - var(--a)) * 1.5rem), calc(30px - (1 - var(--a)) * 140px))
    rotateY(calc(9deg + (1 - var(--a)) * 20deg))
    rotateX(calc(3deg + (1 - var(--a)) * 6deg))
    rotateZ(-1.5deg);
}
.pv-wa-topo { display: flex; align-items: center; gap: 0.65rem; padding: 0.75rem 0.85rem; background: #FFFFFF; border-bottom: 1px solid rgba(18, 18, 18, 0.06); color: #1FA855; }
.pv-wa-topo img { width: 2.25rem; height: 2.25rem; border-radius: 50%; object-fit: cover; }
.pv-wa-topo span { flex: 1; display: grid; line-height: 1.25; color: #121212; }
.pv-wa-topo strong { font-size: 0.86rem; font-weight: 600; }
.pv-wa-topo small { font-size: 0.72rem; color: #1FA855; }
.pv-wa-chat {
  padding: 0.6rem 0.75rem 0.85rem;
  /* o fundo do WhatsApp com pontinhos, sem imagem */
  background: radial-gradient(rgba(120, 100, 70, 0.12) 1px, transparent 1.2px) 0 0 / 12px 12px, #EFEAE2;
}
.pv-msg {
  position: relative;
  width: fit-content;
  max-width: 90%;
  margin-top: 0.45rem;
  padding: 0.5rem 0.65rem 0.4rem;
  border-radius: 10px;
  font-size: 0.86rem;
  line-height: 1.35;
  overflow-wrap: anywhere;
  box-shadow: 0 1px 0.5px rgba(11, 20, 26, 0.13);
}
.pv-msg small { display: block; margin-top: 0.15rem; text-align: right; font-size: 0.64rem; color: #667781; }
.pv-msg small b { color: #53BDEB; font-weight: 600; }
.pv-msg-eu { margin-left: auto; background: #D9FDD3; border-top-right-radius: 2px; }
.pv-msg-ele { background: #FFFFFF; border-top-left-radius: 2px; }

/* Pix da prévia aprovada: à esquerda, embaixo, chega por último */
.pv-rev {
  --k: var(--c);
  left: calc(var(--sobra) - var(--card) - 0.5rem);
  top: calc(var(--topo-nav) + 9.5rem);
  padding: 0.9rem 1rem 1rem;
  opacity: calc(0.25 + var(--c) * 0.75);
  transform:
    translate3d(calc((1 - var(--c)) * 18%), calc((1 - var(--c)) * 2.5rem), calc(10px - (1 - var(--c)) * 200px))
    rotateY(calc(11deg + (1 - var(--c)) * 22deg))
    rotateX(calc(-2deg + (1 - var(--c)) * 8deg))
    rotateZ(1deg);
}
.pv-rev-cab { display: flex; align-items: center; gap: 0.45rem; padding-bottom: 0.65rem; margin-bottom: 0.7rem; border-bottom: 1px solid rgba(18, 18, 18, 0.07); font-size: 0.72rem; font-weight: 600; color: #07080F; }
.pv-pix { display: grid; justify-items: start; }
.pv-pix-rot { font-size: 0.68rem; color: #70757A; }
.pv-pix-valor { margin-top: 0.1rem; font-size: 1.45rem; font-weight: 600; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; color: #121212; }
.pv-pix-para { font-size: 0.72rem; color: #4A4A45; }
.pv-pix-nota { margin: 0.7rem 0 0; padding: 0.5rem 0.6rem; width: 100%; border-left: 2px solid #8EE3C0; border-radius: 4px; background: #F6F6F4; font-size: 0.72rem; line-height: 1.4; color: #4A4A45; }

/* celular: à direita, com espessura e ilha; a notificação cai com a rolagem */
.pv-cel {
  --k: var(--b);
  right: calc(var(--sobra) - var(--cel));
  top: calc(var(--topo-nav) - 4rem);
  width: var(--cel);
  aspect-ratio: 9 / 18.5;
  padding: 0.42rem;
  border-radius: 2.1rem;
  background: linear-gradient(145deg, #3A3A3A, #0E0E0E 40%);
  box-shadow:
    inset 0 0 0 1.5px #4A4A4A,
    inset 0 0 0 4px #121212,
    0 24px 40px -18px rgba(18, 18, 18, 0.45),
    0 60px 90px -30px rgba(18, 18, 18, 0.5);
  transform:
    translate3d(calc((1 - var(--b)) * -10%), calc((1 - var(--b)) * 2rem), calc(50px - (1 - var(--b)) * 150px))
    rotateY(calc(-12deg - (1 - var(--b)) * 20deg))
    rotateX(calc(3deg + (1 - var(--b)) * 6deg))
    rotateZ(1.5deg);
}
.pv-cel-ilha { position: absolute; z-index: 2; top: 0.85rem; left: 50%; width: 32%; height: 0.95rem; border-radius: 999px; background: #0A0A0A; transform: translateX(-50%); }
.pv-cel-tela {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  height: 100%;
  padding: 2.2rem 0.85rem 0;
  border-radius: 1.75rem;
  overflow: hidden;
  transition: background-color 0.3s ease-out, color 0.3s ease-out;
}
.pv-notif {
  position: absolute;
  z-index: 1;
  top: 2rem; /* abaixo da ilha, como no iPhone */
  left: 0.4rem;
  right: 0.4rem;
  display: flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.5rem 0.55rem;
  border-radius: 0.9rem;
  background: rgba(250, 250, 248, 0.96); /* sem desfoque: pesava na rolagem */
  color: #121212;
  box-shadow: 0 6px 16px -6px rgba(18, 18, 18, 0.3);
  /* desce do alto da tela no fim da rolagem do palco */
  --n: clamp(0, (var(--p) - 0.6) / 0.3, 1);
  opacity: var(--n);
  transform: translateY(calc((1 - var(--n)) * -130%)) scale(calc(0.9 + var(--n) * 0.1));
}
.pv-notif-ic { flex: none; width: 1.35rem; height: 1.35rem; padding: 0.15rem; border-radius: 0.35rem; background: #07080F; color: #F3F0EE; }
.pv-notif span { flex: 1; min-width: 0; display: grid; line-height: 1.2; }
.pv-notif strong { font-size: 0.62rem; font-weight: 600; }
.pv-notif span small { font-size: 0.56rem; color: #4A4A45; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pv-notif-hora { align-self: flex-start; font-size: 0.52rem; color: #6B6B66; }
.pv-cel-marca { padding-bottom: 0.45rem; border-bottom: 1px solid rgba(0, 0, 0, 0.08); font-size: 0.68rem; font-weight: 600; overflow-wrap: anywhere; }
.pv-cel-titulo { font-size: 1.1rem; line-height: 1.08; font-weight: 600; letter-spacing: -0.03em; }
.pv-cel-botao { align-self: flex-start; padding: 0.45rem 0.6rem; border-radius: 5px; color: #FFFFFF; font-size: 0.66rem; font-weight: 600; }
.pv-cel-foto { flex: 1; min-height: 0; width: calc(100% + 1.7rem); margin-inline: -0.85rem; object-fit: cover; object-position: center 25%; }
.pv-cel-foto.is-recorte { object-fit: contain; object-position: center bottom; }

/* ---------- Pet shop: o topo da toalha em miniatura ----------
   Medidas tiradas do topo real (toalha-demo.pages.dev, 1440 px) e reduzidas.
   Figtree 900 apertada é a letra da marca dela. */
.tl-pagina, .tl-marca, .tl-frase, .tl-btn, .tl-aviso { font-family: 'Figtree', system-ui, sans-serif; }
.pv-tela:has(.tl-pagina) { overflow: hidden; }
.tl-pagina { position: relative; display: block; }
.tl-aviso {
  display: block;
  padding: 0.4rem 1rem;
  background: #2A1D17;
  color: #FBF1E2;
  font-size: 0.68rem;
  font-weight: 600;
  line-height: 1.3;
  text-align: center;
}
.tl-aviso u { color: #F0A830; text-underline-offset: 0.15em; }
.tl-nav {
  display: flex;
  align-items: flex-end;
  gap: clamp(0.9rem, 2.2vw, 1.8rem);
  padding: 0.55rem clamp(1rem, 3vw, 2.2rem) 0.75rem;
}
.tl-marca {
  position: relative;
  display: inline-block;
  max-width: 13em;
  padding-top: 1.15rem;
  font-size: 1.3rem;
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.055em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
/* o caramelo espia por cima da palavra, com as patas nas letras */
.tl-cao { position: absolute; top: 0; left: 0.75em; width: 2.1rem; height: auto; }
.tl-links { display: flex; gap: clamp(0.7rem, 1.6vw, 1.3rem); padding-bottom: 0.1rem; font-size: 0.78rem; font-weight: 800; color: #6B5446; white-space: nowrap; }
.tl-btn {
  align-self: center;
  padding: 0.55rem 1.05rem;
  border-radius: 999px;
  background: #E4572E;
  color: #FBF1E2;
  font-size: 0.82rem;
  font-weight: 800;
  white-space: nowrap;
  box-shadow: 0 2px 0 #2A1D17;
}
.tl-btn-p { margin-left: auto; font-size: 0.74rem; padding: 0.45rem 0.9rem; }
.tl-corpo { display: grid; justify-items: center; gap: 0.7rem; padding: 0.4rem 1rem 1.2rem; text-align: center; }
.tl-servico { font-size: clamp(0.78rem, 1.1vw, 0.95rem); font-weight: 600; color: #6B5446; }
.tl-palco { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: clamp(0.8rem, 1.8vw, 1.5rem); width: 100%; }
.tl-frase { font-weight: 900; line-height: 0.92; letter-spacing: -0.045em; color: #2A1D17; }
.tl-palco .tl-frase { font-size: clamp(1.9rem, 4.6vw, 3.6rem); }
.tl-antes { text-align: right; }
.tl-depois { text-align: left; }
.tl-disco { position: relative; display: block; width: clamp(9rem, 15vw, 12.5rem); aspect-ratio: 1; border-radius: 50%; background: #F0A830; overflow: hidden; }
.tl-disco img { position: absolute; left: 50%; bottom: 0; width: 74%; height: auto; transform: translateX(-50%); }
.tl-faixa { display: block; height: 1.6rem; background: url('/img/previa/toalha-faixa.jpg') 0 0 / auto 100% repeat-x; }
/* no celular desenhado */
/* no celular a barra ocupa a faixa da ilha, como a barra de status */
.tl-aviso-cel { flex: none; margin: -2.2rem -0.85rem 0; padding: 2.05rem 0.5rem 0.35rem; font-size: 0.55rem; }
.tl-marca-cel { align-self: flex-start; max-width: 100%; padding-top: 0.85rem; font-size: 0.95rem; }
.tl-marca-cel .tl-cao { width: 1.55rem; }
.tl-cel-frase { align-self: center; font-size: 1.5rem; text-align: center; }
/* o miolo (frase, disco, frase, botão) fica no meio da tela, entre a marca e a faixa */
.tl-marca-cel + .tl-cel-frase { margin-top: auto; }
.tl-disco-cel { flex: none; align-self: center; width: 74%; margin-block: 0.2rem; }
.tl-btn-cel { align-self: stretch; margin: 0.35rem 0 auto; text-align: center; font-size: 0.62rem; padding: 0.5rem; }
.tl-faixa-cel { flex: none; margin: 0 -0.85rem; height: 1.1rem; }
@media (max-width: 900px) { .tl-links { display: none; } }

/* ---------- Dentista: a entrada da Matiz em miniatura ----------
   Medidas tiradas da entrada real (matiz-demo.pages.dev, 1440 × 900), onde
   tudo é desenhado em u = 1% da altura da tela. Aqui a janela é 16:10 e
   1u = 0,625cqw. General Sans 600 apertada é a letra da marca dela. */
.mz-pagina, .mz-aviso, .mz-marca-cel, .mz-t, .mz-olho, .mz-btn { font-family: 'General Sans', system-ui, sans-serif; }
.mz-pagina { display: block; }
.mz-aviso {
  display: block;
  padding: 0.4rem 1rem;
  background: #1E2733;
  color: #FFFFFF;
  font-size: 0.68rem;
  font-weight: 500;
  line-height: 1.3;
  text-align: center;
}
.mz-aviso u { text-underline-offset: 0.15em; }
.mz-janela { position: relative; display: block; aspect-ratio: 16 / 9.6; overflow: hidden; container-type: inline-size; background: #E3D9D3; color: #1E2733; }
.mz-trilho { position: absolute; inset: 0 auto 0 0; display: flex; width: max-content; }
/* a cena é mais larga que a tela, como no site: 222u de 160 */
.mz-atrio { position: relative; flex: none; width: 138.8cqw; overflow: hidden; }
.mz-cena { position: absolute; left: 0; bottom: 0; width: auto; max-width: none; height: 125%; }
.mz-vinil { position: absolute; left: 15.6cqw; top: 8.6cqw; display: grid; gap: 1.4cqw; width: 34cqw; justify-items: start; }
.mz-olho { font-size: max(0.5rem, 1.1cqw); font-weight: 600; line-height: 1.3; }
.mz-t { font-weight: 600; font-size: 6.35cqw; line-height: 0.93; letter-spacing: -0.045em; }
.mz-sub { max-width: 21cqw; font-size: max(0.5rem, 1.28cqw); font-weight: 500; line-height: 1.38; }
/* o que não anda: a marca e a planta com o botão */
.mz-marca {
  position: absolute;
  left: 2.8cqw;
  top: 1.6cqw;
  max-width: 60cqw;
  font-size: max(1rem, 2.9cqw);
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.05em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.mz-doca {
  position: absolute;
  left: 50%;
  bottom: 2.2cqw;
  display: flex;
  align-items: center;
  gap: 1.6cqw;
  padding: 0.7cqw;
  padding-left: 1.4cqw;
  border-radius: 1.6cqw;
  background: rgba(255, 255, 255, 0.92);
  box-shadow: 0 0.6cqw 2cqw rgba(30, 39, 51, 0.16);
  transform: translateX(-50%);
}
.mz-planta { display: flex; align-items: flex-end; gap: 0.25cqw; height: 2.6cqw; }
.mz-planta i { width: 1.9cqw; height: 70%; border: 1.5px solid #1E2733; border-radius: 0.25cqw; }
.mz-planta i:nth-child(1) { height: 100%; }
.mz-planta i:nth-child(2), .mz-planta i:nth-child(4) { width: 2.8cqw; }
.mz-planta i:nth-child(5) { height: 90%; }
.mz-planta i.is-aqui { background: #A9BCD0; }
.mz-btn { padding: 0.9cqw 1.9cqw; border-radius: 1.1cqw; background: #D93A4A; color: #FFFFFF; font-size: max(0.55rem, 1.25cqw); font-weight: 600; white-space: nowrap; }
/* no celular desenhado: texto em cima, a cena embaixo sumindo na parede */
.mz-aviso-cel { flex: none; margin: -2.2rem -0.85rem 0; padding: 2.05rem 0.5rem 0.35rem; font-size: 0.55rem; }
.mz-marca-cel { max-width: 100%; font-size: 1.05rem; font-weight: 600; letter-spacing: -0.05em; line-height: 1.1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.mz-olho-cel { margin-top: 0.3rem; font-size: 0.55rem; }
.mz-t-cel { font-size: 1.55rem; }
.mz-cena-cel {
  flex: 1;
  min-height: 0;
  width: calc(100% + 1.7rem);
  max-width: none;
  margin: -1.2rem -0.85rem 0;
  object-fit: cover;
  object-position: 55% 100%;
  -webkit-mask-image: linear-gradient(transparent 4%, #000 34%);
  mask-image: linear-gradient(transparent 4%, #000 34%);
}
.mz-btn-cel { position: absolute; left: 0.85rem; right: 0.85rem; bottom: 0.8rem; padding: 0.5rem; border-radius: 0.6rem; font-size: 0.62rem; text-align: center; }
/* tela estreita: a miniatura fica em pé, como o site no celular */
@media (max-width: 640px) {
  .mz-janela { aspect-ratio: 4 / 5; }
  .mz-trilho { position: static; display: block; width: auto; height: 100%; }
  .mz-atrio { display: block; width: auto; height: 100%; }
  .mz-cena {
    left: 0; width: 100%; height: 62%; object-fit: cover; object-position: 55% 100%;
    -webkit-mask-image: linear-gradient(transparent 6%, #000 36%);
    mask-image: linear-gradient(transparent 6%, #000 36%);
  }
  .mz-vinil { position: relative; left: auto; top: auto; width: auto; gap: 0.5rem; padding: 3.4rem 1rem 0; }
  .mz-olho { font-size: 0.72rem; }
  .mz-t { font-size: 2.5rem; }
  .mz-t br:nth-of-type(3) { display: none; }
  .mz-sub { max-width: 30ch; font-size: 0.82rem; }
  .mz-marca { left: 1rem; top: 0.8rem; font-size: 1.5rem; max-width: calc(100% - 2rem); }
  .mz-doca { bottom: 0.8rem; gap: 0.5rem; padding: 0.3rem; border-radius: 0.8rem; }
  .mz-planta { display: none; }
  .mz-btn { padding: 0.55rem 1.4rem; border-radius: 0.6rem; font-size: 0.8rem; }
}
@media (max-width: 640px) {
  .tl-palco { grid-template-columns: 1fr; justify-items: center; gap: 0.5rem; }
  .tl-palco .tl-frase { font-size: 2rem; text-align: center; }
  .tl-palco .tl-frase br { display: none; }
  .tl-btn-p { display: none; }
}

/* ---------- celular ---------- */
@media (max-width: 640px) {
  .pv-luzes, .pv-links, .pv-dominio { display: none; }
  .pv-abas { padding: 0.4rem 0.4rem 0; }
  .pv-aba { flex: 1 1 0; justify-content: center; padding: 0 0.4rem; font-size: 0.82rem; gap: 0.4rem; }
  .pv-tela-corpo { grid-template-columns: 1fr; height: auto; }
  .intro-palco { margin-top: 0; }
  .pv-foto { height: 12rem; }
  .pv-foto.is-recorte { height: 13rem; }
  /* 3D no máximo 40% da altura, em cima; o texto começa logo abaixo */
  .intro-3d { height: 40svh; -webkit-mask-image: linear-gradient(to bottom, #000 55%, transparent); mask-image: linear-gradient(to bottom, #000 55%, transparent); }
  .intro-3d img { object-position: 64% 45%; }
  .intro-in { padding-top: calc(40svh - 5rem); }
  .intro-txt { min-height: 0; gap: 1.25rem; }
}

/* ---------- entrada ---------- */
/* O título sobe linha por linha, uma vez; o resto vem logo atrás, e o
   navegador por último. Quem pediu menos movimento recebe tudo parado. */
@media (prefers-reduced-motion: no-preference) {
  .ln > span { animation: introLinha 0.9s cubic-bezier(0.16, 1, 0.3, 1) both; animation-delay: calc(0.08s + var(--i) * 0.08s); }
  .intro-fade { animation: introSobe 0.8s cubic-bezier(0.16, 1, 0.3, 1) both; animation-delay: 0.34s; }
  .intro-palco { animation: introSobe 1s cubic-bezier(0.16, 1, 0.3, 1) 0.42s both; }
  /* os cartões chegam depois, um de cada vez, já na inclinação deles */
  .pv-wa, .pv-rev, .pv-cel { animation: introCard 0.9s cubic-bezier(0.16, 1, 0.3, 1) both; }
  .pv-wa { animation-delay: 0.85s; }
  .pv-cel { animation-delay: 0.95s; }
  .pv-rev { animation-delay: 1.05s; }
}

/* ---------- rolagem (v7) ----------
   Os mesmos movimentos do --p, escritos como animação presa à rolagem da
   página. Só transform e opacity: o compositor faz tudo. As faixas repetem
   as de antes: navegador 0-480 px, WhatsApp 0-336, celular 58-394,
   avaliação 115-451, notificação 288-432. */
@supports (animation-timeline: scroll()) {
  @media (min-width: 1200px) and (prefers-reduced-motion: no-preference) {
    .pv-nav { animation: rolaNav linear both; animation-timeline: scroll(root); animation-range: 0px 480px; }
    .pv-wa {
      animation: rolaWa linear both, introCard 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.85s both;
      animation-timeline: scroll(root), auto;
      animation-range: 0px 336px, normal;
    }
    .pv-cel {
      animation: rolaCel linear both, introCard 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.95s both;
      animation-timeline: scroll(root), auto;
      animation-range: 58px 394px, normal;
    }
    .pv-rev {
      animation: rolaRev linear both, introCard 0.9s cubic-bezier(0.16, 1, 0.3, 1) 1.05s both;
      animation-timeline: scroll(root), auto;
      animation-range: 115px 451px, normal;
    }
    .pv-wa::after, .pv-cel::after, .pv-rev::after { animation: rolaLuz linear both; animation-timeline: scroll(root); }
    .pv-wa::after { animation-range: 0px 336px; }
    .pv-cel::after { animation-range: 58px 394px; }
    .pv-rev::after { animation-range: 115px 451px; }
    .pv-notif { animation: rolaNotif linear both; animation-timeline: scroll(root); animation-range: 288px 432px; }
    /* O site de exemplo não rola mais por dentro (29/11/2026, ele): parava no
       meio do caminho e a página parecia cortada, feia. Fica parado no topo. */
  }
}
@keyframes rolaNav {
  from { transform: rotateX(12deg); }
  to { transform: rotateX(0deg); }
}
@keyframes rolaWa {
  from { transform: translate3d(10%, 1.5rem, -110px) rotateY(29deg) rotateX(9deg) rotateZ(-1.5deg); }
  to { transform: translate3d(0%, 0rem, 30px) rotateY(9deg) rotateX(3deg) rotateZ(-1.5deg); }
}
@keyframes rolaCel {
  from { transform: translate3d(-10%, 2rem, -100px) rotateY(-32deg) rotateX(9deg) rotateZ(1.5deg); }
  to { transform: translate3d(0%, 0rem, 50px) rotateY(-12deg) rotateX(3deg) rotateZ(1.5deg); }
}
@keyframes rolaRev {
  from { opacity: 0.25; transform: translate3d(18%, 2.5rem, -190px) rotateY(33deg) rotateX(6deg) rotateZ(1deg); }
  to { opacity: 1; transform: translate3d(0%, 0rem, 10px) rotateY(11deg) rotateX(-2deg) rotateZ(1deg); }
}
@keyframes rolaLuz { from { transform: translateX(-60%); } to { transform: translateX(0%); } }
@keyframes rolaNotif {
  from { opacity: 0; transform: translateY(-130%) scale(0.9); }
  to { opacity: 1; transform: translateY(0%) scale(1); }
}
@keyframes introLinha { from { transform: translateY(105%); } }
@keyframes introCard { from { opacity: 0; translate: 0 28px; } }
@keyframes introSobe { from { opacity: 0; transform: translateY(24px); } }
</style>
