<script setup lang="ts">
import { Search } from '@lucide/vue'
import PageHeading from '@/components/PageHeading.vue'
import StoreRow from '@/components/StoreRow.vue'
import { useFormattedDate } from '@/composables/useFormattedDate'
import { useStoreFilters } from '@/composables/useStoreFilters'
import { SCHEDULES_VERIFIED_ON } from '@/data/schedules'
import { storeCategories, stores } from '@/data/stores'
import type { StoreCategory } from '@/types'

const { query, category, filteredStores, resetFilters } = useStoreFilters()
const formatDate = useFormattedDate()

const countByCategory = (option: StoreCategory) =>
  stores.filter((store) => store.category === option).length
</script>

<template>
  <div>
    <PageHeading
      :title="$t('stores.title')"
      :intro="$t('stores.intro', { count: stores.length })"
    />

    <div class="directory container">
      <div class="directory__filters" role="search">
        <label class="directory__label" for="store-search">{{ $t('stores.searchLabel') }}</label>
        <div class="directory__search">
          <Search class="directory__search-icon" aria-hidden="true" />
          <input
            id="store-search"
            v-model="query"
            class="directory__input"
            type="search"
            autocomplete="off"
            :placeholder="$t('stores.searchPlaceholder')"
          />
        </div>

        <div class="directory__categories" role="group" :aria-label="$t('stores.filterLabel')">
          <button
            class="directory__category"
            type="button"
            :aria-pressed="category === null"
            @click="category = null"
          >
            {{ $t('stores.all') }}
            <span class="directory__total" aria-hidden="true">{{ stores.length }}</span>
          </button>
          <button
            v-for="option in storeCategories"
            :key="option"
            class="directory__category"
            type="button"
            :aria-pressed="category === option"
            @click="category = option"
          >
            {{ $t(`stores.categories.${option}`) }}
            <span class="directory__total" aria-hidden="true">{{ countByCategory(option) }}</span>
          </button>
        </div>
      </div>

      <div class="directory__results">
        <p class="directory__count" role="status">
          {{ $t('stores.results', filteredStores.length) }}
        </p>

        <TransitionGroup
          v-if="filteredStores.length > 0"
          class="directory__list"
          name="store"
          tag="ul"
        >
          <StoreRow v-for="store in filteredStores" :key="store.id" :store="store" />
        </TransitionGroup>

        <div v-else class="directory__empty">
          <p class="directory__empty-title">{{ $t('stores.emptyTitle') }}</p>
          <p>{{ $t('stores.emptyText') }}</p>
          <button class="button" type="button" @click="resetFilters">
            {{ $t('stores.reset') }}
          </button>
        </div>

        <p class="directory__note">
          {{ $t('stores.note', { date: formatDate(SCHEDULES_VERIFIED_ON) }) }}
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.directory {
  display: grid;
  gap: var(--space-xl) clamp(2rem, 5vw, 5rem);
  padding-bottom: var(--space-section);

  // La columna no debe ensancharse con la tira de categorías.
  grid-template-columns: minmax(0, 1fr);

  @include from('lg') {
    grid-template-columns: 18rem minmax(0, 1fr);
    align-items: start;
  }

  &__filters {
    @include from('lg') {
      position: sticky;
      top: calc(var(--header-height) + var(--space-lg));
    }
  }

  &__label {
    display: block;
    margin-bottom: var(--space-xs);
    font-weight: 600;
  }

  &__search {
    position: relative;
  }

  &__search-icon {
    position: absolute;
    top: 50%;
    left: 1rem;
    width: 1.25rem;
    color: var(--color-blue);
    transform: translateY(-50%);
    pointer-events: none;
  }

  &__input {
    width: 100%;
    min-height: 3.375rem;
    padding: 0 1rem 0 3rem;
    border: 2px solid var(--color-navy);
    border-radius: var(--radius);
    background: var(--color-white);
    caret-color: var(--color-red);

    &::placeholder {
      color: var(--color-text-muted);
      opacity: 1;
    }
  }

  &__categories {
    display: flex;
    flex-wrap: wrap;
    gap: 0 var(--space-lg);
    margin-top: var(--space-md);

    @include from('lg') {
      display: grid;
    }
  }

  &__category {
    display: flex;
    gap: 0.4rem;
    align-items: center;
    min-height: 2.75rem;
    padding: 0;
    border: 0;
    border-bottom: 2px solid transparent;
    background: none;
    color: var(--color-text);
    font-weight: 500;
    text-align: left;
    transition:
      color 0.2s,
      border-color 0.2s;

    @include from('lg') {
      justify-content: space-between;
      border-bottom: 1px solid var(--color-border);
    }

    &:hover {
      color: var(--color-blue);
    }

    &[aria-pressed='true'] {
      border-color: var(--color-red);
      color: var(--color-blue);
      font-weight: 700;

      @include from('lg') {
        box-shadow: inset 0 -2px 0 var(--color-red);
      }
    }
  }

  &__total {
    color: var(--color-text-muted);
    font-size: var(--text-sm);
    font-weight: 450;
    font-variant-numeric: tabular-nums;
  }

  &__count {
    padding-bottom: var(--space-sm);
    border-bottom: 2px solid var(--color-navy);
    font-weight: 600;
  }

  &__empty {
    display: grid;
    justify-items: start;
    gap: var(--space-sm);
    padding-block: var(--space-2xl);
  }

  &__empty-title {
    max-width: 18ch;
    color: var(--color-navy);
    font-family: var(--font-display);
    font-size: var(--text-3xl);
    font-weight: 750;
    line-height: 1.05;
    letter-spacing: -0.03em;
  }

  &__note {
    max-width: 65ch;
    margin-top: var(--space-lg);
    color: var(--color-text-muted);
    font-size: var(--text-sm);
  }
}

// Al filtrar, las filas que quedan se recolocan con suavidad.
.store-move,
.store-enter-active {
  transition:
    transform 0.35s var(--ease-out),
    opacity 0.35s;
}

.store-enter-from {
  opacity: 0;
}

.store-leave-active {
  transition: none;
  display: none;
}
</style>
