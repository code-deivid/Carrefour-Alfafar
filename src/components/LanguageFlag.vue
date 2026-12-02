<script setup lang="ts">
import type { LocaleCode } from '@/types'

// Banderas simplificadas para leerse a 20 px: sin escudo ni corona.
defineProps<{ locale: LocaleCode }>()

// La Real Senyera: cuatro barras rojas sobre amarillo y franja azul junto al asta.
const senyeraBars = [1, 3, 5, 7]
</script>

<template>
  <svg class="flag" viewBox="0 0 30 20" aria-hidden="true" focusable="false">
    <template v-if="locale === 'es'">
      <rect width="30" height="20" fill="#aa151b" />
      <rect y="5" width="30" height="10" fill="#f1bf00" />
    </template>
    <template v-else>
      <rect width="30" height="20" fill="#fcdd09" />
      <rect
        v-for="bar in senyeraBars"
        :key="bar"
        x="7"
        :y="(bar * 20) / 9"
        width="23"
        :height="20 / 9"
        fill="#da121a"
      />
      <rect width="7" height="20" fill="#0f47af" />
    </template>
  </svg>
</template>

<style scoped lang="scss">
.flag {
  flex: none;
  width: 1.375rem;
  height: auto;
  aspect-ratio: 3 / 2;
  border-radius: 2px;
  // Un filo para que el amarillo no se pierda sobre blanco.
  outline: 1px solid rgb(0 0 0 / 12%);
  outline-offset: -1px;
}
</style>
