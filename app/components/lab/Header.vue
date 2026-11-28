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
  { label: 'Site novo', href: '#servicos', alvo: 'site-novo', so: 'largo' },
  { label: 'Site invadido', href: '#site-invadido', alvo: 'site-invadido' },
  // Trabalhos entrou no lugar de Quem faz (27/11/2026): as demos são a
  // prova que o cliente procura; Quem faz continua na página.
  { label: 'Trabalhos', href: '#trabalhos', alvo: 'trabalhos', so: 'desktop' },
  { label: 'Como funciona', href: '#processo', alvo: 'processo', so: 'desktop' },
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
  const ctaTopo = document.querySelector('.intro-cta')
  const ioCta = new IntersectionObserver(([e]) => {
    // só enche depois que o botão do topo sumiu por cima, não antes de aparecer
    cheio.value = !!e && !e.isIntersecting && e.boundingClientRect.top < 0
  })
  if (ctaTopo) ioCta.observe(ctaTopo)
  onBeforeUnmount(() => { io.disconnect(); ioCta.disconnect() })
})
// 27/11/2026: o botão vende a mesma coisa que o topo, a prévia grátis, com a
// mesma mensagem. "Orçamento" soava compromisso e preço; o primeiro sim
// pequeno puxa o maior.
const whatsapp = waLink('Oi, Kouichi! Quero a prévia do meu site. Meu negócio é ')

// O botão nasce em contorno, para não brigar com o laranja do topo, e enche
// quando o botão do topo sai da tela: daí em diante ele é a única chamada à vista.
const cheio = ref(false)
// a mikan da logo dá um pulo quando a pessoa volta ao topo por ela
const pulo = ref(false)
function voltarTopo() {
  pulo.value = false
  requestAnimationFrame(() => { pulo.value = true })
}
</script>

<template>
  <header class="hd papel">
   <div class="hd-in">
    <a href="#topo" class="hd-logo" aria-label="Kouichi, início" @click="voltarTopo">
      <MikanMark class="hd-mark" :class="{ 'e-pulo': pulo }" @animationend="pulo = false" />
      <span>Kouichi</span>
      <!-- o nome em katakana: etiqueta, não tradução; fonte do sistema,
           que já tem kana em qualquer celular -->
      <span class="kana" lang="ja" aria-hidden="true">コウイチ</span>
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
        aria-label="Pedir minha prévia no WhatsApp"
      >
        <WaIcon :size="18" />
        <span class="so-desktop">Pedir minha prévia</span>
        <span class="so-cel">Prévia</span>
      </a>
    </div>
   </div>
   <!-- quanto da página já foi lida: o índice de capítulos do celular, onde
        a mikan não cabe -->
   <span class="hd-prog" aria-hidden="true" />
  </header>
</template>

