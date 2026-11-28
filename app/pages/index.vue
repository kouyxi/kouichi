<script setup lang="ts">
import { faqs, faqTexto } from '~/data/faqs'
import { email, nomeCompleto, waLink } from '~/data/contato'

const siteUrl = 'https://kouichi.com.br'
// 27/11/2026: era "Sites e landing pages que convertem", jargão que o cliente
// não usa. "Criação de sites em Goiânia" é o que ele digita no Google; a
// prévia grátis é o motivo de clicar. 56 caracteres, cabe sem corte.
const title = 'Kouichi | Criação de sites em Goiânia, com prévia grátis'
// Escrita na mesma voz do site, não em terceira pessoa corporativa: é o que
// a pessoa lê no Google antes de decidir clicar, e vinha falando "copy" e
// "estrutura", que o cliente dele não usa. Fala dos dois serviços e não diz
// o valor: quando o preço de começo acabar, este texto continua certo.
// 155 caracteres, perto do que o Google mostra sem cortar.
const description =
  'Site novo e limpeza de site invadido por páginas de aposta, pra clínica, escritório e prestador de serviço em Goiânia. Preço no site, conversa no WhatsApp.'
// JPEG: é foto, e o WhatsApp costuma descartar imagem acima de ~300 KB.
// O nome muda a cada imagem nova (og.png → og.jpg → og-v2.jpg, 27/11/2026):
// força WhatsApp e Facebook a buscarem a nova em vez do cache.
const ogImage = `${siteUrl}/og-v2.jpg`

useHead({
  title,
  meta: [
    { name: 'description', content: description },
    // papel: é a cor do topo e da barra fixa desde o topo v1 (27/11/2026)
    { name: 'theme-color', content: '#F3F3F1' },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'Kouichi' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: siteUrl },
    { property: 'og:image', content: ogImage },
    // Dimensões e alt declarados: sem eles o WhatsApp às vezes não monta o
    // card, e o WhatsApp é justamente por onde o link vai circular.
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: 'Victor Kouichi e a mikan ao lado do título: Veja o seu site pronto antes de pagar.' },
    { property: 'og:locale', content: 'pt_BR' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: ogImage }
  ],
  link: [
    { rel: 'canonical', href: siteUrl },
    // ico com sizes e antes do SVG: sem isso o Chrome baixava o ico, de
    // 15 KB, em vez do SVG de meio KB
    { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'ProfessionalService',
            '@id': `${siteUrl}/#business`,
            name: 'Kouichi Desenvolvimento Web',
            description,
            url: siteUrl,
            image: ogImage,
            telephone: '+5562981277721',
            email,
            contactPoint: {
              '@type': 'ContactPoint',
              contactType: 'sales',
              telephone: '+5562981277721',
              email,
              availableLanguage: 'pt-BR'
            },
            areaServed: [
              { '@type': 'City', name: 'Goiânia' },
              { '@type': 'State', name: 'Goiás' }
            ],
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Goiânia',
              addressRegion: 'GO',
              addressCountry: 'BR'
            },
            serviceType: [
              'Criação de sites e landing pages focados em conversão',
              'Limpeza e recuperação de sites invadidos'
            ],
            knowsLanguage: 'pt-BR',
            // a faixa publicada: R$ 300 (limpeza, preço de começo) até R$ 900 (site, depois do 5º)
            priceRange: 'R$ 300 a R$ 900',
            founder: { '@type': 'Person', name: nomeCompleto, alternateName: 'Kouichi' },
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'Serviços',
              itemListElement: [
                { '@type': 'Offer', price: '600', priceCurrency: 'BRL', itemOffered: { '@type': 'Service', name: 'Site de até 5 páginas' } },
                { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Site com mais de 5 páginas' } },
                { '@type': 'Offer', price: '300', priceCurrency: 'BRL', itemOffered: { '@type': 'Service', name: 'Limpeza de site invadido', url: `${siteUrl}/#site-invadido` } }
              ]
            }
          },
          {
            // As perguntas saem de data/faqs.ts, a mesma fonte da seção
            // visível: o Google exige que o schema bata com a tela.
            '@type': 'FAQPage',
            '@id': `${siteUrl}/#faq`,
            mainEntity: faqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: faqTexto(f) }
            }))
          }
        ]
      })
    }
  ]
})

// o botão diz prévia; a mensagem também (era "queria um orçamento", 27/11/2026)
const whatsapp = waLink('Oi, Kouichi! Quero a prévia do meu site. Meu negócio é ')

