<script setup lang="ts">
import {
  Armchair,
  FerrisWheel,
  HeartPulse,
  LayoutGrid,
  Search,
  Shirt,
  ShoppingBasket,
  Smartphone,
  UtensilsCrossed,
  Wrench,
} from '@lucide/vue'
import { nextTick, onMounted, useTemplateRef, watch, type Component } from 'vue'
import { storeCategories, stores } from '@/data/stores'
import type { StoreCategory } from '@/types'

const query = defineModel<string>('query', { required: true })
const category = defineModel<StoreCategory | null>('category', { required: true })

const icons: Record<StoreCategory, Component> = {
  food: ShoppingBasket,
  fashion: Shirt,
  restaurants: UtensilsCrossed,
  technology: Smartphone,
  home: Armchair,
  health: HeartPulse,
  leisure: FerrisWheel,
  services: Wrench,
}

const options = useTemplateRef('options')

// En móvil, la categoría elegida queda siempre a la vista dentro de la tira.
async function showSelectedOption() {
  await nextTick()
  const strip = options.value
  const selected = strip?.querySelector<HTMLElement>('[aria-pressed="true"]')
  if (!strip || !selected) return
  strip.scrollLeft = selected.offsetLeft - (strip.clientWidth - selected.offsetWidth) / 2
}

onMounted(async () => {
  // El ancho de los botones depende de la tipografía.
  await document.fonts.ready
  await showSelectedOption()
})
watch(category, showSelectedOption)

const countByCategory = (option: StoreCategory) =>
  stores.filter((store) => store.category === option).length
</script>

<template>
  <div class="filters" role="search">
    <div class="filters__search">
      <label class="visually-hidden" for="store-search">{{ $t('stores.searchLabel') }}</label>
      <Search class="filters__search-icon" aria-hidden="true" />
      <input
        id="store-search"
        v-model="query"
        class="filters__input"
        type="search"
        autocomplete="off"
        :placeholder="$t('stores.searchPlaceholder')"
      />
    </div>

    <div ref="options" class="filters__options" role="group" :aria-label="$t('stores.filterLabel')">
      <button
        class="filters__option"
        type="button"
        :aria-pressed="category === null"
        @click="category = null"
      >
        <LayoutGrid class="filters__icon" aria-hidden="true" />
        {{ $t('stores.all') }}
        <span class="filters__total" aria-hidden="true">{{ stores.length }}</span>
      </button>
      <button
        v-for="option in storeCategories"
        :key="option"
        class="filters__option"
        type="button"
        :aria-pressed="category === option"
        @click="category = option"
      >
        <component :is="icons[option]" class="filters__icon" aria-hidden="true" />
        {{ $t(`stores.categories.${option}`) }}
        <span class="filters__total" aria-hidden="true">{{ countByCategory(option) }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.filters {
  &__search {
    position: relative;

    @include from('md') {
      max-width: 34rem;
    }
  }

  &__search-icon {
    position: absolute;
    top: 50%;
    left: 1.1rem;
    width: 1.375rem;
    color: var(--color-blue);
    transform: translateY(-50%);
    pointer-events: none;
  }

  &__input {
    width: 100%;
    min-height: 3.75rem;
    padding: 0 1rem 0 3.25rem;
    border: 2px solid var(--color-navy);
    border-radius: var(--radius);
    background: var(--color-white);
    font-size: 1.125rem;
    caret-color: var(--color-red);

    &::placeholder {
      color: var(--color-text-muted);
      opacity: 1;
    }
  }

  // Tira deslizable en móvil, rejilla en tableta y una sola fila de fichas en escritorio.
  &__options {
    position: relative;
    display: flex;
    gap: var(--space-xs);
    margin: var(--space-sm) calc(var(--gutter) * -1) 0;
    padding: 0.375rem 3rem 0.375rem var(--gutter);
    overflow-x: auto;
    scrollbar-width: none;
    // El borde difuminado indica que la tira continúa.
    mask-image: linear-gradient(to right, var(--color-navy) calc(100% - 3rem), transparent);

    @include from('md') {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      margin-inline: 0;
      padding-inline: 0;
      overflow: visible;
      mask-image: none;
    }

    @include from('xl') {
      grid-template-columns: repeat(9, minmax(0, 1fr));
      margin-top: var(--space-md);
    }
  }

  &__option {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    gap: 0.4rem;
    min-height: 2.875rem;
    padding: 0 0.85rem;
    border: 1px solid var(--color-border);
    border-radius: var(--radius);
    background: var(--color-white);
    color: var(--color-text);
    font-size: var(--text-sm);
    font-weight: 600;
    white-space: nowrap;

    @include from('xl') {
      flex-direction: column;
      align-items: flex-start;
      gap: 0.25rem;
      min-height: 7.25rem;
      padding: 0.8rem 0.65rem;
      font-size: 0.875rem;
      line-height: 1.2;
      text-align: left;
      white-space: normal;
    }

    transition:
      background-color 0.2s,
      border-color 0.2s,
      color 0.2s;

    &:hover {
      border-color: var(--color-blue);
      color: var(--color-blue);
    }

    &[aria-pressed='true'] {
      border-color: var(--color-blue);
      background: var(--color-blue);
      color: var(--color-white);

      .filters__icon,
      .filters__total {
        color: inherit;
      }
    }
  }

  &__icon {
    width: 1.125rem;
    height: 1.125rem;
    color: var(--color-blue);

    @include from('xl') {
      width: 1.625rem;
      height: 1.625rem;
      margin-bottom: 0.25rem;
    }
  }

  &__total {
    color: var(--color-text-muted);
    font-weight: 450;
    font-variant-numeric: tabular-nums;

    @include from('md') {
      margin-left: auto;
    }

    @include from('xl') {
      margin: auto 0 0;
    }
  }
}
</style>
