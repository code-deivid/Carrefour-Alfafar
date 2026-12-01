<script setup lang="ts">
import ExternalLink from '@/components/ExternalLink.vue'
import { solarPlant } from '@/data/history'
import { getSource } from '@/data/sources'
import type { Milestone, MilestoneLayout } from '@/types'

const { layout = 'split' } = defineProps<{
  milestone: Milestone
  layout?: MilestoneLayout
}>()
</script>

<template>
  <section
    :id="`hito-${milestone.id}`"
    class="milestone"
    :class="`milestone--${layout}`"
    :data-year="milestone.year"
  >
    <div class="container">
      <div class="milestone__intro">
        <!-- El segundo hito de un mismo año no repite la cifra. -->
        <p v-if="layout !== 'title'" class="milestone__year">{{ milestone.year }}</p>
        <h2 class="milestone__title">{{ $t(`history.milestones.${milestone.id}.title`) }}</h2>
        <div class="milestone__body">
          <p class="milestone__text">
            {{ $t(`history.milestones.${milestone.id}.text`, { battery: solarPlant.batteryKwh }) }}
          </p>
          <slot name="action" />
          <div class="milestone__sources">
            <p>{{ $t('history.sourcesLabel') }}</p>
            <ul>
              <li v-for="sourceId in milestone.sourceIds" :key="sourceId">
                <ExternalLink :href="getSource(sourceId).url" hide-icon>
                  {{ getSource(sourceId).label }}
                </ExternalLink>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <slot />
    </div>
    <slot name="closing" />
  </section>
</template>

<style scoped lang="scss">
.milestone {
  --year-color: var(--color-blue);
  --title-color: var(--color-navy);
  --muted-color: var(--color-text-muted);

  padding-block: clamp(3.5rem, 2rem + 5vw, 7.5rem);
  scroll-margin-top: calc(var(--header-height) + 3rem);

  &__intro {
    display: grid;
    gap: var(--space-sm) clamp(2rem, 5vw, 5rem);
  }

  &__year {
    margin-bottom: var(--space-sm);
    color: var(--year-color);
    font-family: var(--font-display);
    font-size: clamp(5.5rem, 2rem + 14vw, 15rem);
    font-weight: 800;
    line-height: 0.78;
    letter-spacing: -0.04em;
    text-indent: -0.03em;
    font-variant-numeric: lining-nums;
  }

  &__body {
    max-width: 54ch;
  }

  &__title {
    color: var(--title-color);
    font-size: var(--text-2xl);
  }

  &__text {
    font-size: var(--text-lg);
  }

  &__sources {
    display: flex;
    align-items: baseline;
    gap: 0.75em;
    margin-top: var(--space-md);
    color: var(--muted-color);
    font-size: var(--text-sm);

    a {
      padding-block: 0.3rem;
      text-underline-offset: 0.25em;
    }
  }

  // Cifra a la izquierda; título y texto a la derecha.
  &--split,
  &--quiet,
  &--closing {
    .milestone__intro {
      @include from('lg') {
        grid-template-columns: 1.15fr 1fr;
        grid-template-rows: auto 1fr;
        align-items: start;
      }
    }

    .milestone__year {
      @include from('lg') {
        grid-row: 1 / 3;
        margin-bottom: 0;
      }
    }
  }

  // 1976: la cifra ocupa todo el ancho y abre la historia.
  &--opening {
    .milestone__year {
      margin-bottom: clamp(1.5rem, 1rem + 3vw, 3.5rem);
      font-size: min(45vw, 43rem);
    }

    .milestone__intro {
      @include from('lg') {
        grid-template-columns: 1fr 1.4fr;
      }
    }

    .milestone__year {
      @include from('lg') {
        grid-column: 1 / -1;
      }
    }

    .milestone__title {
      font-size: var(--text-3xl);
    }
  }

  // El titular manda y el año lo acompaña.
  &--headline {
    padding-bottom: 0;

    .milestone__intro {
      @include from('lg') {
        grid-template-columns: 1.15fr 1fr;
      }
    }

    .milestone__year,
    .milestone__title {
      grid-column: 1 / -1;
    }

    .milestone__year {
      font-size: clamp(2.5rem, 2rem + 2vw, 4rem);
      line-height: 1;
    }

    .milestone__title {
      max-width: 12ch;
      font-size: clamp(3.25rem, 2rem + 6vw, 8rem);
      line-height: 0.95;
    }

    .milestone__body {
      margin-top: var(--space-md);

      @include from('lg') {
        grid-column: 2;
      }
    }
  }

  &--title {
    .milestone__intro {
      @include from('lg') {
        grid-template-columns: 1.15fr 1fr;
        align-items: start;
      }
    }

    .milestone__title {
      font-size: var(--text-3xl);
    }
  }

  &--opening,
  &--closing,
  &--quiet {
    --year-color: var(--color-white);
    --title-color: var(--color-white);

    color: var(--color-white);

    :focus-visible {
      @include focus-ring(var(--color-white));
    }
  }

  &--opening,
  &--closing {
    --muted-color: var(--color-on-blue);

    background: var(--color-blue);
  }

  &--closing {
    padding-bottom: 0;
    overflow: clip;
  }

  // 2024 se cuenta con más espacio, sin imágenes y sin adornos.
  &--quiet {
    --muted-color: var(--color-on-navy);

    padding-block: clamp(6rem, 4rem + 8vw, 12rem);
    background: var(--color-navy);
  }
}
</style>
