<script setup lang="ts">
import { WHATSAPP, type Talk } from '~/data/site'

defineProps<{ talk: Talk, track: string }>()
</script>

<template><div class="actions"><a class="button send" :href="`${WHATSAPP}?text=${encodeURIComponent(`Oi, Kouichi! ${talk.mine}`)}`" target="_blank" rel="noopener" :data-track="track">Mandar no WhatsApp<UiIcon name="out" /></a><a class="button quiet" href="/contato">Escrever a minha<UiIcon name="right" /></a></div></template>
