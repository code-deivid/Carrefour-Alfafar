<script setup lang="ts">
import { computed } from 'vue'
import AreaStatusLabel from '@/components/AreaStatusLabel.vue'
import { useCurrentTime } from '@/composables/useCurrentTime'
import { areaSchedules } from '@/data/schedules'
import { getAreaStatus } from '@/utils/areaStatus'

const { large = false, headingLevel = 'h3' } = defineProps<{
  /** Versión de la página de horarios: cifras mayores y motivo del horario especial. */
  large?: boolean
  headingLevel?: 'h2' | 'h3'
}>()

const now = useCurrentTime()
const areas = computed(() =>
  areaSchedules.map((area) => ({ ...area, status: getAreaStatus(area, now.value) })),
)
</script>

<template>
  <ul class="hours" :class="{ 'hours--large': large }">
    <li v-for="area in areas" :key="area.id" class="hours__area">
      <div>
        <component :is="headingLevel" class="hours__name">
          {{ $t(`schedule.areas.${area.id}`) }}
        </component>
        <p class="hours__status"><AreaStatusLabel :status="area.status" /></p>
        <p v-if="large && area.status.kind === 'special'" class="hours__reason">
          {{ $t(`schedule.specialReasons.${area.status.reason}`) }}
        </p>
      </div>
      <p class="hours__range">
        <span class="hours__time">
          {{ $t('schedule.range', { opens: area.opens, closes: area.closes }) }}
        </span>
        <span class="hours__days">{{ $t('schedule.weekdays') }}</span>
      </p>
    </li>
  </ul>
</template>

<style scoped lang="scss">
.hours {
  border-top: 2px solid var(--color-navy);

  &__area {
    display: grid;
    gap: var(--space-sm) var(--space-lg);
    padding-block: clamp(1.1rem, 0.8rem + 1vw, 1.75rem);
    border-bottom: 1px solid var(--color-border);

    @include from('md') {
      grid-template-columns: 1fr auto;
      align-items: center;
    }
  }

  &__name {
    color: var(--color-navy);
    font-size: var(--text-xl);
    font-weight: 700;
    letter-spacing: -0.015em;
  }

  &__status {
    margin-top: 0.35rem;
  }

  &__range {
    display: grid;

    @include from('md') {
      justify-items: end;
    }
  }

  &__time {
    color: var(--color-blue);
    font-family: var(--font-display);
    font-size: clamp(2.25rem, 1.6rem + 2.4vw, 3.5rem);
    font-weight: 800;
    line-height: 1.05;
    letter-spacing: -0.035em;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  &__days,
  &__reason {
    color: var(--color-text-muted);
    font-size: var(--text-sm);
  }

  &--large {
    .hours__area {
      padding-block: clamp(1.5rem, 1rem + 2vw, 2.75rem);
    }

    .hours__name {
      font-size: var(--text-2xl);
    }

    .hours__time {
      font-size: clamp(3rem, 2rem + 5vw, 6rem);
    }
  }
}
</style>