// No fecho somem o botão flutuante e o índice de capítulos. O flutuante,
// porque lá já existem o CTA gigante e o selo, e três chamadas de WhatsApp
// no mesmo canto viram ruído na hora de decidir. O índice, porque ele é
// fixo à direita e passava por cima do selo, e nesse ponto não sobrou
// capítulo nenhum pra navegar.
// No topo ele some também: ali já estão o botão do cabeçalho e o do hero.
const noFecho = ref(false)
// começa true: o HTML é gerado no topo, e com false o botão aparecia antes
// do JS e sumia quando ele chegava
const noTopo = ref(true)

// no rodapé também: ele cobria o nome gigante e as tangerinas
const noPe = ref(false)
const semFlutuante = computed(() => noFecho.value || noTopo.value || noPe.value)
// no capítulo laranja o botão laranja some no fundo: lá ele vira tinta
const noLaranja = ref(false)

onMounted(() => {
  const alvos: Array<[string, Ref<boolean>]> = [['.ct-final', noFecho], ['#topo', noTopo], ['#sobre', noLaranja], ['.pe', noPe]]
  const ios = alvos.flatMap(([sel, flag]) => {
    const el = document.querySelector(sel)
    if (!el) return []
    const io = new IntersectionObserver(([e]) => { flag.value = !!e?.isIntersecting }, { threshold: 0.35 })
    io.observe(el)
    return [io]
  })
  onBeforeUnmount(() => ios.forEach((io) => io.disconnect()))
})
</script>

<template>
  <div class="lab" :class="{ 'no-fecho': noFecho }">
    <!-- só aparece no foco do teclado: pula os 7 itens do cabeçalho -->
    <a href="#conteudo" class="lab-pular">Pular para o conteúdo</a>
    <LabHeader />
    <LabChapters />

    <a
      :href="whatsapp"
      target="_blank"
      rel="noopener"
      data-track="wa_fab"
      class="lab-float"
      :class="{ 'is-oculto': semFlutuante, 'is-tinta': noLaranja }"
      :aria-hidden="semFlutuante"
      :tabindex="semFlutuante ? -1 : undefined"
    >
      <WaIcon :size="22" />
      <span class="lab-float-t">WhatsApp</span>
    </a>

    <main id="conteudo" tabindex="-1">
      <LabIntro />
      <LabServices />
      <LabWork />
      <LabProcess />
      <LabManifest />
      <LabContact />
    </main>
  </div>
</template>

<style>
/* Tokens desta página. Não são escopados de propósito: os componentes filhos
   leem daqui. Ficam presos a .lab, então nada vaza pra outra rota.
   O nome "lab" vem de quando esta era a versão experimental. */
.lab {
  /* 27/11/2026: a página inteira no papel do topo v1. Os tokens escuros
     antigos (#0E0B04, creme #F3EAD8) ficaram no histórico do git. */
  --lab-bg: #F3F3F1;
  /* grão de papel (27/11): dois SVG de ruído, ~1 KB cada. Só o topo usa:
     ele pediu a troca de fundo como marca de seção nova (a versão com o
     grão na página inteira foi reprovada). */
  --lab-grao: url('/img/textura/papel.svg') 0 0 / 360px 360px, url('/img/textura/fibras.svg') 0 0 / 720px 720px;
  --lab-surface: #FFFFFF;
  --lab-fg: #121212;
  --lab-dim: #55554F;
  /* laranja da marca para fundo, borda e ícone; como texto pequeno no papel
     ele não passa contraste (3:1), então texto usa o --lab-accent-txt */
  --lab-accent: #E8631F;
  --lab-accent-txt: #B8461A;
  --lab-line: rgba(18, 18, 18, 0.12);
  --lab-line-2: rgba(18, 18, 18, 0.24);
  --font-papel: 'Geist', system-ui, sans-serif;
  --font-mono: 'Geist Mono', ui-monospace, monospace;
  --font-body: var(--font-papel);
  font-family: var(--font-papel);
  --lab-edge: clamp(1.15rem, 4vw, 3.5rem);

  /* Young Serif: um peso só, gorda e arredondada como a mikan. Um degrau
     abaixo da escala da Fraunces, porque ela ocupa mais caixa no mesmo corpo. */
  --font-display: 'Young Serif', Georgia, serif;
  --w-display: 400;

  /* Sistema: uma largura, um ritmo de respiro e uma escala de tipo (1.25).
     Cada seção lê daqui, então nada é medido no olho. */
  --lab-wrap: 76rem;
  --sec: clamp(4rem, 10vh, 7rem);
  --sp-1: 0.5rem;
  --sp-2: 1rem;
  --sp-3: 1.5rem;
  --sp-4: 2.5rem;
  --sp-5: 4rem;
  --t-xs: 0.875rem; /* 14 px (era 12,8): condições de preço e garantia moram nele */
  --t-s: 0.9rem;
  --t-1: 1.25rem;
  --t-h3: clamp(1.4rem, 2.2vw, 1.75rem);
  --t-h2: clamp(1.75rem, 3vw, 2.6rem);

  background: var(--lab-bg);
  color: var(--lab-fg);
  overflow-x: clip;
}

