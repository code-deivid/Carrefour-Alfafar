<script setup lang="ts">
import StoreSign from '@/components/stores/StoreSign.vue'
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
        <li v-for="store in featuredStores" :key="store.id">
          <RouterLink
            class="directory__store"
            :to="{ name: 'storeDetail', params: { slug: store.id } }"
            target="_blank"
            rel="noopener noreferrer"
          >
            <StoreSign :store="store" />
            <span class="visually-hidden">{{ store.name }} {{ $t('site.newTab') }}</span>
          </RouterLink>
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

  &__list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-sm);

    @include from('md') {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: var(--space-md);
    }

    @include from('lg') {
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 1.25rem;
    }
  }

  &__store {
    display: block;
    overflow: hidden;
    border: 1px solid var(--color-border);
    border-radius: var(--radius);
    text-decoration: none;
    transition: border-color 0.25s;

    &:hover {
      border-color: var(--color-blue);
    }
  }
}
</style>
