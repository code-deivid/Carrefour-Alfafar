<script setup lang="ts">
import BrandLogo from '@/components/BrandLogo.vue'

defineProps<{ visible: boolean }>()
</script>

<template>
  <Transition name="loader">
    <div v-if="visible" class="loader" role="status">
      <div class="loader__mark"><BrandLogo class="loader__logo" decorative /></div>
      <span class="visually-hidden">{{ $t('site.loading') }}</span>
    </div>
  </Transition>
</template>

<style scoped lang="scss">
.loader {
  position: fixed;
  z-index: 100;
  inset: 0;
  display: grid;
  place-items: center;
  background: var(--color-white);
  // La página ya responde mientras el loader se retira.
  pointer-events: none;

  &__mark {
    width: clamp(7.5rem, 18vw, 10.5rem);
  }

  // El logotipo se abre desde el centro hacia sus dos puntas.
  &__logo {
    display: block;
    width: 100%;
    animation: open-logo 0.9s var(--ease-out) both;
  }
}

// Salida: el fondo se retira hacia arriba y descubre la página.
.loader-leave-active {
  transition: clip-path 0.65s cubic-bezier(0.76, 0, 0.24, 1);

  .loader__mark {
    transition:
      opacity 0.3s,
      transform 0.65s cubic-bezier(0.76, 0, 0.24, 1);
  }
}

.loader-enter-from,
.loader-leave-from {
  clip-path: inset(0);
}

.loader-leave-to {
  clip-path: inset(0 0 100%);

  .loader__mark {
    opacity: 0;
    transform: translateY(-2rem);
  }
}

@keyframes open-logo {
  from {
    clip-path: inset(0 50%);
    transform: scale(0.94);
  }

  to {
    clip-path: inset(0);
    transform: none;
  }
}
</style>
