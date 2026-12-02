<script setup lang="ts">
import { computed } from 'vue'
import { getStoreLogo } from '@/data/storeLogos'
import type { Store } from '@/types'

const { store } = defineProps<{
  store: Store
  /** En móvil, iniciales en lugar del nombre: para cuando el nombre va justo al lado. */
  compact?: boolean
}>()

const logo = computed(() => getStoreLogo(store.id))
// La palabra más larga decide el cuerpo del rótulo para que nunca se corte.
const words = computed(() => store.name.split(/[\s–]+/))
const initials = computed(() =>
  words.value
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join(''),
)
const longestWord = computed(() => Math.max(...words.value.map((word) => word.length), 5))
</script>

<!-- Decorativo: el nombre de la tienda va siempre en texto junto al rótulo. -->
<template>
  <div class="sign" :class="{ 'sign--text': !logo, 'sign--compact': compact }" aria-hidden="true">
    <img v-if="logo" class="sign__logo" :src="logo" alt="" loading="lazy" decoding="async" />
    <template v-else>
      <span v-if="compact" class="sign__initials">{{ initials }}</span>
      <span class="sign__name" :style="{ '--longest-word': longestWord }">{{ store.name }}</span>
    </template>
  </div>
</template>

<style scoped lang="scss">
.sign {
  display: grid;
  place-items: center;
  aspect-ratio: 16 / 10;
  container-type: inline-size;
  background: var(--color-white);

  &--text {
    background: var(--color-surface);
  }

  // Todos los logotipos caben en la misma caja, sin deformarse.
  &__logo {
    width: 60%;
    height: 48%;
    object-fit: contain;
  }

  &__name {
    max-width: 88%;
    color: var(--color-navy);
    font-family: var(--font-display);
    font-size: min(12.5cqi, calc(120cqi / var(--longest-word)));
    font-weight: 800;
    line-height: 1.02;
    letter-spacing: -0.03em;
    text-align: center;
    text-wrap: balance;
  }

  &__initials {
    color: var(--color-blue);
    font-family: var(--font-display);
    font-size: 30cqi;
    font-weight: 800;
    line-height: 1;
    letter-spacing: -0.03em;

    @include from('sm') {
      display: none;
    }
  }

  &--compact &__name {
    display: none;

    @include from('sm') {
      display: inline;
    }
  }
}
</style>
