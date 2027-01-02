<script setup lang="ts">
// Sempre 16 x 16, traço 1,6, em casa própria (.icon), que é quem anda no mouse. way: para onde ele passa
const ICONS = {
  right: { d: 'M2.5 8h11M8.5 3L13.5 8l-5 5' },
  out: { d: 'M4 12l8-8M5.5 4H12v6.5', way: 'out' },
  down: { d: 'M8 2.5v11M3 8.5L8 13.5l5-5', way: 'down' },
  balloon: { d: 'M2.5 3h11v8H8l-3.5 3v-3h-2z', way: 'out', fill: 'currentColor' },
} as Record<string, { d: string, way?: string, fill?: string }>
const { name } = defineProps<{ name: 'right' | 'out' | 'down' | 'balloon' }>()
</script>

<template><span :class="['icon', ICONS[name]!.way]"><svg viewBox="0 0 16 16" aria-hidden="true"><path :d="ICONS[name]!.d" :fill="ICONS[name]!.fill" /></svg></span></template>
