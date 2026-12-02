<script setup lang="ts">
import { ChevronDown } from '@lucide/vue'
import ExternalLink from '@/components/ExternalLink.vue'
import { solarPlant } from '@/data/history'
import { getSource } from '@/data/sources'
import type { Milestone, MilestoneLayout } from '@/types'

const { layout = 'split' } = defineProps<{
  milestone: Milestone
  active: boolean
  layout?: MilestoneLayout
}>()
</script>

<template>
  <section
    :id="`hito-${milestone.id}`"
    class="milestone"
    :class="[`milestone--${layout}`, { 'milestone--active': active }]"
  >
    <div class="milestone__grid container">
      <p class="milestone__rail">
        <span class="milestone__year">{{ milestone.year }}</span>
      </p>

      <div class="milestone__content">
        <div class="milestone__intro">
          <h2 class="milestone__title">{{ $t(`history.milestones.${milestone.id}.title`) }}</h2>
          <div class="milestone__body">
            <p class="milestone__text">
              {{
                $t(`history.milestones.${milestone.id}.text`, { battery: solarPlant.batteryKwh })
              }}
            </p>
            <slot name="action" />
            <details class="sources">
              <summary class="sources__toggle">
                {{ $t('history.sourcesLabel') }}
                <ChevronDown class="sources__icon" aria-hidden="true" />
              </summary>
              <ul class="sources__list">
                <li v-for="sourceId in milestone.sourceIds" :key="sourceId">
                  <ExternalLink :href="getSource(sourceId).url">
                    {{ getSource(sourceId).label }}
                  </ExternalLink>
                </li>
              </ul>
            </details>
          </div>
          <slot name="media" />
        </div>
        <slot />
      </div>
    </div>
    <slot name="closing" />
  </section>
</template>

<style scoped lang="scss">
.milestone {
  --title-color: var(--color-navy);
  --year-color: var(--color-text-muted);
  --year-active-color: var(--color-blue);
  --muted-color: var(--color-text-muted);

  // Se suma al scroll-padding de la página para quedar justo bajo la cronología.
  scroll-margin-top: 2.5rem;

  &__grid {
    display: grid;
    // Columna con mínimo 0: una tira desplazable (miniaturas) no ensancha la página.
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-sm) clamp(2rem, 4vw, 4rem);
    padding-block: clamp(3.5rem, 2rem + 6vw, 8rem);

    @include from('lg') {
      grid-template-columns: 8.5rem minmax(0, 1fr);
    }
  }

  // El año acompaña al texto mientras dura su capítulo.
  &__year {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    color: var(--year-color);
    font-family: var(--font-display);
    font-size: clamp(1.5rem, 1.3rem + 0.8vw, 2.125rem);
    font-weight: 750;
    line-height: 1;
    letter-spacing: -0.02em;
    font-variant-numeric: tabular-nums;
    transition: color 0.3s;

    @include from('lg') {
      position: sticky;
      top: calc(var(--header-height) + 4rem + var(--space-xl));
      padding-top: 0.35em;
    }
  }

  // El capítulo en pantalla se marca solo con el color del año.
  &--active &__year {
    color: var(--year-active-color);
  }

  &__intro {
    display: grid;
    gap: var(--space-md) clamp(2rem, 4vw, 4.5rem);

    @include from('lg') {
      grid-template-columns: 1fr 1fr;
    }
  }

  &__title {
    color: var(--title-color);
    font-size: var(--text-3xl);
  }

  &__body {
    max-width: 52ch;
  }

  &__text {
    font-size: var(--text-lg);
  }

  // La imagen manda: el texto en una columna estrecha a su izquierda.
  &--opening &__intro {
    @include from('lg') {
      grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.6fr);
      grid-template-rows: auto 1fr;
      align-items: start;
    }
  }

  &--opening &__body {
    @include from('lg') {
      display: flex;
      flex-direction: column;
      height: 100%;
    }
  }

  // El titular ocupa el ancho y el texto entra por la derecha.
  &--headline &__title {
    max-width: 14ch;
    font-size: var(--text-4xl);

    @include from('lg') {
      grid-column: 1 / -1;
    }
  }

  &--headline &__body {
    @include from('lg') {
      grid-column: 2;
      grid-row: 2;
    }
  }

  // La foto ocupa el hueco bajo el titular, a la izquierda del texto.
  &--headline &__intro > :deep(figure) {
    @include from('lg') {
      grid-column: 1;
      grid-row: 2;
    }
  }

  // Capítulos blancos consecutivos: una línea los separa.
  &--split + &--split &__grid,
  &--headline + &--split &__grid {
    position: relative;

    &::before {
      position: absolute;
      top: 0;
      right: var(--gutter);
      left: var(--gutter);
      border-top: 1px solid var(--color-border);
      content: '';
    }
  }

  &--quiet,
  &--closing {
    --title-color: var(--color-white);
    --year-active-color: var(--color-white);

    color: var(--color-white);

    :focus-visible {
      @include focus-ring(var(--color-white));
    }
  }

  // 2024 se cuenta con más espacio, sin imágenes y sin adornos.
  &--quiet {
    --year-color: var(--color-on-navy);
    --muted-color: var(--color-on-navy);

    background: var(--color-navy);
  }

  &--quiet &__grid {
    padding-block: clamp(5.5rem, 4rem + 7vw, 11rem);
  }

  &--closing {
    --year-color: var(--color-on-blue);
    --muted-color: var(--color-on-blue);

    overflow: clip;
    background: var(--color-blue);
  }

  &--closing &__grid {
    padding-bottom: 0;
  }

  &--closing &__title {
    font-size: var(--text-4xl);
  }
}

.sources {
  margin-top: var(--space-md);
  color: var(--muted-color);
  font-size: var(--text-sm);

  &__toggle {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    min-height: 2rem;
    cursor: pointer;
    list-style: none;

    &::-webkit-details-marker {
      display: none;
    }

    &:hover {
      text-decoration: underline;
      text-underline-offset: 0.25em;
    }
  }

  &__icon {
    width: 1rem;
    height: 1rem;
    transition: rotate 0.25s var(--ease-out);
  }

  &[open] &__icon {
    rotate: 180deg;
  }

  &__list a {
    display: inline-block;
    padding-block: 0.3rem;
    line-height: 1.4;
    text-underline-offset: 0.25em;
    overflow-wrap: anywhere;

    :deep(svg) {
      display: inline;
      margin-left: 0.2em;
      vertical-align: -0.1em;
    }
  }
}
</style>
