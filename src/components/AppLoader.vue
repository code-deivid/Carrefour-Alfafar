<script setup lang="ts">
import BrandLogo from '@/components/BrandLogo.vue'

defineProps<{ visible: boolean }>()
</script>

<template>
  <Transition name="loader">
    <div v-if="visible" class="loader" role="status" aria-live="polite">
      <div class="loader__content">
        <BrandLogo class="loader__logo" decorative />
        <!-- Carga indeterminada: no muestra un porcentaje que no se conoce. -->
        <span class="loader__bar" aria-hidden="true"></span>
      </div>
      <span class="visually-hidden">{{ $t('site.loading') }}</span>
    </div>
  </Transition>
</template>

<style scoped lang="scss">
// Ritmo del loader: el logotipo aparece en 0,5 s; la barra solo asoma si la carga
// pasa de 0,4 s, así una carga rápida no llega a enseñarla.
$bar-delay: 0.4s;
$bar-cycle: 1.6s;

.loader {
  position: fixed;
  z-index: 100;
  inset: 0;
  display: grid;
  place-items: center;
  background: var(--color-white);
  // La página ya responde mientras el loader se retira.
  pointer-events: none;

  &__content {
    display: grid;
    justify-items: center;
    gap: clamp(1.5rem, 4vw, 2rem);
    width: clamp(7.5rem, 18vw, 10.5rem);
  }

  // El logotipo completo, sin recortes: solo opacidad y una escala mínima.
  &__logo {
    display: block;
    width: 100%;
    height: auto;
    animation: logo-in 0.5s var(--ease-out) both;
  }

  // Pista fina con un segmento azul y otro rojo que la recorren por turnos.
  &__bar {
    position: relative;
    width: 70%;
    height: 3px;
    overflow: hidden;
    border-radius: 3px;
    background: var(--color-sky);
    animation: bar-in 0.3s ease-out $bar-delay both;

    &::before,
    &::after {
      content: '';
      position: absolute;
      inset: 0 auto 0 0;
      width: 40%;
      border-radius: inherit;
      transform: translateX(-100%);
      animation: bar-sweep $bar-cycle cubic-bezier(0.65, 0, 0.35, 1) $bar-delay infinite;
    }

    &::before {
      background: var(--color-blue);
    }

    &::after {
      background: var(--color-red);
      animation-delay: $bar-delay + $bar-cycle * 0.5;
    }
  }
}

// Salida más corta que la entrada: el blanco se funde y descubre la página.
.loader-leave-active {
  transition: opacity 0.3s ease-out;

  .loader__content {
    transition: transform 0.3s var(--ease-out);
  }
}

.loader-leave-to {
  opacity: 0;

  .loader__content {
    transform: scale(1.03);
  }
}

@keyframes logo-in {
  from {
    opacity: 0;
    transform: scale(0.96);
  }
}

@keyframes bar-in {
  from {
    opacity: 0;
  }
}

// El segmento entra por la izquierda y sale por la derecha (la pista mide 2,5 segmentos).
@keyframes bar-sweep {
  from {
    transform: translateX(-100%);
  }

  to {
    transform: translateX(250%);
  }
}

// main.scss deja las animaciones en un instante con movimiento reducido: el logotipo
// aparece sin escala y la barra, que solo tiene sentido en movimiento, no se muestra.
@media (prefers-reduced-motion: reduce) {
  .loader__bar {
    display: none;
  }

  .loader-leave-to .loader__content {
    transform: none;
  }
}
</style>
