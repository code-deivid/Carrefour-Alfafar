<script setup lang="ts">
import { computed, ref } from 'vue'
import ExternalLink from '@/components/ExternalLink.vue'
import OpeningHours from '@/components/OpeningHours.vue'
import PageHeading from '@/components/PageHeading.vue'
import { useCurrentTime } from '@/composables/useCurrentTime'
import { useFormattedDate } from '@/composables/useFormattedDate'
import { center } from '@/data/center'
import { SCHEDULES_VERIFIED_ON } from '@/data/schedules'
import { scheduleSources } from '@/data/sources'
import { getUpcomingSpecialDays } from '@/utils/areaStatus'

const PREVIEW_DAYS = 6

const now = useCurrentTime()
const formatDate = useFormattedDate()

const areAllDaysVisible = ref(false)
const upcomingDays = computed(() => getUpcomingSpecialDays(now.value))
const visibleDays = computed(() =>
  areAllDaysVisible.value ? upcomingDays.value : upcomingDays.value.slice(0, PREVIEW_DAYS),
)

const dayFormat: Intl.DateTimeFormatOptions = {
  weekday: 'short',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
}
</script>

<template>
  <div>
    <PageHeading :title="$t('schedule.title')" :intro="$t('schedule.intro')" />

    <section class="areas container">
      <OpeningHours heading-level="h2" large />
      <p class="areas__note">
        {{ $t('schedule.storesNote') }}
        <RouterLink class="text-link" to="/tiendas">{{ $t('schedule.storesLink') }}</RouterLink>
      </p>
    </section>

    <section class="special">
      <div class="special__inner container">
        <div>
          <h2 class="section-title">{{ $t('schedule.sundaysTitle') }}</h2>
          <p class="special__text">{{ $t('schedule.sundaysText') }}</p>
          <div class="special__links">
            <ExternalLink class="button" :href="center.officialScheduleUrl">
              {{ $t('schedule.officialCalendar') }}
            </ExternalLink>
            <ExternalLink class="button button--outline" :href="center.hypermarketUrl">
              {{ $t('schedule.hypermarketPage') }}
            </ExternalLink>
          </div>
          <p class="special__verified">
            {{ $t('schedule.verifiedOn', { date: formatDate(SCHEDULES_VERIFIED_ON) }) }}
          </p>
        </div>

        <div v-if="upcomingDays.length > 0">
          <h2 class="special__subtitle">{{ $t('schedule.upcomingTitle') }}</h2>
          <ul class="special__days">
            <li v-for="day in visibleDays" :key="day.date" class="special__day">
              <time class="special__date" :datetime="day.date">
                {{ formatDate(day.date, dayFormat) }}
              </time>
              <span>{{ $t(`schedule.specialDays.${day.nameKey}`) }}</span>
              <span class="special__reason" :class="{ 'special__reason--holiday': day.scope }">
                {{ $t(`schedule.reasons.${day.scope ?? 'reducedHours'}`) }}
              </span>
            </li>
          </ul>
          <button
            v-if="visibleDays.length < upcomingDays.length"
            class="special__more text-link"
            type="button"
            @click="areAllDaysVisible = true"
          >
            {{ $t('schedule.showAll') }}
          </button>
          <p class="special__sources">
            {{ $t('schedule.calendarSources') }}:
            <ExternalLink
              v-for="source in scheduleSources"
              :key="source.id"
              :href="source.url"
              hide-icon
            >
              {{ source.label }}
            </ExternalLink>
          </p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss">
.areas {
  padding-bottom: var(--space-section);

  &__note {
    margin-top: var(--space-lg);
  }
}

.special {
  padding-block: var(--space-section);
  background: var(--color-surface);

  &__inner {
    display: grid;
    gap: var(--space-2xl) clamp(2rem, 6vw, 7rem);

    @include from('lg') {
      grid-template-columns: 1fr 1.25fr;
      align-items: start;
    }
  }

  &__text {
    max-width: 52ch;
    margin-block: var(--space-lg);
    font-size: var(--text-lg);
  }

  &__links {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-sm);
  }

  &__verified,
  &__sources {
    margin-top: var(--space-lg);
    color: var(--color-text-muted);
    font-size: var(--text-sm);
  }

  &__sources {
    display: flex;
    flex-wrap: wrap;
    gap: 0 var(--space-md);

    a {
      padding-block: 0.3rem;
      text-underline-offset: 0.25em;
    }
  }

  &__subtitle {
    margin-bottom: var(--space-md);
    color: var(--color-navy);
    font-size: var(--text-xl);
  }

  &__days {
    border-top: 2px solid var(--color-navy);
  }

  &__day {
    display: grid;
    gap: 0 var(--space-lg);
    padding-block: var(--space-sm);
    border-bottom: 1px solid var(--color-border);

    @include from('md') {
      grid-template-columns: 1.3fr 1fr 11rem;
      align-items: baseline;
    }
  }

  &__date {
    font-weight: 650;

    &::first-letter {
      text-transform: uppercase;
    }
  }

  &__reason {
    color: var(--color-special);
    font-size: var(--text-sm);

    &--holiday {
      color: var(--color-blue);
    }
  }

  &__more {
    min-height: 2.75rem;
    margin-top: var(--space-md);
    padding: 0;
    border: 0;
    background: none;
    text-align: left;
  }
}
</style>