/* Cartão: topo e fecho em creme, miolo escuro. Um bloco com .claro inverte
   os tokens e todo componente dentro dele continua lendo as mesmas
   variáveis, então nenhum filho precisa saber em que lado está. */
.lab .claro {
  --lab-bg: #F3EAD8;
  --lab-surface: #FBF6EC;
  --lab-fg: #0E0B04;
  --lab-dim: rgba(14, 11, 4, 0.68);
  --lab-line: rgba(14, 11, 4, 0.16);
  --lab-line-2: rgba(14, 11, 4, 0.32);
}

/* Papel: o topo e a barra fixa do v1 (27/11/2026). Mesmo truque do .claro,
   outro jogo de tokens: fundo cinza-papel, tinta quase preta, Geist. */
.lab .papel {
  --lab-bg: #F3F3F1;
  --lab-surface: #FFFFFF;
  --lab-fg: #121212;
  --lab-dim: #55554F;
  --lab-line: rgba(18, 18, 18, 0.12);
  --lab-line-2: rgba(18, 18, 18, 0.24);
  --font-papel: 'Geist', system-ui, sans-serif;
  --font-mono: 'Geist Mono', ui-monospace, monospace;
}

/* Capítulos em cor (27/11/2026): as cores da própria mikan. Mesmo truque do
   .papel: o bloco troca os tokens e tudo dentro continua lendo as mesmas
   variáveis. No laranja o texto é tinta (6:1); branco no laranja dá 3:1. */
