<script setup lang="ts">
import { featuredStores, stores } from '@/data/stores'
</script>

<template>
  <section class="directory section">
    <div class="container">
      <div class="directory__header">
        <h2 class="section-title">{{ $t('home.stores.title') }}</h2>
        <RouterLink class="button" to="/tiendas">
          {{ $t('home.stores.link', { count: stores.length }) }}
        </RouterLink>
      </div>

      <ul class="directory__list">
        <li v-for="store in featuredStores" :key="store.id" class="directory__entry">
          <RouterLink class="directory__store" :to="{ path: '/tiendas', query: { q: store.name } }">
            {{ store.name }}
          </RouterLink>
          <span class="directory__category">{{ $t(`stores.categories.${store.category}`) }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped lang="scss">
.directory {
  &__header {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: var(--space-md) var(--space-xl);
    margin-bottom: var(--space-xl);
  }

  // Como el directorio rotulado de la entrada de un centro comercial.
  &__list {
    border-top: 2px solid var(--color-navy);

    @include from('lg') {
      columns: 2;
      column-gap: clamp(3rem, 6vw, 7rem);
    }
  }

  &__entry {
    display: grid;
    padding-block: clamp(0.65rem, 0.4rem + 0.6vw, 1rem);
    border-bottom: 1px solid var(--color-border);
    break-inside: avoid;

    @include from('md') {
      grid-template-columns: 1fr auto;
      gap: var(--space-md);
      align-items: baseline;
    }
  }

  &__store {
    justify-self: start;
    color: var(--color-navy);
    font-family: var(--font-display);
    font-size: clamp(1.5rem, 1.1rem + 1.6vw, 2.375rem);
    font-weight: 750;
    line-height: 1.15;
    letter-spacing: -0.03em;
    text-decoration: none;
    transition:
      color 0.2s,
      translate 0.35s var(--ease-out);

    &:hover {
      color: var(--color-blue);
      translate: 0.5rem 0;
    }
  }

  &__category {
    color: var(--color-text-muted);
    font-size: var(--text-sm);
  }
}
</style>
