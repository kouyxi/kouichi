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
  'Site pra clínica, pet shop, escritório e prestador de serviço em Goiânia. Você vê a prévia com o nome do seu negócio antes de pagar. Preço no site.'
// JPEG: é foto, e o WhatsApp costuma descartar imagem acima de ~300 KB.
// O nome muda a cada imagem nova (og.png → og.jpg → og-v2.jpg → og-v3.jpg, 07/12/2026):
// força WhatsApp e Facebook a buscarem a nova em vez do cache.
const ogImage = `${siteUrl}/og-v3.jpg`

useHead({
  title,
  meta: [
    { name: 'description', content: description },
    // noite: a cor do topo desde o manual v2 (07/12/2026)
    { name: 'theme-color', content: '#07080F' },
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
    { property: 'og:image:alt', content: 'Fundo escuro com o símbolo da Kouichi em 3D e o título: Você vê o site pronto antes de pagar.' },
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
              'Criação de sites e landing pages focados em conversão'
            ],
            knowsLanguage: 'pt-BR',
            // a faixa publicada: R$ 600 (preço de começo) até R$ 900 (depois do 5º)
            priceRange: 'R$ 600 a R$ 900',
            founder: { '@type': 'Person', name: nomeCompleto, alternateName: 'Kouichi' },
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'Serviços',
              itemListElement: [
                { '@type': 'Offer', price: '600', priceCurrency: 'BRL', itemOffered: { '@type': 'Service', name: 'Site de até 5 páginas' } },
                { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Site com mais de 5 páginas' } }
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

// Barra de preço (molde Human): some só no topo, onde o hero já tem o botão.
// Começa escondida: o HTML é gerado no topo.
const noTopo = ref(true)
onMounted(() => {
  const el = document.querySelector('#topo')
  if (!el) { noTopo.value = false; return }
  const io = new IntersectionObserver(([e]) => { noTopo.value = !!e?.isIntersecting }, { threshold: 0.35 })
  io.observe(el)
  onBeforeUnmount(() => io.disconnect())
})

// Movimento (07/12/2026): rolagem suave (Lenis) e GSAP, os mesmos da versão
// anterior em /lab. Carregam depois da página, e só se a pessoa não pediu
// menos movimento. Só transform e opacity.
// - títulos de seção sobem linha por linha de trás de uma máscara;
// - os blocos grandes (trabalhos, preço, quem faz) assentam enquanto
//   chegam: crescem de 92% e sobem, presos à rolagem;
// - retrato e 3D do preço com parallax leve (só no computador).
let lenis: any = null
onBeforeUnmount(() => lenis?.destroy())
onMounted(async () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const [lenisMod, gsapMod, stMod, splitMod] = await Promise.all([
    import('lenis'),
    import('gsap'),
    import('gsap/ScrollTrigger'),
    import('gsap/SplitText')
  ])
  const Lenis = lenisMod.default
  const gsap = (gsapMod as any).default ?? (gsapMod as any).gsap
  const ScrollTrigger = (stMod as any).ScrollTrigger ?? (stMod as any).default
  const SplitText = (splitMod as any).SplitText ?? (splitMod as any).default
  gsap.registerPlugin(ScrollTrigger, SplitText)

  document.documentElement.style.scrollBehavior = 'auto'
  lenis = new Lenis({ duration: 1.15, smoothWheel: true })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((t: number) => lenis.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
  // âncoras passam pelo Lenis, senão o pulo corta a suavidade
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null
    const id = a?.getAttribute('href') || ''
    if (id.length < 2) return
    const alvo = document.querySelector(id)
    if (!alvo) return
    e.preventDefault()
    lenis.scrollTo(alvo as HTMLElement, { offset: -80, duration: 1.2 })
  })

  gsap.utils.toArray<HTMLElement>('[data-sobe]').forEach((el) => {
    gsap.fromTo(el, { scale: 0.92, y: 80, opacity: 0.4 }, {
      scale: 1, y: 0, opacity: 1, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 45%', scrub: 0.6 }
    })
  })

  ScrollTrigger.matchMedia({
    '(min-width: 900px)': () => {
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const n = parseFloat(el.dataset.parallax || '0')
        gsap.fromTo(el, { yPercent: -n }, {
          yPercent: n, ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true }
        })
      })
    }
  })

  // depois das fontes: medir a linha com a fonte reserva põe a máscara no lugar errado
  await document.fonts?.ready
  gsap.utils.toArray<HTMLElement>('.lab .sec-h2, .lab .bt-vao-t, .lab .sv-luz-h').forEach((el) => {
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      linesClass: 'split-line',
      onSplit: (self: any) => gsap.from(self.lines, {
        yPercent: 110,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.1,
        scrollTrigger: { trigger: el, start: 'top 85%', once: true }
      })
    })
  })
})
</script>

