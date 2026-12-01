<script setup lang="ts">
import ResponsiveImage from '@/components/ResponsiveImage.vue'
import { FIRST_YEAR, LAST_YEAR } from '@/data/history'
import { images } from '@/data/images'
</script>

<template>
  <section class="hero">
    <div class="hero__content container">
      <h1 class="hero__title">
        <span class="hero__lead">{{ $t('home.hero.titleLead') }}</span>
        {{ ' ' }}
        <span class="hero__rest">{{ $t('home.hero.titleRest') }}</span>
      </h1>
      <p class="hero__years">{{ FIRST_YEAR }}–{{ LAST_YEAR }}</p>
      <div class="hero__actions">
        <RouterLink class="button button--light" to="/historia">
          {{ $t('home.hero.discover') }}
        </RouterLink>
        <RouterLink class="button button--ghost" to="/#planifica">
          {{ $t('home.hero.plan') }}
        </RouterLink>
      </div>
    </div>

    <ResponsiveImage
      class="hero__photo"
      :image="images.hero"
      :alt="$t('home.hero.photoAlt')"
      sizes="(min-width: 1024px) 80vw, (min-width: 600px) 118vw, 164vw"
      priority
    />
    <p class="hero__credit">{{ $t('home.hero.photoCredit') }}</p>
  </section>
</template>

<style scoped lang="scss">
.hero {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: clip;
  background: var(--color-blue);
  color: var(--color-white);

  @include from('lg') {
    min-height: clamp(36rem, calc(100svh - var(--header-height)), 60rem);
  }

  &__content {
    display: grid;
    gap: var(--space-lg);
    padding-top: clamp(2rem, 5vw, 3.25rem);

    @include from('lg') {
      position: relative;
      gap: 0;
    }
  }

  &__title {
    display: grid;
    gap: var(--space-sm);
  }

  &__lead {
    font-size: 25vw;
    font-weight: 800;
    line-height: 0.82;
    letter-spacing: -0.04em;
    white-space: nowrap;
    // Compensa el hueco lateral del «5» para alinearlo con el resto.
    text-indent: -0.03em;

    @include from('lg') {
      font-size: min(17vw, 32svh, 16.5rem);
    }
  }

  &__rest {
    max-width: 12ch;
    font-size: clamp(2rem, 1.2rem + 3.6vw, 3.25rem);
    font-weight: 700;

    @include from('lg') {
      max-width: none;
      margin-top: min(1.5vw, 1.5rem);
      font-size: clamp(1.9rem, 2.9vw, 3rem);
    }
  }

  // En escritorio, el texto ocupa el cielo a la derecha de la cubierta.
  &__rest,
  &__actions {
    @include from('lg') {
      width: clamp(16.5rem, 24vw, 22rem);
      margin-left: auto;
    }
  }

  &__years {
    font-family: var(--font-display);
    font-size: clamp(1.25rem, 1rem + 1vw, 2rem);
    font-weight: 600;
    font-variant-numeric: tabular-nums;

    @include from('lg') {
      position: absolute;
      top: clamp(2rem, 5vw, 3.25rem);
      right: var(--gutter);
      width: clamp(16.5rem, 24vw, 22rem);
    }
  }

  &__actions {
    display: grid;
    gap: var(--space-sm);

    @include from('sm') {
      grid-template-columns: repeat(2, auto);
      justify-content: start;
    }

    @include from('lg') {
      grid-template-columns: 1fr;
      margin-top: var(--space-lg);
    }

    .button {
      padding-inline: 1rem;
    }
  }

  // Móvil: el encuadre se acerca a la cubierta y al rótulo.
  &__photo {
    width: 164%;
    max-width: none;
    margin-top: var(--space-xl);
    margin-left: -64%;
    pointer-events: none;

    @media (width >= 600px) {
      width: 118%;
      margin-left: -18%;
    }

    @include from('lg') {
      position: absolute;
      bottom: 0;
      left: 0;
      width: min(72vw, 124svh);
      margin: 0;
    }

    @include from('xl') {
      width: min(80vw, 124svh);
    }
  }

  &__credit {
    padding: var(--space-xs) var(--gutter);
    background: var(--color-navy);
    color: var(--color-on-navy);
    font-size: 0.8125rem;

    @include from('lg') {
      position: absolute;
      right: max(var(--gutter), (100vw - var(--container)) / 2);
      bottom: var(--space-md);
      max-width: 13rem;
      padding: 0;
      background: none;
      color: var(--color-on-blue);
      text-align: right;
    }
  }

  :focus-visible {
    @include focus-ring(var(--color-white));
  }
}

// La fachada sube una sola vez, al abrir la portada.
@media (prefers-reduced-motion: no-preference) {
  .hero__photo {
    animation: rise 1.1s var(--ease-out) both;
  }
}

@keyframes rise {
  from {
    transform: translateY(9%);
  }
}
</style>
