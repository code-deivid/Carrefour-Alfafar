<script setup lang="ts">
import ExternalLink from '@/components/ExternalLink.vue'
import { getOfficialStoreUrl } from '@/data/stores'
import type { Store, TimeRange } from '@/types'

defineProps<{ store: Store }>()

const formatRanges = (ranges: TimeRange[]) =>
  ranges.map(({ opens, closes }) => `${opens}–${closes}`).join(' / ')
</script>

<template>
  <li class="store">
    <div>
      <h2 class="store__name">{{ store.name }}</h2>
      <p class="store__category">{{ $t(`stores.categories.${store.category}`) }}</p>
    </div>

    <div class="store__hours">
      <template v-if="store.hours">
        <p v-for="{ days, ranges } in store.hours" :key="days">
          {{ $t(`stores.days.${days}`) }}
          <span class="store__range">{{ formatRanges(ranges) }}</span>
        </p>
      </template>
      <p v-else class="store__unknown">{{ $t('stores.hoursUnknown') }}</p>
    </div>

    <p class="store__links">
      <ExternalLink class="text-link" :href="getOfficialStoreUrl(store.id)" :context="store.name">
        {{ $t('stores.officialPage') }}
      </ExternalLink>
      <ExternalLink
        v-if="store.website"
        class="text-link"
        :href="store.website"
        :context="store.name"
      >
        {{ $t('stores.website') }}
      </ExternalLink>
    </p>
  </li>
</template>

<style scoped lang="scss">
.store {
  display: grid;
  gap: var(--space-xs) var(--space-lg);
  padding-block: clamp(1rem, 0.8rem + 0.6vw, 1.4rem);
  border-bottom: 1px solid var(--color-border);

  @include from('md') {
    grid-template-columns: 1.35fr 1fr auto;
    align-items: center;
  }

  &__name {
    color: var(--color-navy);
    font-size: clamp(1.375rem, 1.2rem + 0.8vw, 1.875rem);
    font-weight: 750;
    line-height: 1.15;
    overflow-wrap: anywhere;
  }

  &__category,
  &__unknown {
    color: var(--color-text-muted);
  }

  &__category,
  &__hours {
    font-size: 0.9375rem;
    line-height: 1.45;
  }

  &__range {
    display: inline-block;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }

  &__links {
    display: flex;
    gap: var(--space-lg);
    font-size: 0.9375rem;

    @include from('md') {
      display: grid;
      gap: 0.15rem;
      min-width: 8rem;
      justify-items: start;
    }

    a {
      padding-block: 0.15rem;
    }
  }
}
</style>
