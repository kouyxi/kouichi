<script setup lang="ts">
/** title; no slot, a frase de apoio (o que está em <span> fica em cinza); note, a linha miúda */
defineProps<{ title: string, note?: string }>()
</script>

<template><header class="intro"><h1>{{ title }}</h1><p class="lead"><slot /></p><p v-if="note" class="note">{{ note }}</p></header></template>
