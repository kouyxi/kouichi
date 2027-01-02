<script setup lang="ts">
import type { Talk } from '~/data/site'

/** A conversa do fim de Trabalhos e de Processo: a mensagem de quem lê e a minha resposta. O slot é a imagem que vai junto. Ritmo em public/js/talk.js */
defineProps<{ talk: Talk, first?: boolean }>()
</script>

<template><div :class="['exchange', first && 'on sent answered']"><div class="mine"><slot /><p>{{ talk.mine }}</p></div><div class="reply"><img src="/img/face/mark.svg" width="36" height="36" alt="Kouichi"><p><span>{{ talk.reply }}</span><i class="dots" aria-hidden="true"><b /><b /><b /></i></p></div></div></template>
