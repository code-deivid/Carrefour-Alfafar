<script setup lang="ts">
import { X } from '@lucide/vue'
import { computed } from 'vue'
import PageHeading from '@/components/PageHeading.vue'
import StoreCard from '@/components/stores/StoreCard.vue'
import StoreFilters from '@/components/stores/StoreFilters.vue'
import { useFormattedDate } from '@/composables/useFormattedDate'
import { useStoreFilters } from '@/composables/useStoreFilters'
import { SCHEDULES_VERIFIED_ON } from '@/data/schedules'
import { ANCHOR_STORE_ID, stores } from '@/data/stores'

const { query, category, filteredStores, hasFilters, resetFilters } = useStoreFilters()
const formatDate = useFormattedDate()

// Sin filtros, el hipermercado encabeza el directorio; el resto sigue en orden alfabético.
const visibleStores = computed(() =>
  hasFilters.value
    ? filteredStores.value
    : [...filteredStores.value].sort(
        (a, b) => Number(b.id === ANCHOR_STORE_ID) - Number(a.id === ANCHOR_STORE_ID),
      ),
)
</script>

<template>
  <div>
    <PageHeading
      :title="$t('stores.title')"
      :intro="$t('stores.intro', { count: stores.length })"
    />

    <div class="directory container">
      <StoreFilters v-model:query="query" v-model:category="category" />

      <div class="directory__summary">
        <p role="status">
          <strong>{{ $t('stores.results', filteredStores.length) }}</strong>
          <template v-if="category"> · {{ $t(`stores.categories.${category}`) }}</template>
          <template v-if="query"> · «{{ query }}»</template>
        </p>
        <button v-if="hasFilters" class="directory__clear" type="button" @click="resetFilters">
          <X aria-hidden="true" />
          {{ $t('stores.reset') }}
        </button>
      </div>

      <TransitionGroup
        v-if="visibleStores.length > 0"
        class="directory__grid"
        name="store"
        tag="ul"
      >
        <StoreCard
          v-for="store in visibleStores"
          :key="store.id"
          :store="store"
          :featured="!hasFilters && store.id === ANCHOR_STORE_ID"
        />
      </TransitionGroup>

      <div v-else class="directory__empty">
        <p class="directory__empty-title">{{ $t('stores.emptyTitle') }}</p>
        <p>{{ $t('stores.emptyText') }}</p>
        <div class="directory__empty-actions">
          <button v-if="category && query" class="button" type="button" @click="category = null">
            {{ $t('stores.searchEverywhere') }}
          </button>
          <button
            class="button"
            :class="{ 'button--outline': category && query }"
            type="button"
            @click="resetFilters"
          >
            {{ $t('stores.showAll') }}
          </button>
        </div>
      </div>

      <p class="directory__note">
        {{ $t('stores.note', { date: formatDate(SCHEDULES_VERIFIED_ON) }) }}
        {{ $t('stores.logoNote') }}
      </p>
    </div>
  </div>
</template>

<style scoped lang="scss">
.directory {
  padding-bottom: var(--space-section);

  &__summary {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0 var(--space-lg);
    min-height: 3rem;
    margin-top: var(--space-lg);
    margin-bottom: var(--space-sm);

    strong {
      color: var(--color-navy);
      font-weight: 700;
    }
  }

  &__clear {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    min-height: 2.75rem;
    padding: 0;
    border: 0;
    background: none;
    color: var(--color-red-dark);
    font-weight: 650;

    svg {
      width: 1.125rem;
      height: 1.125rem;
    }

    &:hover {
      text-decoration: underline;
      text-underline-offset: 0.28em;
    }
  }

  &__grid {
    display: grid;
    gap: var(--space-sm);

    @include from('sm') {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: var(--space-md);
    }

    @include from('md') {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    @include from('xl') {
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 1.25rem;
    }
  }

  &__empty {
    display: grid;
    justify-items: start;
    gap: var(--space-md);
    padding: clamp(2rem, 1rem + 5vw, 5rem) clamp(1.25rem, 5vw, 4.5rem);
    border-radius: var(--radius);
    background: var(--color-surface);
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

  &__empty-actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-sm);
    margin-top: var(--space-xs);
  }

  &__note {
    max-width: 75ch;
    margin-top: var(--space-xl);
    color: var(--color-text-muted);
    font-size: var(--text-sm);
  }
}

// Al filtrar, las tarjetas que quedan se recolocan con suavidad.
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
