<script setup lang="ts">
import { useFormattedNumber } from '@/composables/useFormattedNumber'
import { solarPlant } from '@/data/history'

const CELL = 10
const { panels } = solarPlant
// Menos columnas en móvil para que cada panel se distinga.
const grids = [
  { id: 'narrow', columns: 41, rows: 56 },
  { id: 'wide', columns: 82, rows: 28 },
]

const formatNumber = useFormattedNumber()
</script>

<template>
  <figure class="solar">
    <!-- Un patrón dibuja los paneles sin crear 2.296 elementos. -->
    <svg
      v-for="{ id, columns, rows } in grids"
      :key="id"
      class="solar__panels"
      :class="`solar__panels--${id}`"
      :viewBox="`0 0 ${columns * CELL} ${rows * CELL}`"
      aria-hidden="true"
    >
      <pattern :id="`solar-${id}`" :width="CELL" :height="CELL" patternUnits="userSpaceOnUse">
        <rect x="1.5" y="1.5" width="7" height="7" fill="currentcolor" />
      </pattern>
      <rect width="100%" height="100%" :fill="`url(#solar-${id})`" />
    </svg>
    <figcaption class="photo-credit">
      {{ $t('history.solarCaption', { panels: formatNumber(panels) }) }}
    </figcaption>
  </figure>
</template>

<style scoped lang="scss">
.solar {
  margin-top: clamp(2.5rem, 2rem + 2vw, 4rem);

  &__panels {
    display: block;
    width: 100%;
    color: var(--color-blue);

    &--narrow {
      @include from('md') {
        display: none;
      }
    }

    &--wide {
      display: none;

      @include from('md') {
        display: block;
      }
    }
  }

  .photo-credit {
    margin-top: var(--space-sm);
  }
}
</style>