.lab .cap-laranja {
  --lab-bg: #E8631F;
  --lab-grao: none;
  --lab-surface: #EF7A3C;
  --lab-fg: #121212;
  --lab-dim: rgba(18, 18, 18, 0.88); /* 0.8 dava 4,3:1 no rótulo; 0.88 passa de 4,5 */
  --lab-accent: #121212;
  --lab-accent-txt: #121212;
  --lab-line: rgba(18, 18, 18, 0.2);
  --lab-line-2: rgba(18, 18, 18, 0.38);
}
.lab .cap-folha {
  --lab-bg: #14291E;
  --lab-grao: none;
  --lab-surface: #1C3A2A;
  --lab-fg: #F3F3F1;
  --lab-dim: rgba(243, 243, 241, 0.72);
  --lab-accent: #E8631F;
  --lab-accent-txt: #F28C50;
  --lab-line: rgba(243, 243, 241, 0.14);
  --lab-line-2: rgba(243, 243, 241, 0.3);
}
.lab .cap-tinta {
  --lab-bg: #121212;
  --lab-grao: none;
  --lab-surface: #1E1E1C;
  --lab-fg: #F3F3F1;
  --lab-dim: rgba(243, 243, 241, 0.7);
  --lab-accent: #E8631F;
  --lab-accent-txt: #F28C50;
  --lab-line: rgba(243, 243, 241, 0.14);
  --lab-line-2: rgba(243, 243, 241, 0.3);
}
.lab .cap-laranja ::selection { background: #121212; color: #E8631F; }

/* overscroll na cor do papel do topo (o creme #F3EAD8 aparecia ao puxar) */
/* a fonte do body também: o anúncio de rota do Nuxt (invisível) puxava o
   Space Grotesk do main.css só para ele */
body:has(.lab) { background: #F3F3F1; font-family: 'Geist', system-ui, sans-serif; }

/* Seção padrão: rótulo numa coluna estreita à esquerda, conteúdo à direita.
   É a mesma proporção do topo (foto 5, texto 7), então a margem esquerda
   do conteúdo cai sempre no mesmo lugar da página pra baixo. */
.lab .sec {
  padding: var(--sec) var(--lab-edge);
  border-top: 1px solid var(--lab-line);
  background: var(--lab-bg);
  color: var(--lab-fg);
}
.lab .sec-in {
  max-width: var(--lab-wrap);
  margin-inline: auto;
  display: grid;
  gap: var(--sp-3);
}
/* 27/11/2026: o rótulo da seção é uma linha pequena em cima do título, em
   todas as seções. A coluna lateral (3/12 da largura só para ele) deixava a
   lateral vazia; decisão dele depois do Serviços v3. */
.lab .sec-rotulo { font-size: var(--t-s); font-weight: 500; color: var(--lab-dim); }
.lab .sec-in { gap: var(--sp-2); }
.lab .sec-h2 {
  font-family: var(--font-display);
  font-weight: var(--w-display, 500);
  font-size: var(--t-h2);
  line-height: 1.05;
  letter-spacing: -0.03em;
  text-wrap: balance;
  max-width: 22ch;
}
.lab .sec-h3 {
  font-family: var(--font-display);
  font-weight: var(--w-display, 500);
  font-size: var(--t-h3);
  line-height: 1.1;
  letter-spacing: -0.025em;
  text-wrap: balance;
}
.lab .sec-lead { margin-top: var(--sp-3); max-width: 34rem; line-height: 1.6; color: var(--lab-dim); }

/* sem palavra solta no fim do parágrafo */
.lab p { text-wrap: pretty; }

/* Botão primário: um comportamento só em toda a página. Hover físico
   (sobe e ganha sombra), não troca de cor; pressionar devolve ao lugar. */
.lab :is(.intro-cta, .hd-cta, .lab-float, .ct-huge) {
  transition: transform 0.25s var(--ease), box-shadow 0.25s var(--ease), color 0.25s var(--ease);
}
.lab :is(.intro-cta, .hd-cta, .lab-float):hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 24px -10px rgba(232, 99, 31, 0.6);
}
.lab :is(.intro-cta, .hd-cta, .lab-float):active { transform: translateY(0); box-shadow: none; }

/* ponto pulsando: a vaga está aberta agora, não num texto antigo */
.lab .pulso {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: var(--lab-accent);
}
.lab .pulso::after {
  content: '';
  position: absolute;
  inset: -4px;
  border-radius: 999px;
  border: 1.5px solid var(--lab-accent);
  animation: labPulso 2.4s var(--ease) infinite;
}
@keyframes labPulso {
  0% { transform: scale(0.6); opacity: 0.9; }
  100% { transform: scale(1.6); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .lab .pulso::after { animation: none; opacity: 0.5; }
  .lab :is(.intro-cta, .hd-cta, .lab-float):hover { transform: none; }
}

/* katakana do nome: fonte do sistema, miúdo, na cor apagada */
.lab .kana {
  font-family: system-ui, -apple-system, 'Hiragino Sans', 'Noto Sans CJK JP', sans-serif;
  /* nunca abaixo de 11px: a 0.68em do logo dava 8,7px */
  font-size: max(0.68em, 11px);
  font-weight: 400;
  letter-spacing: 0.08em;
  color: var(--lab-dim);
}

/* foco visível em tudo que é clicável, na cor da marca */
.lab :is(a, button, summary):focus-visible { outline: 2px solid var(--lab-accent); outline-offset: 3px; }
/* âncora para por baixo da barra fixa, não embaixo dela */
.lab [id] { scroll-margin-top: 4.5rem; }

.lab ::selection { background: var(--lab-accent); color: var(--lab-bg); }

.lab-float {
  position: fixed;
  z-index: 70;
  /* à direita: à esquerda ele cobria o pé do título em quase toda seção */
  right: clamp(1rem, 3vw, 2rem);
  bottom: clamp(1rem, 3vw, 2rem);
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.75rem 1.15rem;
  border-radius: 999px;
  /* a cor do botão principal (27/11/2026): tangerina com papel dava 3,1:1
     e era um segundo laranja para a mesma ação */
  background: #C2501B;
  color: #FFFFFF;
  font-weight: 600;
  font-size: 0.88rem;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.45);
  transition: transform 0.35s var(--ease), opacity 0.35s var(--ease);
}
.lab-float:hover { transform: translateY(-3px); }
.lab-float.is-tinta { background: #121212; color: #F3F3F1; }
.lab-float.is-oculto {
  opacity: 0;
  transform: translateY(1rem) scale(0.9);
  pointer-events: none;
}

/* O índice de capítulos é fixo à direita e o selo do fecho fica embaixo
   dele. Some no fecho. Regra sem escopo de propósito: precisa alcançar o
   .ch, que mora no componente Chapters. */
.lab .ch { transition: opacity 0.4s var(--ease); }
.lab.no-fecho .ch { opacity: 0; pointer-events: none; }
.lab-pular {
  position: fixed;
  z-index: 100;
  top: 0.6rem;
  left: 0.6rem;
  padding: 0.7rem 1rem;
  border-radius: 6px;
  background: #121212;
  color: #F3F3F1;
  font-weight: 500;
  transform: translateY(-200%);
}
.lab-pular:focus { transform: none; }
.lab main:focus { outline: none; }
.lab-float-t { display: none; }
@media (min-width: 640px) { .lab-float-t { display: inline; } }
</style>
