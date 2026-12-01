<script lang="ts">
// Compartido entre montajes: la animación no se repite al volver a la página.
let hasPlayedIntro = false
</script>

<script setup lang="ts">
import { MoveHorizontal } from '@lucide/vue'
import { onMounted, ref, useTemplateRef } from 'vue'
import ResponsiveImage from '@/components/ResponsiveImage.vue'
import { aerialViews, images } from '@/data/images'

const INITIAL_SPLIT = 50
// En vertical la foto se recorta por los lados: se pide algo más ancha que la pantalla.
const IMAGE_SIZES = '(max-width: 767px) 150vw, 92vw'

const split = ref(INITIAL_SPLIT)
const [firstView] = aerialViews
const lastView = aerialViews.at(-1)
const isIntroPlaying = ref(false)
const comparator = useTemplateRef('comparator')

// La animación se ve una sola vez, cuando las dos fotos ya están decodificadas.
onMounted(async () => {
  if (hasPlayedIntro || !comparator.value) return
  hasPlayedIntro = true
  const photos = [...comparator.value.querySelectorAll('img')]
  await Promise.allSettled(photos.map((photo) => photo.decode()))
  isIntroPlaying.value = true
})
</script>

<template>
  <div
    ref="comparator"
    class="comparator"
    :class="{ 'comparator--intro': isIntroPlaying }"
    :style="{ '--split': `${split}%` }"
  >
    <ResponsiveImage
      class="comparator__image"
      :image="images.aerialAfter"
      :alt="$t('aerial.afterAlt')"
      :sizes="IMAGE_SIZES"
      priority
    />
    <ResponsiveImage
      class="comparator__image comparator__image--before"
      :image="images.aerialBefore"
      :alt="$t('aerial.beforeAlt')"
      :sizes="IMAGE_SIZES"
      priority
    />

    <span class="comparator__side comparator__side--before" aria-hidden="true">
      <span class="comparator__tag">{{ firstView?.label }}</span>
    </span>
    <span class="comparator__side comparator__side--after" aria-hidden="true">
      <span class="comparator__tag comparator__tag--after">{{ lastView?.label }}</span>
    </span>

    <input
      v-model.number="split"
      class="comparator__range"
      type="range"
      min="0"
      max="100"
      step="1"
      :aria-label="$t('aerial.compare')"
      :aria-valuetext="$t('aerial.compareValue', { percent: split })"
      @pointerdown="isIntroPlaying = false"
      @input="isIntroPlaying = false"
    />
    <span class="comparator__divider" aria-hidden="true">
      <span class="comparator__handle"><MoveHorizontal :size="20" /></span>
    </span>

    <small class="comparator__credit">{{ $t('aerial.credit') }}</small>
  </div>
</template>

<style lang="scss">
// @property no admite estilos con ámbito: permite animar la línea divisoria.
@property --split {
  syntax: '<percentage>';
  inherits: true;
  initial-value: 50%;
}
</style>

<style scoped lang="scss">
.comparator {
  // Un pulgar nativo de 1px llega a los extremos y coincide con la línea divisoria.
  --thumb: 1px;

  position: relative;
  overflow: hidden;
  background: var(--color-navy);

  &--intro {
    animation: uncover 1.8s var(--ease-out) backwards;
  }

  &__image {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 72% 50%;

    @include from('md') {
      object-position: 50% 45%;
    }

    &--before {
      clip-path: inset(0 calc(100% - var(--split)) 0 0);
    }
  }

  // Cada etiqueta se recorta con su foto: nunca nombra la contraria.
  &__side {
    position: absolute;
    inset: 0;
    z-index: 1;
    pointer-events: none;

    &--before {
      clip-path: inset(0 calc(100% - var(--split)) 0 0);
    }

    &--after {
      clip-path: inset(0 0 0 var(--split));
    }
  }

  &__tag {
    position: absolute;
    top: 1rem;
    left: 1rem;
    border-radius: var(--radius);
    padding: 0.5rem 0.9rem;
    background: var(--color-white);
    color: var(--color-navy);
    font-size: var(--text-sm);
    font-weight: 600;
    pointer-events: none;

    &--after {
      right: 1rem;
      left: auto;
      background: var(--color-navy);
      color: var(--color-white);
    }
  }

  &__range {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: ew-resize;
    appearance: none;
    // Deslizar en vertical sigue desplazando la página.
    touch-action: pan-y;

    &::-webkit-slider-thumb {
      width: var(--thumb);
      height: 100%;
      appearance: none;
    }

    &::-moz-range-thumb {
      width: var(--thumb);
      height: 100%;
      border: 0;
    }
  }

  &__divider {
    position: absolute;
    top: 0;
    bottom: 0;
    left: var(--split);
    width: 3px;
    margin-left: -1.5px;
    background: var(--color-white);
    pointer-events: none;
  }

  &__handle {
    position: absolute;
    top: 50%;
    left: 50%;
    display: grid;
    place-items: center;
    width: 3rem;
    height: 3rem;
    border-radius: 50%;
    background: var(--color-white);
    color: var(--color-blue);
    transform: translate(-50%, -50%);
  }

  &__range:focus-visible ~ &__divider &__handle {
    outline: 3px solid var(--color-white);
    outline-offset: 3px;
    background: var(--color-red);
    color: var(--color-white);
  }

  &__credit {
    position: absolute;
    right: 0;
    bottom: 0;
    padding: 0.2rem 0.6rem;
    background: rgb(0 59 112 / 85%);
    color: var(--color-white);
    font-size: 0.75rem;
    pointer-events: none;
  }
}

@keyframes uncover {
  from {
    --split: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .comparator--intro {
    animation: none;
  }
}
</style>
