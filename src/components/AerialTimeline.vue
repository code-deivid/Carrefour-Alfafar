<script setup lang="ts">
import { computed, ref } from 'vue'
import ResponsiveImage from '@/components/ResponsiveImage.vue'
import { aerialViews } from '@/data/images'

const activeId = ref('y1998')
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

    <div class="aerial__controls" role="group" :aria-label="$t('aerial.chooseYear')">
      <button
        v-for="view in aerialViews"
        :key="view.id"
        class="aerial__year"
        type="button"
        :aria-pressed="view.id === activeId"
        @click="selectView(view.id)"
      >
        {{ view.label }}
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

  &__controls {
    display: grid;
    grid-template-columns: repeat(5, auto);

    @include from('md') {
      grid-template-columns: repeat(5, 1fr);
    }
  }

  &__year {
    min-height: 3.5rem;
    padding: 0;
    border: 0;
    border-top: 3px solid var(--color-border);
    background: transparent;
    color: var(--color-text-muted);
    font-family: var(--font-display);
    font-size: clamp(0.8125rem, 0.5rem + 1.6vw, 1.625rem);
    font-weight: 600;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.02em;
    text-align: left;
    transition:
      color 0.2s,
      border-color 0.2s;

    &:hover {
      color: var(--color-blue);
    }

    &[aria-pressed='true'] {
      border-color: var(--color-red);
      color: var(--color-navy);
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
