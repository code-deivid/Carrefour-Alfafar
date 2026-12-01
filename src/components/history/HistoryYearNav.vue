<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { milestoneYears } from '@/data/history'

const activeYear = ref<number | null>(null)
let observer: IntersectionObserver | undefined

// Se marca el año del capítulo que cruza el centro de la pantalla.
onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        const year = Number(target.getAttribute('data-year'))
        if (isIntersecting) activeYear.value = year
        else if (activeYear.value === year) activeYear.value = null
      }
    },
    { rootMargin: '-50% 0px -50% 0px' },
  )
  for (const chapter of document.querySelectorAll('[data-year]')) observer.observe(chapter)
})
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <nav class="years" :aria-label="$t('history.yearsLabel')">
    <ul class="years__list container">
      <li v-for="{ id, year } in milestoneYears" :key="id">
        <RouterLink
          class="years__link"
          :class="{ 'years__link--active': year === activeYear }"
          :to="{ hash: `#hito-${id}` }"
          :aria-current="year === activeYear ? 'true' : undefined"
        >
          {{ year }}
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>

<style scoped lang="scss">
.years {
  position: sticky;
  z-index: 10;
  top: var(--header-height);
  background: var(--color-white);
  box-shadow: 0 1px 0 var(--color-border);

  &__list {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
  }

  &__link {
    display: grid;
    align-items: center;
    min-height: 3rem;
    border-bottom: 3px solid transparent;
    color: var(--color-text-muted);
    font-family: var(--font-display);
    font-size: clamp(0.9375rem, 0.8rem + 0.6vw, 1.1875rem);
    font-weight: 650;
    font-variant-numeric: tabular-nums;
    text-decoration: none;
    transition:
      color 0.25s,
      border-color 0.25s;

    &:hover {
      color: var(--color-blue);
    }

    &--active {
      border-color: var(--color-red);
      color: var(--color-navy);
    }
  }
}
</style>