<template>
  <div class="lab">
    <!-- só aparece no foco do teclado: pula os 7 itens do cabeçalho -->
    <a href="#conteudo" class="lab-pular">Pular para o conteúdo</a>
    <LabHeader />

    <div class="ins-barra" :class="{ 'is-oculto': noTopo }" :aria-hidden="noTopo" :inert="noTopo || undefined">
      <span class="ib-selo"><i class="ib-pulso" aria-hidden="true" />Agenda aberta</span>
      <span class="ib-oferta">
        <span class="ib-off">Até o 5º cliente</span>
        <s class="ib-ancora"><span class="sr-only">De </span>R$&nbsp;900</s>
        <strong class="ib-valor"><span class="sr-only">por </span>R$&nbsp;600</strong>
        <span class="ib-avista">prévia grátis</span>
      </span>
      <a class="ib-botao" :href="whatsapp" target="_blank" rel="noopener" data-track="wa_fab">Ver minha prévia</a>
    </div>

    <main id="conteudo" tabindex="-1">
      <!-- Home B (07/12/2026, manual v2, ref. Human Academy): topo com a
           faixa dos trabalhos, galeria, prévia com os passos, preço, quem
           faz, dúvidas. Noite do começo ao fim, com luz gelo nas placas. -->
      <LabIntro />
      <CasaTudo />
      <CasaPalavras />
      <CasaPrevia />
      <CasaVitrine />
      <CasaPlataforma />
      <CasaBaralho />
      <CasaBento />
      <CasaQuem />
      <CasaNoite />
      <CasaTrabalhos />
      <CasaDepoimentos />
      <CasaPreco />
      <CasaJaTem />
      <CasaEtapas />
      <CasaMarcas />
      <CasaDuvidas />
      <CasaFim />
    </main>
    <footer class="ib-creditos"><span>Kouichi Studio</span><span>Goiânia 2026</span></footer>
  </div>
</template>

<style>
/* Tokens desta página. Não são escopados de propósito: os componentes filhos
   leem daqui. Ficam presos a .lab, então nada vaza pra outra rota.
   O nome "lab" vem de quando esta era a versão experimental. */
.lab {
  /* Home B (07/12/2026): noite do começo ao fim, como a Human; a cor entra
     como luz gelo nas placas. Pérola e lilás continuam nas classes abaixo
     para quem precisar. Os tokens não são escopados: os filhos leem daqui. */
  --lab-bg: #07080F;
  --lab-grao: none;
  --lab-surface: #151826;
  --lab-fg: #F3F0EE;
  --lab-dim: #9DA1AE;
  --lab-accent: #A9C8D8;
  --lab-accent-txt: #A9C8D8;
  --lab-line: #1E2130;
  --lab-line-2: #2E3346;
  /* ação: gelo com texto noite (manual v2) */
  --lab-act: #A9C8D8;
  --lab-act-ink: #07080F;
  --lab-act-hover: #BBD5E2;
  /* status: menta, só em quadrado */
  --lab-sinal: #8EE3C0;
  /* citrino: só número no escuro, um por tela */
  --lab-marca: #F6ED99;
  /* o segundo tom do título: prata apagada no escuro, grafite no claro */
  --lab-tom: rgb(201 205 214 / 0.55);
  --font-papel: 'Mona Sans Variable', 'Mona Sans', system-ui, sans-serif;
  --font-mono: 'Monaspace Neon', ui-monospace, monospace;
  --font-body: var(--font-papel);
  font-family: var(--font-papel);
  --lab-edge: clamp(1.25rem, 4.4vw, 4rem);

  /* Título: a mesma Mona, largura 100, peso 400. A larga (118, 520) fica
     só no nome e nos números que vendem. */
  --font-display: var(--font-papel);
  --w-display: 400;

  /* Sistema: uma largura, um ritmo de respiro e uma escala de tipo (1.25).
     Cada seção lê daqui, então nada é medido no olho. */
  --lab-wrap: 75rem;
  --sec: clamp(4rem, 10vh, 7rem);
  --sp-1: 0.5rem;
  --sp-2: 1rem;
  --sp-3: 1.5rem;
  --sp-4: 2.5rem;
  --sp-5: 4rem;
  --t-xs: 0.875rem; /* 14 px: condições de preço e garantia moram nele */
  --t-s: 0.9rem;
  --t-1: 1.25rem;
  --t-h3: clamp(1.4rem, 2.2vw, 1.75rem);
  --t-h2: clamp(1.9rem, 3.4vw, 2.9rem);

  background: var(--lab-bg);
  color: var(--lab-fg);
  overflow-x: clip;
}

