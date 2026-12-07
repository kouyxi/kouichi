<script setup lang="ts">
import { waLink } from '~/data/contato'

// Barra fixa em papel, a mesma cor do topo (v1, 27/11/2026): é a borda do
// "cartão" que acompanha a pessoa pelo miolo escuro. Os dois serviços
// aparecem aqui porque é o único lugar que existe em toda a página, e o
// dono de site invadido chega procurando exatamente essa palavra.
// `alvo`: o bloco que, cruzando o meio da tela, marca o link como atual.
// "Site novo" leva ao começo da seção, mas acende pelo bloco dele, senão
// acenderia junto com o "Site invadido", que mora na mesma seção.
const links = [
  // na ordem da página desde a home B (07/12/2026)
  { label: 'Trabalhos', href: '#trabalhos', alvo: 'trabalhos', so: 'desktop' },
  { label: 'Como funciona', href: '#previa', alvo: 'previa', so: 'desktop' },
  { label: 'Site novo', href: '#servicos', alvo: 'site-novo', so: 'largo' },
  { label: 'Site invadido', href: '#site-invadido', alvo: 'site-invadido' },
  { label: 'Dúvidas', href: '#faq', alvo: 'faq', so: 'desktop' }
]

// Onde você está (27/11/2026): o link da seção no meio da tela fica marcado.
// No computador os dois serviços ficam lado a lado e acendem juntos, que é
// o que está na tela. IntersectionObserver, sem ouvinte de rolagem.
const atuais = ref<Set<string>>(new Set())
onMounted(() => {
  const io = new IntersectionObserver(
    (entries) => {
      const novo = new Set(atuais.value)
      entries.forEach((e) => (e.isIntersecting ? novo.add(e.target.id) : novo.delete(e.target.id)))
      atuais.value = novo
    },
    { rootMargin: '-45% 0px -50% 0px' }
  )
  links.forEach((l) => {
    const el = document.getElementById(l.alvo)
    if (el) io.observe(el)
  })
  // flutuante: some a borda do topo e a barra vira uma pílula quando o
  // rótulo "agenda aberta" passa por baixo dela
  const rot = document.querySelector('.intro-rot')
  const ioFlut = new IntersectionObserver(([e]) => {
    flut.value = !!e && !e.isIntersecting && e.boundingClientRect.top < 100
  }, { rootMargin: '-72px 0px 0px 0px' })
  if (rot) ioFlut.observe(rot)
  const ctaTopo = document.querySelector('.intro-cta')
  const ioCta = new IntersectionObserver(([e]) => {
    // só enche depois que o botão do topo sumiu por cima, não antes de aparecer
    cheio.value = !!e && !e.isIntersecting && e.boundingClientRect.top < 0
  })
  if (ctaTopo) ioCta.observe(ctaTopo)
  onBeforeUnmount(() => { io.disconnect(); ioCta.disconnect(); ioFlut.disconnect() })
})
// 27/11/2026: o botão vende a mesma coisa que o topo, a prévia grátis, com a
// mesma mensagem. "Orçamento" soava compromisso e preço; o primeiro sim
// pequeno puxa o maior.
const whatsapp = waLink('Oi, Kouichi! Quero a prévia do meu site. Meu negócio é ')

// O botão nasce em contorno, para não repetir o botão do topo, e enche
// quando o botão do topo sai da tela: daí em diante ele é a única chamada à vista.
const cheio = ref(false)
const flut = ref(false)
</script>

<template>
  <header class="hd noite" :class="{ 'e-flut': flut }">
   <div class="hd-in">
    <a href="#topo" class="hd-logo" aria-label="Kouichi, início">
      <!-- manual v2: no site vai o nome, sempre o desenho, nunca digitado -->
      <KNome class="hd-nome" aria-hidden="true" />
    </a>

    <nav class="hd-nav" aria-label="Seções">
      <a
        v-for="l in links"
        :key="l.href"
        :href="l.href"
        :class="{ 'so-desktop': l.so === 'desktop', 'so-largo': l.so === 'largo', 'e-atual': atuais.has(l.alvo) }"
        :aria-current="atuais.has(l.alvo) ? 'location' : undefined"
      >{{ l.label }}</a>
    </nav>

    <div class="hd-acao">
      <!-- quem vai mandar mensagem quer saber se alguém responde -->
      <span class="hd-resp">Respondo no mesmo dia</span>
      <a
        :href="whatsapp"
        target="_blank"
        rel="noopener"
        data-track="wa_header"
        class="hd-cta"
        :class="{ 'e-cheio': cheio }"
        aria-label="Ver minha prévia no WhatsApp"
      >
        <span class="so-desktop">Ver minha prévia</span>
        <span class="so-cel">Prévia</span>
      </a>
    </div>
   </div>
  </header>
</template>

<style scoped>
/* Header v4 (07/12/2026, pedido dele): no topo, sem fundo e sem borda, em
   cima do hero; rolando, vira uma pílula flutuante. Fixo, fora do fluxo:
   o topo da página começa no zero e já conta com a altura dele. */