<style scoped>
.hd {
  position: sticky;
  top: 0;
  z-index: 60;
  padding: 0 var(--lab-edge);
  /* Papel translúcido com desfoque (27/11/2026): passando pelos capítulos
     laranja e verde, a barra pega um tom da cor de baixo. 84% de papel é o
     mínimo para o texto apagado manter 4,5:1 em cima do verde. */
  /* 27/11 (desempenho): sem desfoque. O blur refazia a cada quadro da
     rolagem a imagem de tudo que passava por baixo, inclusive os cartões 3D
     do topo. Papel quase opaco no lugar. */
  background: rgba(243, 243, 241, 0.97);
  color: var(--lab-fg);
  border-bottom: 1px solid var(--lab-line);
  font-family: var(--font-papel);
}
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .hd { background: var(--lab-bg); }
}
.hd-in {
  max-width: var(--lab-wrap);
  margin-inline: auto;
  min-height: 3.75rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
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
.hd-logo .kana { margin-left: 0.15rem; }
.hd-mark { width: 1.9rem; height: 1.9rem; --clay: var(--lab-accent); }

.hd-nav { display: flex; gap: clamp(0.9rem, 2.5vw, 1.6rem); font-size: 0.92rem; }
.hd-nav a { white-space: nowrap; color: var(--lab-dim); padding-block: 0.25rem; border-bottom: 1px solid transparent; transition: color 0.25s var(--ease), border-color 0.25s var(--ease); }
.hd-nav a:hover { color: var(--lab-fg); border-color: currentColor; }
/* a seção atual: tinta cheia e o filete laranja da marca */
.hd-nav a.e-atual { color: var(--lab-fg); border-color: var(--lab-accent); }

.hd-prog {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  background: var(--lab-accent);
  transform-origin: left;
  transform: scaleX(0);
}
/* Preenche com a rolagem da página, no compositor. Antes era um ouvinte de
   scroll que redesenhava a barra inteira pelo Vue a cada quadro. Sem
   suporte, a linha simplesmente não aparece. */
@supports (animation-timeline: scroll()) {
  .hd-prog { animation: hdProg linear both; animation-timeline: scroll(root); }
}
@keyframes hdProg { to { transform: scaleX(1); } }
/* No computador o progresso já aparece no índice de gomos e no link marcado;
   a barra era o terceiro indicador da mesma coisa (27/11/2026). Fica só no
   celular, onde o índice não aparece. Mesmo corte do índice: 860px. */
@media (min-width: 861px) { .hd-prog { display: none; } }
.hd-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
  padding: 0.6rem 1rem;
  border: 1px solid var(--lab-fg);
  border-radius: 6px;
  background: transparent;
  color: var(--lab-fg);
  font-weight: 500;
  font-size: 0.9rem;
  white-space: nowrap;
}
.hd-cta {
  transition: background-color 0.35s var(--ease), border-color 0.35s var(--ease), color 0.35s var(--ease), transform 0.25s var(--ease), box-shadow 0.25s var(--ease);
}
.hd-cta:hover { background: var(--lab-fg); color: var(--lab-bg); }
/* cheio: o mesmo botão do topo, agora a única chamada na tela */
.hd-cta.e-cheio { background: #C2501B; border-color: #C2501B; color: #FFFFFF; }
.hd-cta.e-cheio:hover { background: #A9441A; border-color: #A9441A; color: #FFFFFF; }

.hd-acao { display: flex; align-items: center; gap: 1rem; }
.hd-resp { display: none; font-size: 0.8rem; color: var(--lab-dim); white-space: nowrap; }
@media (min-width: 1180px) { .hd-resp { display: inline; } }

/* a mikan da logo: balança no hover, pula ao voltar ao topo */
.hd-mark { transform-origin: 50% 85%; }
@media (prefers-reduced-motion: no-preference) {
  .hd-logo:hover .hd-mark { animation: hdBalanca 0.7s var(--ease); }
  .hd-mark.e-pulo { animation: hdPulo 0.6s cubic-bezier(0.3, 0.7, 0.4, 1.4); }
}
@keyframes hdBalanca {
  0%, 100% { transform: rotate(0); }
  25% { transform: rotate(-12deg); }
  55% { transform: rotate(9deg); }
  80% { transform: rotate(-4deg); }
}
@keyframes hdPulo {
  0% { transform: translateY(0) scale(1, 1); }
  20% { transform: translateY(0) scale(1.12, 0.86); }
  50% { transform: translateY(-7px) scale(0.94, 1.08); }
  80% { transform: translateY(0) scale(1.06, 0.94); }
  100% { transform: translateY(0) scale(1, 1); }
}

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
/* Celular em pé: com o katakana a linha só cabe a partir de 413px, e antes
   ele quebrava em duas. Nessa largura ele fica só na etiqueta do rodapé. */
@media (max-width: 479px) {
  .hd-logo .kana { display: none; }
}
/* 360-400px: com "Site novo" (mais longo que o antigo "Sites") a linha
   passava 9px da borda; aperta os vãos, não a letra */
@media (max-width: 400px) {
  .hd-in { gap: 0.5rem; }
  .hd-nav { gap: 0.7rem; }
  .hd-logo { gap: 0.35rem; }
}
</style>
