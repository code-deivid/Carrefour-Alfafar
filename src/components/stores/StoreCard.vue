<script setup lang="ts">
import { ArrowRight, ArrowUpRight } from '@lucide/vue'
import StoreSign from '@/components/stores/StoreSign.vue'
import type { Store, TimeRange } from '@/types'

const { newTab = false, headingLevel = 'h2' } = defineProps<{
  store: Store
  featured?: boolean
  /** En el directorio, la ficha se abre aparte para no perder búsqueda, filtros ni scroll. */
  newTab?: boolean
  headingLevel?: 'h2' | 'h3'
}>()

const formatRanges = (ranges: TimeRange[]) =>
  ranges.map(({ opens, closes }) => `${opens}–${closes}`).join(' / ')
</script>

<!-- Toda la tarjeta es un único enlace a la ficha: dentro no hay otros enlaces. -->
<template>
  <li class="store" :class="{ 'store--featured': featured }">
    <RouterLink
      class="store__link"
      :to="{ name: 'storeDetail', params: { slug: store.id } }"
      :target="newTab ? '_blank' : undefined"
      :rel="newTab ? 'noopener noreferrer' : undefined"
    >
      <StoreSign class="store__sign" :store="store" compact />

      <div class="store__info">
        <component :is="headingLevel" class="store__name">{{ store.name }}</component>
        <p class="store__category">{{ $t(`stores.categories.${store.category}`) }}</p>

        <template v-if="store.hours">
          <p v-for="{ days, ranges } in store.hours" :key="days" class="store__hours">
            {{ $t(`stores.days.${days}`) }}
            <span class="store__range">{{ formatRanges(ranges) }}</span>
          </p>
        </template>

        <span class="store__more">
          {{ $t('stores.viewDetails') }}
          <component :is="newTab ? ArrowUpRight : ArrowRight" aria-hidden="true" />
          <span v-if="newTab" class="visually-hidden">{{ $t('site.newTab') }}</span>
        </span>
      </div>
    </RouterLink>
  </li>
</template>

<style scoped lang="scss">
.store {
  --detail-size: 0.875rem;

  display: grid;

  @include from('sm') {
    --detail-size: 0.9375rem;
  }

  &__link {
    display: grid;
    // En móvil, el rótulo a la izquierda y los datos a la derecha.
    grid-template-columns: clamp(5.5rem, 28vw, 9rem) minmax(0, 1fr);
    overflow: hidden;
    border: 1px solid var(--color-border);
    border-radius: var(--radius);
    background: var(--color-white);
    color: inherit;
    text-decoration: none;
    transition: border-color 0.25s;

    @include from('sm') {
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: auto 1fr;
    }

    &:hover {
      border-color: var(--color-blue);
    }

    // El anillo de foco no queda recortado por `overflow: hidden`.
    &:focus-visible {
      outline-offset: 2px;
    }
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

    & + & {
      margin-top: 0.15rem;
    }
  }

  &__range {
    display: inline-block;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }

  &__more {
    display: inline-flex;
    align-items: center;
    gap: 0.35em;
    margin-top: auto;
    padding-top: var(--space-sm);
    color: var(--color-blue);
    font-size: var(--detail-size);
    font-weight: 650;

    svg {
      width: 1.05em;
      height: 1.05em;
      transition: transform 0.3s var(--ease-out);
    }
  }

  &__link:hover &__more svg,
  &__link:focus-visible &__more svg {
    transform: translate(2px, -2px);
  }

  // El hipermercado abre el directorio: fila completa o cuatro huecos, según el ancho.
  &--featured {
    grid-column: 1 / -1;

    @include from('xl') {
      grid-column: span 2;
      grid-row: span 2;
    }

    .store__link {
      @include from('sm') {
        grid-template-columns: 1.15fr 1fr;
        grid-template-rows: auto;
      }

      @include from('xl') {
        grid-template-columns: minmax(0, 1fr);
        grid-template-rows: 1fr auto;
      }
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
    .store__hours,
    .store__more {
      @include from('sm') {
        font-size: var(--text-base);
      }
    }

    .store__more {
      @include from('sm') {
        margin-top: 0;
        padding-top: var(--space-md);
      }
    }
  }
}
</style>
