<script setup lang="ts">
import caFlag from '@/assets/flags/ca.svg'
import esFlag from '@/assets/flags/es.svg'
import type { LocaleCode } from '@/types'

// Banderas completas de Wikimedia Commons (dominio público), optimizadas con SVGO:
// la de España con escudo y la Real Senyera de la Comunitat Valenciana.
const flags: Record<LocaleCode, string> = { es: esFlag, ca: caFlag }

defineProps<{ locale: LocaleCode }>()
</script>

<template>
  <img class="flag" :src="flags[locale]" alt="" width="30" height="20" decoding="async" />
</template>

<style scoped lang="scss">
.flag {
  flex: none;
  width: 1.375rem;
  height: auto;
  aspect-ratio: 3 / 2;
  border-radius: 2px;
  object-fit: cover;
  // Un filo para que el amarillo no se pierda sobre blanco.
  outline: 1px solid rgb(0 0 0 / 12%);
  outline-offset: -1px;
}
</style>
