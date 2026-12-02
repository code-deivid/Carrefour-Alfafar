<script setup lang="ts">
import { milestoneYears } from '@/data/history'
import type { Milestone } from '@/types'

defineProps<{ active: Milestone }>()
const emit = defineEmits<{ select: [milestone: Milestone] }>()
</script>

<template>
  <nav class="years" :aria-label="$t('history.yearsLabel')">
    <div class="years__inner container">
      <p class="years__current" aria-hidden="true">
        {{ $t(`history.milestones.${active.id}.title`) }}
      </p>
      <ul class="years__list">
        <li v-for="milestone in milestoneYears" :key="milestone.id">
          <RouterLink
            class="years__link"
            :class="{ 'years__link--active': milestone.year === active.year }"
            :to="{ hash: `#hito-${milestone.id}` }"
            :aria-current="milestone.year === active.year ? 'location' : undefined"
            @click="emit('select', milestone)"
          >
            <span class="years__label">{{ milestone.year }}</span>
          </RouterLink>
        </li>
      </ul>
    </div>
  </nav>
</template>

<style scoped lang="scss">
.years {
  position: sticky;
  z-index: 10;
  top: var(--header-height);
  background: var(--color-white);
  box-shadow: 0 1px 0 var(--color-border);

  &__inner {
    display: grid;

    @include from('lg') {
      grid-template-columns: 1fr auto;
      gap: var(--space-xl);
      align-items: center;
      min-height: 4rem;
    }
  }

  // El título del hito acompaña al año activo.
  &__current {
    padding-top: 0.5rem;
    overflow: hidden;
    color: var(--color-navy);
    font-family: var(--font-display);
    font-size: 0.9375rem;
    font-weight: 700;
    line-height: 1.3;
    text-overflow: ellipsis;
    white-space: nowrap;

    @include from('lg') {
      padding-top: 0;
      font-size: 1.1875rem;
    }
  }

  &__list {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));

    @include from('lg') {
      gap: var(--space-xs);
    }
  }

  &__link {
    display: grid;
    place-items: center;
    min-height: 3rem;
    color: var(--color-text-muted);
    font-family: var(--font-display);
    font-size: clamp(0.875rem, 0.8rem + 0.4vw, 1.0625rem);
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    text-decoration: none;

    &:hover {
      color: var(--color-blue);
    }
  }

  // La marca rodea solo la cifra: nunca llega a los años vecinos.
  &__label {
    padding: 0.25rem 0.3rem;
    border-radius: var(--radius);
    transition:
      background-color 0.25s,
      color 0.25s;

    @include from('md') {
      padding: 0.35rem 0.85rem;
    }
  }

  &__link--active .years__label {
    background: var(--color-red);
    color: var(--color-white);
    font-weight: 800;
  }
}
</style>
