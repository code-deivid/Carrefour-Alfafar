<script setup lang="ts">
import { computed, ref } from 'vue'
import ResponsiveImage from '@/components/ResponsiveImage.vue'
import { aerialViews } from '@/data/images'

const activeId = ref('y2003')
// Cada ortofoto se descarga la primera vez que se elige.
const visitedIds = ref(new Set([activeId.value]))

const loadedViews = computed(() => aerialViews.filter(({ id }) => visitedIds.value.has(id)))

function selectView(id: string) {
  visitedIds.value.add(id)
  activeId.value = id
}
</script>

<template>
  <figure class="aerial">
    <div class="aerial__stage">
      <ResponsiveImage
        v-for="view in loadedViews"
        :key="view.id"
        class="aerial__image"
        :class="{ 'aerial__image--active': view.id === activeId }"
        :image="view.image"
        :alt="view.id === activeId ? $t('aerial.viewAlt', { year: view.label }) : ''"
        :aria-hidden="view.id !== activeId"
        sizes="(min-width: 1440px) 1320px, 100vw"
      />
      <small class="aerial__credit">{{ $t('aerial.credit') }}</small>
    </div>

    <!-- Miniaturas: se ve qué muestra cada vuelo antes de elegirlo. -->
    <div class="aerial__controls" role="group" :aria-label="$t('aerial.chooseYear')">
      <button
        v-for="view in aerialViews"
        :key="view.id"
        class="aerial__thumb"
        type="button"
        :aria-pressed="view.id === activeId"
        @click="selectView(view.id)"
      >
        <ResponsiveImage class="aerial__thumb-image" :image="view.image" alt="" sizes="160px" />
        <span class="aerial__thumb-label">{{ view.label }}</span>
      </button>
    </div>

    <figcaption class="aerial__caption" aria-live="polite">
      {{ $t(`aerial.captions.${activeId}`) }}
    </figcaption>
  </figure>
</template>

<style scoped lang="scss">
.aerial {
  &__stage {
    position: relative;
    aspect-ratio: 4 / 3;
    overflow: hidden;
    border-radius: var(--radius);
    background: var(--color-navy);

    @include from('md') {
      aspect-ratio: 16 / 9;
    }
  }

  &__image {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 72% 50%;
    opacity: 0;
    transition: opacity 0.6s var(--ease-out);

    &--active {
      opacity: 1;
    }
  }

  &__credit {
    position: absolute;
    right: 0;
    bottom: 0;
    padding: 0.2rem 0.6rem;
    background: rgb(0 59 112 / 85%);
    color: var(--color-white);
    font-size: 0.75rem;
  }

  // En móvil la tira se desplaza en horizontal; desde md caben las cinco.
  &__controls {
    display: grid;
    grid-auto-columns: minmax(7.5rem, 1fr);
    grid-auto-flow: column;
    gap: var(--space-sm);
    margin-top: var(--space-md);
    padding-bottom: 0.25rem;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scrollbar-width: thin;

    @include from('md') {
      grid-auto-columns: 1fr;
      overflow: visible;
    }
  }

  &__thumb {
    display: grid;
    gap: 0.45rem;
    padding: 0;
    border: 0;
    background: none;
    color: var(--color-text-muted);
    text-align: left;
    scroll-snap-align: start;

    &:hover {
      color: var(--color-navy);
    }

    &:hover .aerial__thumb-image {
      opacity: 1;
    }
  }

  &__thumb-image {
    width: 100%;
    aspect-ratio: 16 / 9;
    border-radius: calc(var(--radius) - 2px);
    object-fit: cover;
    object-position: 72% 50%;
    opacity: 0.6;
    transition: opacity 0.2s;
  }

  // El vuelo elegido: imagen plena y filete azul bajo el año.
  &__thumb-label {
    padding-top: 0.35rem;
    border-top: 2px solid var(--color-border);
    font-size: var(--text-sm);
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    transition:
      border-color 0.2s,
      color 0.2s;
  }

  &__thumb[aria-pressed='true'] {
    color: var(--color-navy);

    .aerial__thumb-image {
      opacity: 1;
    }

    .aerial__thumb-label {
      border-top-color: var(--color-blue);
    }
  }

  &__caption {
    max-width: 62ch;
    min-height: 3.2em;
    margin-top: var(--space-sm);
    font-size: var(--text-lg);
  }
}
</style>
