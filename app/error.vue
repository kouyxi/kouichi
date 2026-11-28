<script setup lang="ts">
// Página de erro (28/11/2026). No site estático, o Nuxt gera o 404.html a
// partir dela, e o Cloudflare Pages mostra esse arquivo para qualquer endereço
// que não existe. Antes era a tela padrão do Nuxt, em inglês e sem marca.
import type { NuxtError } from '#app'
import { waLink } from '~/data/contato'

const props = defineProps<{ error: NuxtError }>()
const naoAchou = computed(() => (props.error?.statusCode ?? 404) === 404)

const titulo = computed(() => (naoAchou.value ? 'Essa página não existe.' : 'Algo deu errado aqui.'))
const texto = computed(() =>
  naoAchou.value
    ? 'O link pode estar errado ou a página mudou de lugar. O resto do site continua no mesmo endereço.'
    : 'Foi um problema do meu lado, não seu. Tente de novo em instantes, ou me chama que eu resolvo.'
)
const whatsapp = waLink('Oi, Kouichi! Caí numa página de erro no seu site. ')

useHead({
  title: computed(() => `${naoAchou.value ? 'Página não encontrada' : 'Erro'} | Kouichi`),
  htmlAttrs: { lang: 'pt-BR' },
  meta: [{ name: 'robots', content: 'noindex' }]
})

function voltar() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <div class="er">
    <header class="er-topo">
      <a href="/" class="er-logo" aria-label="Kouichi, início" @click.prevent="voltar">
        <MikanMark class="er-mark" />
        <span>Kouichi</span>
      </a>
    </header>

    <main class="er-corpo">
      <img class="er-mikan" src="/img/mikan/pensando-320.webp" alt="" width="320" height="320" />
      <p class="er-codigo">Erro {{ error?.statusCode ?? 404 }}</p>
      <h1 class="er-titulo">{{ titulo }}</h1>
      <p class="er-texto">{{ texto }}</p>
      <div class="er-acoes">
        <a href="/" class="er-btn" @click.prevent="voltar">Voltar para o início</a>
        <a :href="whatsapp" target="_blank" rel="noopener" class="er-link" data-track="wa_erro">Me chama no WhatsApp →</a>
      </div>
    </main>
  </div>
</template>

<style scoped>
.er {
  --bg: #F3F3F1;
  --tinta: #121212;
  --dim: rgba(18, 18, 18, 0.72);
  min-height: 100dvh;
  display: grid;
  grid-template-rows: auto 1fr;
  background: var(--bg);
  color: var(--tinta);
  font-family: 'Geist', system-ui, sans-serif;
}
.er-topo { padding: 1rem clamp(1.15rem, 4vw, 3.5rem); border-bottom: 1px solid rgba(18, 18, 18, 0.08); }
.er-logo { display: inline-flex; align-items: center; gap: 0.45rem; min-height: 2.75rem; color: inherit; font-weight: 500; text-decoration: none; }
.er-mark { width: 1.5rem; height: 1.5rem; }
.er-corpo {
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 0.9rem;
  padding: 2.5rem clamp(1.15rem, 4vw, 3.5rem) 4rem;
  text-align: center;
}
.er-mikan { width: clamp(8rem, 22vw, 11rem); height: auto; }
.er-codigo { margin: 0.5rem 0 0; font-size: 0.875rem; font-weight: 500; color: #C2501B; letter-spacing: 0.02em; }
.er-titulo {
  margin: 0;
  max-width: 16ch;
  font-family: 'Young Serif', Georgia, serif;
  font-weight: 400;
  font-size: clamp(2.2rem, 6vw, 3.75rem);
  line-height: 1.05;
  letter-spacing: -0.02em;
  text-wrap: balance;
}
.er-texto { margin: 0; max-width: 42ch; font-size: 1.0625rem; line-height: 1.55; color: var(--dim); text-wrap: pretty; }
.er-acoes { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 0.75rem 1.5rem; margin-top: 0.8rem; }
.er-btn {
  display: inline-flex;
  align-items: center;
  min-height: 3rem;
  padding: 0 1.3rem;
  border-radius: 6px;
  background: #C2501B;
  color: #FFFFFF;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 0.2s ease-out;
}
.er-btn:hover { background: #A9441A; }
.er-link {
  padding-block: 0.6rem;
  color: var(--tinta);
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: #E8631F;
  text-decoration-thickness: 1.5px;
  text-underline-offset: 0.2em;
}
.er-link:hover { color: #A9441A; }
.er-btn:focus-visible, .er-link:focus-visible, .er-logo:focus-visible { outline: 2px solid #C2501B; outline-offset: 3px; }
</style>

<style>
/* sem margem do navegador e com o papel no fundo, também ao puxar a página */
body:has(.er) { margin: 0; background: #F3F3F1; }
</style>
