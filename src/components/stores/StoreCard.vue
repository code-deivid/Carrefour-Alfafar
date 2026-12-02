<script setup lang="ts">
import ExternalLink from '@/components/ExternalLink.vue'
import StoreSign from '@/components/stores/StoreSign.vue'
import { getOfficialStoreUrl } from '@/data/stores'
import type { Store, TimeRange } from '@/types'

defineProps<{ store: Store; featured?: boolean }>()

const formatRanges = (ranges: TimeRange[]) =>
  ranges.map(({ opens, closes }) => `${opens}–${closes}`).join(' / ')
</script>

<template>
  <li class="store" :class="{ 'store--featured': featured }">
    <StoreSign class="store__sign" :store="store" compact />

    <div class="store__info">
      <h2 class="store__name">{{ store.name }}</h2>
      <p class="store__category">{{ $t(`stores.categories.${store.category}`) }}</p>

      <template v-if="store.hours">
        <p v-for="{ days, ranges } in store.hours" :key="days" class="store__hours">
          {{ $t(`stores.days.${days}`) }}
          <span class="store__range">{{ formatRanges(ranges) }}</span>
        </p>
      </template>

      <p class="store__links">
        <ExternalLink
          class="store__link"
          :href="getOfficialStoreUrl(store.id)"
          :context="store.name"
        >
          {{ $t('stores.officialPage') }}
        </ExternalLink>
        <ExternalLink
          v-if="store.website"
          class="store__link"
          :href="store.website"
          :context="store.name"
        >
          {{ $t('stores.website') }}
        </ExternalLink>
      </p>
    </div>
  </li>
</template>

<style scoped lang="scss">
.store {
  --detail-size: 0.875rem;

  display: grid;
  // En móvil, el rótulo a la izquierda y los datos a la derecha.
  grid-template-columns: clamp(5.5rem, 28vw, 9rem) minmax(0, 1fr);
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background: var(--color-white);
  transition: border-color 0.25s;

  &:hover {
    border-color: var(--color-blue);
  }

  @include from('sm') {
    --detail-size: 0.9375rem;

    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto 1fr;
  }

  &__sign {
    height: 100%;
    aspect-ratio: auto;
    border-right: 1px solid var(--color-border);

    @include from('sm') {
      height: auto;
      aspect-ratio: 16 / 10;
      border-right: 0;
      border-bottom: 1px solid var(--color-border);
    }
  }

  &__info {
    display: flex;
    flex-direction: column;
    padding: var(--space-md);

    @include from('lg') {
      padding: 1.25rem;
    }
  }

  &__name {
    color: var(--color-navy);
    font-size: 1.1875rem;
    line-height: 1.2;
    letter-spacing: -0.015em;
    overflow-wrap: anywhere;
  }

  &__category {
    margin-top: 0.2rem;
    color: var(--color-text-muted);
    font-size: var(--detail-size);
    line-height: 1.35;
  }

  &__hours {
    margin-top: var(--space-xs);
    font-size: var(--detail-size);
    line-height: 1.35;
  }

  &__range {
    display: inline-block;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }

  &__links {
    display: flex;
    flex-wrap: wrap;
    gap: 0 var(--space-md);
    margin-top: auto;
    padding-top: var(--space-xs);
    font-size: var(--detail-size);
  }

  &__link {
    min-height: 2rem;
    color: var(--color-blue);
    font-weight: 600;
    text-decoration-color: transparent;
    text-decoration-thickness: 1px;
    text-underline-offset: 0.28em;
    transition: text-decoration-color 0.2s;

    &:hover {
      text-decoration-color: currentcolor;
    }
  }

  // El hipermercado abre el directorio: fila completa o cuatro huecos, según el ancho.
  &--featured {
    grid-column: 1 / -1;

    @include from('sm') {
      grid-template-columns: 1.15fr 1fr;
      grid-template-rows: auto;
    }

    @include from('xl') {
      grid-column: span 2;
      grid-row: span 2;
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: 1fr auto;
    }

    .store__sign {
      background: var(--color-sky);

      :deep(.sign__logo) {
        @include from('sm') {
          width: 42%;
        }
      }

      @include from('sm') {
        height: 100%;
        min-height: 15rem;
        aspect-ratio: auto;
        border-right: 1px solid var(--color-border);
        border-bottom: 0;
      }

      @include from('xl') {
        border-right: 0;
        border-bottom: 1px solid var(--color-border);
      }
    }

    .store__info {
      @include from('sm') {
        justify-content: center;
        padding: clamp(1.25rem, 3vw, 2rem);
      }
    }

    .store__name {
      @include from('sm') {
        font-size: var(--text-2xl);
        letter-spacing: -0.03em;
      }
    }

    .store__category,
    .store__hours {
      @include from('sm') {
        font-size: var(--text-base);
      }
    }

    .store__links {
      @include from('sm') {
        margin-top: 0;
        padding-top: var(--space-md);
        font-size: var(--text-base);
      }
    }
  }
}
</style>
