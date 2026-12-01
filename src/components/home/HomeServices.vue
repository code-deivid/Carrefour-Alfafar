<script setup lang="ts">
import { featuredServices } from '@/data/services'
</script>

<template>
  <section class="services section">
    <div class="container">
      <h2 class="section-title">{{ $t('home.services.title') }}</h2>
      <ul class="services__list">
        <li v-for="service in featuredServices" :key="service.id" class="services__item">
          <component :is="service.icon" class="services__icon" aria-hidden="true" />
          {{ $t(`services.items.${service.id}.name`) }}
        </li>
      </ul>
      <RouterLink class="text-link" to="/servicios">{{ $t('home.services.link') }}</RouterLink>
    </div>
  </section>
</template>

<style scoped lang="scss">
.services {
  background: var(--color-sky);

  // Texto corrido a gran tamaño, no tarjetas.
  &__list {
    display: flex;
    flex-wrap: wrap;
    gap: clamp(0.6rem, 1.2vw, 1.1rem) clamp(1.5rem, 3vw, 3rem);
    margin-block: var(--space-xl);
  }

  &__item {
    display: inline-flex;
    align-items: center;
    gap: 0.5em;
    color: var(--color-navy);
    font-family: var(--font-display);
    font-size: clamp(1.375rem, 1rem + 1.7vw, 2.25rem);
    font-weight: 650;
    line-height: 1.2;
    letter-spacing: -0.025em;
  }

  &__icon {
    width: 1em;
    height: 1em;
    color: var(--color-blue);
  }
}
</style>
