<script setup lang="ts">
// Topo por nicho (28/11/2026): kouichi.com.br/dentista abre a mesma home com o
// exemplo do nicho já escolhido no topo, para mandar ao lead daquele ramo.
// A home (/) continua com o pet shop. Com ?nome=, o nome do lead já vem
// digitado no exemplo (ver Intro.vue). O canonical da home aponta para /, então
// estas páginas não competem com ela no Google.
// Nicho novo: id em `ramos` do Intro.vue + a rota em nuxt.config (prerender).
import Home from './index.vue'

const RAMOS = ['dentista', 'clinica']
definePageMeta({ validate: (r) => ['dentista', 'clinica'].includes(String(r.params.ramo)) })

const ramo = String(useRoute().params.ramo)
// o Intro lê este estado; definido aqui antes dele montar, o HTML já sai com o
// nicho certo, sem piscar o pet shop primeiro
if (RAMOS.includes(ramo)) useState('lab-ramo', () => ramo).value = ramo
</script>

<template>
  <Home />
</template>
