<script setup lang="ts">
// Versión sin márgenes de /images/logo.png, generada con `npm run images`.
const { decorative = false } = defineProps<{
  /** Cuando el texto contiguo ya nombra la marca. */
  decorative?: boolean
}>()
</script>

<template>
  <img src="/images/logo-mark.png" width="435" height="288" :alt="decorative ? '' : 'Carrefour'" />
</template>
