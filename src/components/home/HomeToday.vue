<script setup lang="ts">
import { computed } from 'vue'
import OpeningHours from '@/components/OpeningHours.vue'
import { useCurrentTime } from '@/composables/useCurrentTime'
import { useFormattedDate } from '@/composables/useFormattedDate'
import { toMadridDateTime } from '@/utils/madridTime'

const now = useCurrentTime()
const formatDate = useFormattedDate()
const today = computed(() =>
  formatDate(toMadridDateTime(now.value).date, { weekday: 'long', day: 'numeric', month: 'long' }),
)
</script>

<template>
  <section class="today container">
    <div>
      <h2 class="section-title">{{ $t('home.today.title') }}</h2>
      <p class="today__date">{{ today }}</p>
      <RouterLink class="text-link" to="/horarios">{{ $t('home.today.scheduleLink') }}</RouterLink>
    </div>
    <OpeningHours />
  </section>
</template>

<style scoped lang="scss">
.today {
  display: grid;
  gap: var(--space-xl) clamp(2rem, 6vw, 6rem);
  padding-block: var(--space-section);

  @include from('lg') {
    grid-template-columns: 1fr 2fr;
  }

  &__date {
    margin-block: var(--space-sm) var(--space-md);
    font-size: var(--text-xl);

    &::first-letter {
      text-transform: uppercase;
    }
  }
}
</style>
