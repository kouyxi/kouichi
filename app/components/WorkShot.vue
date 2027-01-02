<script setup lang="ts">
import type { Work } from '~/data/works'

const { work, name } = defineProps<{ work: Work, name: 'wide-1' | 'wide-2' | 'phone-1' | 'phone-2' }>()
const wide = name.startsWith('wide')
</script>

<template><figure :class="['work', { wide }]"><div class="shot"><img :src="`/img/works/${work.slug}/${name}.avif`" :width="wide ? 1600 : 462" height="1000" :alt="work.shots[name].alt" loading="lazy" decoding="async"></div><figcaption class="credit">{{ work.shots[name].text }}</figcaption></figure></template>