.hd {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 60;
  padding: 0 var(--lab-edge);
  /* Papel translúcido com desfoque (27/11/2026): passando pelos capítulos
     laranja e verde, a barra pega um tom da cor de baixo. 84% de papel é o
     mínimo para o texto apagado manter 4,5:1 em cima do verde. */
  /* 27/11 (desempenho): sem desfoque. O blur refazia a cada quadro da
     rolagem a imagem de tudo que passava por baixo, inclusive os cartões 3D
     do topo. Papel quase opaco no lugar. */
  /* manual v2: barra noite, a mesma cor do topo e da barra do navegador */
  background: transparent;
  color: var(--lab-fg);
  font-family: var(--font-papel);
}
.hd-in {
  max-width: var(--lab-wrap);
  margin: 0 auto;
  min-height: 3.75rem;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  border-radius: 14px;
  transition: margin 0.4s var(--ease), padding 0.4s var(--ease), background-color 0.4s var(--ease), box-shadow 0.4s var(--ease), min-height 0.4s var(--ease);
}
/* a pílula de vidro fumê (07/12/2026). O vidro claro (azul a 40%) sumia o
   texto em cima dos prints claros das demos; noite a 85% segura 4,5:1 até
   sobre branco e ainda deixa passar um pouco da cor de baixo. O desfoque
   fica só na pílula, pequena; em 27/11 era a barra inteira, e pesava. */
.hd.e-flut .hd-in {
  margin-top: 0.75rem;
  min-height: 3.5rem;
  padding: 0 0.4rem 0 1.25rem;
  background-color: rgb(17 20 34 / 0.85);
  -webkit-backdrop-filter: blur(20px) saturate(160%);
  backdrop-filter: blur(20px) saturate(160%);
  box-shadow: inset 0 1px 0 rgb(243 240 238 / 0.12), inset 0 0 0 1px rgb(243 240 238 / 0.07), 0 16px 40px -16px rgb(0 0 0 / 0.7);
}
/* sem desfoque, o vidro vira noite quase opaco: o texto não pode sumir */
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .hd.e-flut .hd-in { background-color: #1A1F2E; }
}
@media (max-width: 959px) {
  .hd.e-flut { padding: 0 0.6rem; }
  .hd.e-flut .hd-in { margin-top: 0.5rem; padding-left: 1rem; }
}
.hd-logo {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-weight: 500;
  font-size: 1.15rem;
  letter-spacing: -0.02em;
  white-space: nowrap;
}
/* nome com pelo menos 56 px de largura (manual); aqui ~92 */
.hd-nome { height: 1.25rem; width: auto; }

.hd-nav { display: flex; gap: clamp(0.9rem, 2.5vw, 1.6rem); font-size: 0.92rem; }
.hd-nav a { white-space: nowrap; color: var(--lab-dim); padding-block: 0.25rem; border-bottom: 1px solid transparent; transition: color 0.25s var(--ease), border-color 0.25s var(--ease); }
.hd-nav a:hover { color: var(--lab-fg); border-color: currentColor; }
/* a seção atual: tinta cheia e o filete gelo */
.hd-nav a.e-atual { color: var(--lab-fg); border-color: var(--lab-accent); }

.hd-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
  padding: 0.6rem 1rem;
  border: 1px solid var(--lab-fg);
  border-radius: 8px;
  background: transparent;
  color: var(--lab-fg);
  font-weight: 500;
  font-size: 0.9375rem;
  white-space: nowrap;
}
.hd-cta {
  transition: background-color 0.35s var(--ease), border-color 0.35s var(--ease), color 0.35s var(--ease), transform 0.25s var(--ease), box-shadow 0.25s var(--ease);
}
.hd-cta:hover { background: var(--lab-fg); color: var(--lab-bg); }
/* cheio: o mesmo botão do topo, agora a única chamada na tela */
.hd-cta.e-cheio { background: var(--lab-act); border-color: var(--lab-act); color: var(--lab-act-ink); }
.hd-cta.e-cheio:hover { background: var(--lab-act-hover); border-color: var(--lab-act-hover); color: var(--lab-act-ink); }

.hd-acao { display: flex; align-items: center; gap: 1rem; }
.hd-resp { display: none; font-size: 0.8rem; color: var(--lab-dim); white-space: nowrap; }
@media (min-width: 1180px) { .hd-resp { display: inline; } }

/* Até 960px ficam a marca, os dois serviços e o ícone (cabe em 360px). A
   barra completa, com os cinco links e o botão escrito, precisa de ~900px:
   abaixo disso os links quebravam em duas linhas. */
@media (max-width: 959px) {
  .so-desktop { display: none; }
  .hd-in { gap: 0.75rem; }
  .hd-nav { font-size: 0.85rem; }
  /* círculo de 44px, o alvo de toque recomendado */
  /* 27/11/2026: o ícone sozinho não dizia o que o botão faz; ganhou "Prévia" */
  .hd-cta { padding: 0.6rem 0.85rem; min-width: 2.75rem; justify-content: center; gap: 0.4rem; }
}
.so-cel { display: none; }
@media (max-width: 959px) { .so-cel { display: inline; } }
/* para caber o rótulo, abaixo de 560px sai "Site novo": o topo já é ele, e
   "Site invadido" fica como a porta de quem chega com o site invadido */
@media (max-width: 559px) { .so-largo { display: none; } }
/* 360-400px: com "Site novo" (mais longo que o antigo "Sites") a linha
   passava 9px da borda; aperta os vãos, não a letra */
@media (max-width: 400px) {
  .hd-in { gap: 0.5rem; }
  .hd-nav { gap: 0.7rem; }
  .hd-logo { gap: 0.35rem; }
}
</style>
