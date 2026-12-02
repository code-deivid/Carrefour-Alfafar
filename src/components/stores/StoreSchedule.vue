<script setup lang="ts">
import { CalendarDays, CalendarRange, Clock } from '@lucide/vue'
import { computed } from 'vue'
import { useFormattedDate } from '@/composables/useFormattedDate'
import { useLocalized } from '@/composables/useLocalized'
import { STORES_VERIFIED_ON } from '@/data/stores'
import type { Store } from '@/types'

const { store } = defineProps<{ store: Store }>()

const formatDate = useFormattedDate()
const localize = useLocalized()

// Solo se muestra lo que publica la ficha: sin «abierto ahora», que no se puede calcular bien.
const regularHours = computed(() => store.hours?.filter(({ days }) => days !== 'openingHolidays'))
const holidayHours = computed(() => store.hours?.find(({ days }) => days === 'openingHolidays'))
</script>

<template>
  <section class="schedule" aria-labelledby="store-schedule-title">
    <h2 id="store-schedule-title" class="schedule__title">{{ $t('storeDetail.hours') }}</h2>

    <template v-if="regularHours?.length">
      <!-- Días habituales y festivos de apertura, en la misma tabla para comparar horas. -->
      <dl class="schedule__rows">
        <div v-for="{ days, ranges } in regularHours" :key="days" class="schedule__row">
          <dt><Clock aria-hidden="true" />{{ $t(`storeDetail.days.${days}`) }}</dt>
          <dd>
            <span v-for="{ opens, closes } in ranges" :key="opens" class="schedule__time">
              {{ $t('schedule.range', { opens, closes }) }}
            </span>
          </dd>
        </div>
        <div class="schedule__row schedule__row--holidays">
          <dt><CalendarDays aria-hidden="true" />{{ $t('storeDetail.holidayHours') }}</dt>
          <dd v-if="holidayHours">
            <span
              v-for="{ opens, closes } in holidayHours.ranges"
              :key="opens"
              class="schedule__time"
            >
              {{ $t('schedule.range', { opens, closes }) }}
            </span>
          </dd>
          <dd v-else class="schedule__missing">{{ $t('storeDetail.notPublished') }}</dd>
        </div>
      </dl>

      <div v-if="store.specialHours?.length" class="schedule__group">
        <h3 class="schedule__label">
          <CalendarRange aria-hidden="true" />
          {{ $t('storeDetail.specialHours') }}
        </h3>
        <ul class="schedule__special">
          <li v-for="(entry, index) in store.specialHours" :key="index">
            {{ localize(entry) }}
          </li>
        </ul>
      </div>
    </template>

    <p v-else class="schedule__empty">{{ $t('storeDetail.noHours') }}</p>

    <p class="schedule__note">
      <template v-if="store.hours">
        {{ $t('storeDetail.hoursSource', { date: formatDate(STORES_VERIFIED_ON) }) }}
      </template>
      <RouterLink class="text-link" to="/horarios">{{
        $t('storeDetail.centerSchedule')
      }}</RouterLink>
    </p>
  </section>
</template>

<style scoped lang="scss">
.schedule {
  &__title {
    padding-bottom: var(--space-sm);
    border-bottom: 2px solid var(--color-navy);
    color: var(--color-navy);
    font-size: var(--text-xl);
    letter-spacing: -0.02em;
  }

  &__group {
    padding-block: var(--space-md);
    border-bottom: 1px solid var(--color-border);
  }

  &__label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--color-text-muted);
    font-family: var(--font-text);
    font-size: var(--text-sm);
    font-weight: 600;
    letter-spacing: 0;

    svg {
      width: 1.05rem;
      height: 1.05rem;
      color: var(--color-blue);
    }
  }

  &__rows {
    display: grid;
  }

  &__row {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: baseline;
    gap: 0.25rem var(--space-md);
    padding-block: var(--space-sm);
    border-bottom: 1px solid var(--color-border);

    dt {
      display: flex;
      align-items: center;
      gap: 0.55rem;
      font-weight: 500;

      svg {
        width: 1.05rem;
        height: 1.05rem;
        flex: none;
        color: var(--color-blue);
        transform: translateY(0.05em);
      }
    }

    dd {
      display: grid;
      justify-items: end;
    }
  }

  &__missing {
    color: var(--color-text-muted);
    font-size: var(--text-sm);
  }

  &__special {
    display: grid;
    gap: var(--space-xs);
    margin-top: var(--space-xs);
  }

  &__empty {
    padding-block: var(--space-md);
    border-bottom: 1px solid var(--color-border);
  }

  &__note {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem var(--space-md);
    margin-top: var(--space-sm);
    color: var(--color-text-muted);
    font-size: var(--text-sm);

    .text-link {
      display: inline-flex;
      align-items: center;
      min-height: 2.75rem;
    }
  }
}
</style>
