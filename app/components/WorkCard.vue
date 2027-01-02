<script setup lang="ts">
import type { Work } from '~/data/works'

/** note: mostra a minha opinião, só em Trabalhos. eager: já aparece ao abrir a página */
defineProps<{ work: Work, wide?: boolean, note?: boolean, eager?: boolean }>()
const upper = (text: string) => text[0]!.toUpperCase() + text.slice(1)
</script>

<template>
  <li :class="['work', { wide }]"><a :href="`/trabalhos/${work.slug}`">
    <span class="shot"><picture><source media="(width<700px)" :srcset="`/img/works/${work.slug}-660.avif`"><img :src="`/img/works/${work.slug}-${wide ? 1440 : 416}.avif`" :width="wide ? 1600 : 462" height="1000" alt="" :fetchpriority="eager ? 'high' : undefined" :loading="eager ? undefined : 'lazy'" :decoding="eager ? undefined : 'async'"></picture><span class="peek" aria-hidden="true">Ver o caso<UiIcon name="right" /></span></span>
    <span class="name"><strong translate="no">{{ work.name }}</strong><UiIcon name="right" /></span><span v-if="note" class="why">{{ work.why }}</span><span class="credit">{{ work.example ? `Exemplo: ${work.type}` : upper(work.type) }}, {{ work.domain }}</span></a></li>
</template>