/* Pérola: os blocos que eram .claro/.papel continuam funcionando, agora
   com o mesmo jogo de tokens da página. */
.lab :is(.claro, .papel) {
  --lab-bg: #F3F0EE;
  --lab-surface: #FBFAF8;
  --lab-fg: #07080F;
  --lab-dim: #5D606B;
  --lab-line: #DAD6D2;
  --lab-line-2: #C4BFBA;
  /* no claro a luz vira tinta e o botão vira noite (gelo dá 1,6:1) */
  --lab-accent: #234D63;
  --lab-accent-txt: #234D63;
  --lab-act: #07080F;
  --lab-act-ink: #F3F0EE;
  --lab-act-hover: #1C2546;
  --lab-tom: #5D606B;
}

/* Papel lilás (era o capítulo laranja): leitura, com a tinta lilás. */
.lab .cap-laranja {
  --lab-bg: #EBE2F7;
  --lab-grao: none;
  --lab-surface: #F5F0FB;
  --lab-fg: #07080F;
  --lab-dim: #4F5260;
  --lab-accent: #685282;
  --lab-accent-txt: #685282;
  --lab-line: rgba(7, 8, 15, 0.12);
  --lab-line-2: rgba(7, 8, 15, 0.26);
  --lab-tom: #5D606B;
  --lab-act: #07080F;
  --lab-act-ink: #F3F0EE;
  --lab-act-hover: #1C2546;
}
/* Noite (eram o verde-folha e a tinta): vitrine. Botão gelo, texto pérola. */
/* a placa é sempre noite: num capítulo claro ela vira a ilha escura */
.lab :is(.cap-folha, .cap-tinta, .noite, .placa) {
  --lab-bg: #07080F;
  --lab-grao: none;
  --lab-surface: #151826;
  --lab-fg: #F3F0EE;
  --lab-dim: #9DA1AE;
  --lab-accent: #A9C8D8;
  --lab-accent-txt: #A9C8D8;
  --lab-line: #1E2130;
  --lab-line-2: #2E3346;
  --lab-act: #A9C8D8;
  --lab-act-ink: #07080F;
  --lab-act-hover: #BBD5E2;
  --lab-sinal: #8EE3C0;
  --lab-tom: rgb(201 205 214 / 0.55);
}

/* Azul (07/12/2026): a seção inteira em aço-noite #1C2546, a cor azul que
   existe no manual. Uma luz só, gelo, vindo de cima. Sem riscado. */
.lab .cap-azul {
  --lab-bg: #1C2546;
  --lab-fg: #F3F0EE;
  --lab-dim: #C9CDD6;
  --lab-tom: rgb(201 205 214 / 0.55);
  --lab-line: rgb(243 240 238 / 0.12);
  --lab-line-2: rgb(243 240 238 / 0.22);
  background:
    radial-gradient(70% 60% at 70% 0%, rgb(169 200 216 / 0.22), transparent 70%),
    #1C2546 !important;
}

/* o segundo tom do título: a parte que completa a frase, mais apagada */
.lab .tom { color: var(--lab-tom); }

/* Placa (07/12/2026, ref. Human): a superfície dos cartões. Aço-noite no
   alto, sumindo no noite, com a luz gelo vindo do canto e um fio de luz na
   borda de cima. Uma luz só, sempre gelo. */
