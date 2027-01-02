<!-- O que anda sozinho tem pausa. O desenho e o nome trocam em public/js -->
<script setup lang="ts">
defineProps<{ label: string }>()
</script>

<template><button class="pause" type="button" :aria-label="label"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3v10M11 3v10" /></svg></button></template>
