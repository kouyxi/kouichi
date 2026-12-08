<script setup lang="ts">
// Perguntas (molde: "Antes de fazer parte" da Human). Mesma fonte do JSON-LD.
import { faqs, faqTexto } from '~/data/faqs'
</script>

<template>
  <section id="faq" class="dv" aria-labelledby="dv-h">
    <div class="dv-col">
      <p class="dv-rot">Perguntas frequentes</p>
      <h2 id="dv-h" class="dv-tit">Antes da sua prévia</h2>
      <div class="dv-lista">
        <details v-for="f in faqs" :key="f.id">
          <summary><span>{{ f.q }}</span><i aria-hidden="true" /></summary>
          <p>{{ faqTexto(f) }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
.dv { padding: clamp(4rem, 7vw, 6.5rem) var(--c-folga) calc(clamp(4rem, 7vw, 6.5rem) / 2); background: var(--c-noite); color: #F1F2EF; }
.dv-col { max-width: 48rem; margin-inline: auto; }
.dv-rot { font-size: 11px; font-weight: 500; line-height: 1.5; letter-spacing: 0.02em; text-transform: uppercase; color: #A5B0BD; }
.dv-tit { margin-top: 1.25rem; font-size: clamp(1.875rem, 2.9vw, 2.625rem); font-weight: 400; line-height: 1.1; letter-spacing: -0.025em; text-wrap: balance; }
.dv-lista { margin-top: 2.5rem; border-block: 1px solid rgb(255 255 255 / 0.12); }
.dv-lista details + details { border-top: 1px solid rgb(255 255 255 / 0.12); }
summary { display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; padding-block: 1.5rem; cursor: pointer; list-style: none; }
summary::-webkit-details-marker { display: none; }
summary span { font-size: 1rem; line-height: 1.555; text-wrap: balance; }
summary i { position: relative; flex: none; width: 1rem; height: 1rem; transition: transform 0.3s var(--c-ease); }
summary i::before, summary i::after { content: ''; position: absolute; inset: calc(50% - 0.5px) 0 auto; height: 1px; background: #A5B0BD; }
summary i::after { transform: rotate(90deg); }
details[open] summary i { transform: rotate(45deg); }
details p { max-width: 40rem; padding-bottom: 1.5rem; font-size: 0.9375rem; line-height: 1.6; color: #A5B0BD; }
summary:focus-visible { outline: 2px solid var(--c-gelo); outline-offset: 4px; }
@media (max-width: 767px) {
  .dv { padding-block: 4rem 2rem; }
}
@media (prefers-reduced-motion: reduce) { summary i { transition: none; } }
</style>