.lab .placa {
  position: relative;
  color: var(--lab-fg);
  border-radius: 12px;
  background:
    radial-gradient(60% 80% at 92% 0%, rgb(169 200 216 / 0.12), transparent 70%),
    linear-gradient(165deg, #1C2546 -30%, #07080F 65%);
  box-shadow: inset 0 1px 0 rgb(243 240 238 / 0.07), 0 0 0 1px rgb(201 205 214 / 0.07);
}

/* Capítulos (07/12/2026, manual v2: o site é 60% pérola). Topo, trabalhos,
   fecho e rodapé ficam noite; o meio é claro. O capítulo claro abre e
   fecha com canto redondo sobre o noite, como uma folha por cima. */
.lab .cap-abre { border-radius: clamp(20px, 3vw, 36px) clamp(20px, 3vw, 36px) 0 0; }
.lab .cap-fecha { border-radius: 0 0 clamp(20px, 3vw, 36px) clamp(20px, 3vw, 36px); }

/* Cabeçalho de seção (ref. Human): título grande à esquerda, uma frase
   pequena à direita, embaixo. No celular, um embaixo do outro. */
.lab .cab { display: grid; gap: var(--sp-2); align-items: end; }
.lab .cab .sec-rotulo { margin-bottom: var(--sp-2); }
.lab .cab-p { max-width: 30rem; line-height: 1.55; color: var(--lab-dim); }
@media (min-width: 900px) {
  .lab .cab { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: var(--sp-5); }
}

/* Botão primário (manual v2): retângulo de raio 8, gelo com texto noite */
.lab .botao {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 3.1rem;
  padding: 0 1.75rem;
  border-radius: 999px;
  background: var(--lab-act);
  color: var(--lab-act-ink);
  font-weight: 500;
  font-size: 0.75rem;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  transition: background-color 0.2s ease-out, transform 0.15s ease-out, box-shadow 0.25s ease-out;
}
.lab .botao:hover { background: var(--lab-act-hover); box-shadow: 0 10px 30px -10px rgb(169 200 216 / 0.45); }
.lab .botao:active { transform: translateY(1px); }

/* overscroll na cor do papel do topo (o creme #F3EAD8 aparecia ao puxar) */
/* a fonte do body também: o anúncio de rota do Nuxt (invisível) puxava o
   Space Grotesk do main.css só para ele */
body:has(.lab) { background: #07080F; font-family: 'Mona Sans Variable', system-ui, sans-serif; }

/* Seção padrão: rótulo numa coluna estreita à esquerda, conteúdo à direita.
   É a mesma proporção do topo (foto 5, texto 7), então a margem esquerda
   do conteúdo cai sempre no mesmo lugar da página pra baixo. */
.lab .sec {
  padding: var(--sec) var(--lab-edge);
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
/* rótulo mono em caixa baixa, sem espaçamento extra (manual v2) */
.lab .sec-rotulo { font-family: var(--font-mono); font-size: 0.8125rem; font-weight: 400; text-transform: lowercase; letter-spacing: 0; color: var(--lab-dim); }
.lab .sec-in { gap: var(--sp-2); }
.lab .sec-h2 {
  font-family: var(--font-display);
  font-weight: var(--w-display, 500);
  font-size: var(--t-h2);
  line-height: 1.05;
  line-height: 1.04;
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
.lab :is(.intro-cta, .hd-cta, .ct-huge) {
  transition: transform 0.25s var(--ease), box-shadow 0.25s var(--ease), color 0.25s var(--ease);
}
.lab :is(.intro-cta, .hd-cta):hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 24px -12px rgba(7, 8, 15, 0.45);
}
.lab :is(.intro-cta, .hd-cta):active { transform: translateY(0); box-shadow: none; }

/* status (manual v2): quadrado menta cheio, nunca bolinha */
.lab .pulso {
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 1px;
  background: var(--lab-sinal);
}
@media (prefers-reduced-motion: reduce) {
  .lab :is(.intro-cta, .hd-cta):hover { transform: none; }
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

/* Barra de preço (molde Human): pílula prata fixa no pé, a oferta inteira. */
.ins-barra {
  position: fixed; z-index: 40; left: 50%; bottom: max(0.75rem, env(safe-area-inset-bottom));
  display: grid; grid-template-columns: auto auto auto; align-items: center; gap: 1.75rem;
  width: max-content; max-width: calc(100% - 1.5rem); padding: 0.75rem 0.75rem 0.75rem 2rem;
  border-radius: 999px; color: #030507;
  background: linear-gradient(115deg, #F1F3F5 15%, #7895B0 58%, #CBD8E4 85%);
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.55), 0 1.5rem 3rem rgb(0 0 0 / 0.5);
  transform: translateX(-50%);
  transition: transform 0.4s var(--c-ease), opacity 0.4s var(--c-ease);
}
.ins-barra.is-oculto { opacity: 0; transform: translate(-50%, 1.5rem); pointer-events: none; }
.ib-selo { display: inline-flex; align-items: center; gap: 0.5rem; white-space: nowrap; font-size: 11px; font-weight: 500; line-height: 1; letter-spacing: 0.1em; text-transform: uppercase; }
.ib-pulso { position: relative; width: 0.5rem; height: 0.5rem; border-radius: 50%; background: #9ED9C3; }
.ib-oferta { display: grid; grid-template-columns: auto auto; align-items: center; gap: 0.375rem 0.625rem; padding-left: 1.75rem; border-left: 1px solid rgb(3 5 7 / 0.16); white-space: nowrap; line-height: 1; }
.ib-off { justify-self: start; padding: 0.3125rem 0.6875rem; border-radius: 999px; background: #030507; color: #fff; font-size: 11px; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase; }
.ib-ancora { position: relative; font-size: 1rem; color: rgb(3 5 7 / 0.58); text-decoration: none; }
.ib-ancora::after { content: ''; position: absolute; top: 52%; left: -0.12em; right: -0.12em; height: max(2px, 0.07em); border-radius: 999px; background: currentColor; }
.ib-valor { font-size: 1.75rem; font-weight: 400; letter-spacing: -0.03em; }
.ib-avista { align-self: end; padding-bottom: 0.3em; font-size: 0.875rem; color: rgb(3 5 7 / 0.72); }
.ib-botao { display: inline-flex; align-items: center; height: 3rem; padding-inline: 1.5rem; border-radius: 999px; background: #030507; color: #fff; white-space: nowrap; font-size: 11px; font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase; transition: background-color 0.2s var(--c-ease); }
.ib-botao:hover { background: #1C2546; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.ib-creditos { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.5rem 1.5rem; padding: 1.5rem calc((100% - min(100% - 2 * var(--c-folga), 72rem)) / 2) calc(1.5rem + 6.25rem); background: #06101A; color: #A0ACBB; font-size: 11px; line-height: 1.5; letter-spacing: 0.02em; text-transform: uppercase; }
@media (prefers-reduced-motion: no-preference) {
  .ib-pulso::after { content: ''; position: absolute; inset: 0; border-radius: 50%; background: #030507; background: #9ED9C3; animation: ib-pulso 1.6s var(--c-ease) infinite; }
}
@keyframes ib-pulso { from { opacity: 0.55; transform: scale(1); } to { opacity: 0; transform: scale(2.8); } }
@media (min-width: 900px) and (max-width: 1023px) { .ib-ancora, .ib-avista { display: none; } }
@media (max-width: 899px) {
  .ins-barra { grid-template-columns: 1fr auto; grid-template-areas: 'selo selo' 'oferta botao'; gap: 0.5rem 0.75rem; width: calc(100% - 1rem); max-width: none; padding: 0.625rem 0.625rem 0.625rem 1rem; border-radius: var(--c-raio); }
  .ib-selo { grid-area: selo; }
  .ib-oferta { grid-area: oferta; display: flex; align-items: center; gap: 0.5rem; padding-left: 0; border-left: 0; }
  .ib-off { padding: 0.25rem 0.5rem; font-size: 0.625rem; }
  .ib-ancora, .ib-avista { display: none; }
  .ib-valor { font-size: 1.25rem; }
  .ib-botao { grid-area: botao; height: 2.5rem; padding-inline: 1rem; }
  .ib-creditos { padding-bottom: calc(1.5rem + 6.5rem); }
}
@media (max-width: 379px) {
  .ins-barra { column-gap: 0.5rem; padding-left: 0.75rem; }
  .ib-off { padding-inline: 0.375rem; letter-spacing: 0.06em; }
  .ib-valor { font-size: 1.125rem; }
  .ib-botao { padding-inline: 0.75rem; letter-spacing: 0.04em; }
}

.lab-pular {
  position: fixed;
  z-index: 100;
  top: 0.6rem;
  left: 0.6rem;
  padding: 0.7rem 1rem;
  border-radius: 6px;
  background: #07080F;
  color: #F3F0EE;
  font-weight: 500;
  transform: translateY(-200%);
}
.lab-pular:focus { transform: none; }
.lab main:focus { outline: none; }

/* ===== Casa (07/12/2026): o molde da Human, seção por seção. Medidas
   tiradas da página deles; o código é nosso. Tudo preso a .lab. ===== */
.lab {
  --c-folga: clamp(1.25rem, 3.34vw, 3rem);
  --c-larga: min(100% - 2 * var(--c-folga), 84rem);
  --c-texto: min(100% - 2 * var(--c-folga), 72rem);
  --c-sec: clamp(4rem, 7vw, 6.5rem);
  --c-tit: clamp(2rem, 1.25rem + 2.75vw, 4rem);
  --c-raio: 1.25rem;
  --c-ease: cubic-bezier(0.16, 1, 0.3, 1);
  --c-gelo: #D4E1E7;
  --c-menta: #B4E8D6;
  --c-suave: #A9B2BE;
  --c-noite: #030507;
  --c-prata: linear-gradient(115deg, #F1F2EF 15%, #8CAABD 60%, #D4E1E7 90%);
  --c-prata-viva: linear-gradient(115deg, #F1F2EF 12%, #D3CDF3 46%, #BCD9EE 78%, #F1F2EF 98%);
  --c-grao: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
.lab .c-tit { font-size: var(--c-tit); font-weight: 400; line-height: 1.02; letter-spacing: -0.045em; text-wrap: balance; }
.lab .c-prata { padding-block: 0.06em; background: var(--c-prata); -webkit-background-clip: text; background-clip: text; color: transparent; }
.lab .c-prata-viva { padding-block: 0.06em; background: var(--c-prata-viva); -webkit-background-clip: text; background-clip: text; color: transparent; }
.lab .c-rot { font-size: 11px; line-height: 1.5; letter-spacing: 0.02em; font-weight: 500; text-transform: uppercase; color: #A5B0BD; }
.lab .c-pilula {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  width: fit-content;
  padding: 8px 15px;
  border-radius: 999px;
  background: rgb(255 255 255 / 0.14);
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.26);
  backdrop-filter: blur(10px);
  font-size: 11px;
  line-height: 1.2;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #fff;
}
.lab .c-pilula::before { content: ''; flex: none; width: 6px; height: 6px; border-radius: 999px; background: var(--c-menta); box-shadow: 0 0 8px var(--c-menta); }
.lab .c-pilula.sem-ponto::before { display: none; }
/* o símbolo de vidro pequeno, no meio da frase */
.lab .c-glifo { display: inline-block; width: 1.2em; height: 1.2em; margin-inline: 0.15em; vertical-align: -0.28em; mix-blend-mode: screen; mask-image: radial-gradient(#000 36%, transparent 62%); }
.lab .c-sec { padding-block: var(--c-sec); background: var(--c-noite); color: #F1F2EF; position: relative; }
/* o botão gelo da Human, com o brilho azul embaixo */
.lab .c-botao {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 3.375rem;
  padding: 0 1.75rem;
  border-radius: 999px;
  background: #A9C8D8;
  color: #0A0F16;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.45), 0 0.75rem 2rem -0.75rem rgb(63 119 238 / 0.55);
  transition: transform 0.3s var(--c-ease), box-shadow 0.3s var(--c-ease), background-color 0.3s var(--c-ease);
}
.lab .c-botao:hover { transform: translateY(-2px); background: #BBD5E2; box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.55), 0 1rem 2.4rem -0.75rem rgb(63 119 238 / 0.75); }
.lab .c-botao:active { transform: none; }
/* o botão de vidro escuro (o "usar meu cashback" da Human) */
.lab .c-botao.vidro { background: rgb(255 255 255 / 0.06); color: #fff; box-shadow: inset 0 0 0 1px rgb(212 225 231 / 0.3), inset 0 1px 0 rgb(255 255 255 / 0.12); }
.lab .c-botao.vidro:hover { background: rgb(255 255 255 / 0.12); }
/* marcação de conteúdo que falta (depoimento, logo, número): fica à vista
   de propósito, para ninguém publicar achando que é real */
.lab .c-falta { font-family: var(--font-mono); font-size: 0.75rem; letter-spacing: 0; color: #F6ED99; }
@media (prefers-reduced-motion: reduce) {
  .lab .c-botao:hover { transform: none; }
}
</style>
