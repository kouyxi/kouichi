<script setup lang="ts">
// Rodapé v3 (07/12/2026, manual v2): noite, o mapa da página, o contato e o
// nome na largura da tela, cortado no pé. Saíram as tangerinas com física
// (matter-js): eram a mikan, que não é mais a marca. Fica a assinatura,
// "Veja antes. Pague depois.", que o manual põe no rodapé.
//
// Rodapé v2 (27/11/2026): o mapa da página (no celular o menu só tem dois
// links), o WhatsApp escrito e a página de privacidade (o site usa Clarity
// e Google Analytics; a LGPD pede dizer isso).
import { email, cidade, nomeCompleto, waLink, whatsappDisplay } from '~/data/contato'

const mapa = [
  { label: 'Site novo', href: '#servicos' },
  { label: 'Site invadido', href: '#site-invadido' },
  { label: 'Trabalhos', href: '#trabalhos' },
  { label: 'Como funciona', href: '#processo' },
  { label: 'Quem faz', href: '#sobre' },
  { label: 'Dúvidas', href: '#faq' }
]
const whatsapp = waLink('Oi, Kouichi! Vi seu site. Meu negócio é ')

const ano = new Date().getFullYear()
</script>

<template>
  <footer class="pe cap-folha">
    <div class="pe-topo">
      <div class="pe-assina">
        <KSimbolo class="pe-simbolo" aria-hidden="true" />
        <p>Veja antes. Pague depois.</p>
      </div>
      <!-- Etiqueta: quem fez, onde, quando. O mesmo nome do Pix e da conversa. -->
      <dl class="pe-tag">
        <div><dt>feito por</dt><dd>{{ nomeCompleto }}</dd></div>
        <div><dt>em</dt><dd>{{ cidade }}</dd></div>
        <div><dt>ano</dt><dd>{{ ano }}</dd></div>
      </dl>
      <nav class="pe-col" aria-label="Seções da página">
        <p class="pe-col-t">nesta página</p>
        <a v-for="l in mapa" :key="l.href" :href="l.href">{{ l.label }}</a>
      </nav>
      <div class="pe-col">
        <p class="pe-col-t">contato</p>
        <a :href="whatsapp" target="_blank" rel="noopener" data-track="wa_rodape">WhatsApp {{ whatsappDisplay }}</a>
        <a :href="`mailto:${email}`">{{ email }}</a>
        <NuxtLink to="/privacidade">Privacidade</NuxtLink>
        <a href="#topo" class="pe-topo-link">Voltar ao topo ↑</a>
      </div>
    </div>

    <!-- o nome na largura da tela, cortado no pé: a página termina dentro dele -->
    <KNome class="pe-marca" aria-hidden="true" />
  </footer>
</template>

<style scoped>
.pe {
  position: relative;
  overflow: clip;
  display: flex;
  flex-direction: column;
  gap: clamp(5rem, 14vh, 9rem);
  padding: var(--sec) var(--lab-edge) 0;
  background: radial-gradient(56rem 28rem at 14% 38%, rgb(169 200 216 / 0.18), transparent 70%), var(--lab-bg);
  color: var(--lab-fg);
}

.pe-topo {
  width: 100%;
  max-width: var(--lab-wrap);
  margin-inline: auto;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--sp-4);
  font-size: var(--t-xs);
}
.pe-assina { display: grid; gap: var(--sp-2); justify-items: start; }
.pe-simbolo { width: 2.25rem; height: auto; }
.pe-assina p { font-size: var(--t-h3); line-height: 1.15; letter-spacing: -0.02em; }
.pe-tag { margin: 0; color: var(--lab-dim); }
.pe-tag > div { display: flex; gap: 1rem; padding-block: 0.2rem; }
.pe-tag dt { flex: none; width: 5.5rem; margin: 0; font-family: var(--font-mono); font-size: 0.8125rem; }
.pe-tag dd { margin: 0; color: var(--lab-fg); }
/* o espaço entre os links é área de toque (27/11/2026): com gap eles
   tinham 18 px de altura, abaixo dos 24 px que o dedo precisa */
.pe-col { display: grid; gap: 0; align-content: start; font-size: var(--t-s); }
.pe-col-t { margin-bottom: 0.3rem; font-family: var(--font-mono); font-size: 0.8125rem; color: var(--lab-dim); }
.pe-col a { justify-self: start; padding-block: 0.4rem; transition: color 0.3s var(--ease); }
.pe-col a:hover { color: var(--lab-accent-txt); }
.pe-topo-link { margin-top: 0.4rem; }
@media (min-width: 900px) {
  .pe-topo { display: grid; grid-template-columns: minmax(0, 1fr) auto auto auto; column-gap: clamp(3rem, 6vw, 6rem); }
}

.pe-marca {
  display: block;
  width: 100%;
  max-width: var(--lab-wrap);
  height: auto;
  margin: 0 auto;
  transform: translateY(6%);
}
</style>
