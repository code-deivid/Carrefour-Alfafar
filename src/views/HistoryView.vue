<script setup lang="ts">
import AerialComparator from '@/components/AerialComparator.vue'
import AerialTimeline from '@/components/AerialTimeline.vue'
import HistoryFigures from '@/components/history/HistoryFigures.vue'
import HistoryMilestone from '@/components/history/HistoryMilestone.vue'
import HistoryYearNav from '@/components/history/HistoryYearNav.vue'
import EnergyDiagram from '@/components/history/EnergyDiagram.vue'
import PageHeading from '@/components/PageHeading.vue'
import ResponsiveImage from '@/components/ResponsiveImage.vue'
import { useActiveMilestone } from '@/composables/useActiveMilestone'
import { milestones } from '@/data/history'
import { images } from '@/data/images'
import { getStorePhoto } from '@/data/storePhotos'
import type { MilestoneLayout } from '@/types'

const layouts: Record<string, MilestoneLayout> = {
  opening: 'opening',
  dana: 'quiet',
  reopening: 'headline',
  fiftyYears: 'closing',
}

const { activeMilestone, goTo } = useActiveMilestone()

// El mural de la reapertura aparece en la foto del hipermercado (aportada por el desarrollador).
const muralPhoto = getStorePhoto('hipermercado-carrefour')

const openingFacts = ['opened', 'sign', 'today'] as const
</script>

<template>
  <div>
    <PageHeading :title="$t('history.title')" :intro="$t('history.intro')" />

    <section class="prologue container">
      <AerialComparator class="prologue__comparator" />
      <div class="prologue__text">
        <h2 class="prologue__title">{{ $t('history.prologue.title') }}</h2>
        <p>{{ $t('history.prologue.text') }}</p>
      </div>
    </section>

    <div>
      <HistoryYearNav :active="activeMilestone" @select="goTo" />
      <template v-for="milestone in milestones" :key="milestone.id">
        <HistoryMilestone
          :milestone="milestone"
          :layout="layouts[milestone.id]"
          :active="milestone.id === activeMilestone.id"
        >
          <template #media>
            <figure v-if="milestone.id === 'opening'" class="plate">
              <ResponsiveImage
                class="plate__image"
                :image="images.continente"
                :alt="$t('history.openingAlt')"
                sizes="(min-width: 1024px) 52vw, 100vw"
              />
              <figcaption class="photo-credit">{{ $t('history.openingPhoto') }}</figcaption>
            </figure>
            <figure v-else-if="milestone.id === 'reopening' && muralPhoto" class="mural">
              <img
                class="mural__image"
                :src="muralPhoto.src"
                :alt="$t('history.reopeningPhoto.alt')"
                width="1000"
                height="750"
                loading="lazy"
                decoding="async"
              />
              <figcaption class="photo-credit">
                {{ $t('history.reopeningPhoto.caption') }}
              </figcaption>
            </figure>
          </template>
          <template #action>
            <dl v-if="milestone.id === 'opening'" class="facts">
              <div v-for="fact in openingFacts" :key="fact" class="facts__row">
                <dt>{{ $t(`history.openingFacts.${fact}`) }}</dt>
                <dd>{{ $t(`history.openingFacts.${fact}Value`) }}</dd>
              </div>
            </dl>
            <RouterLink
              v-else-if="milestone.id === 'fiftyYears'"
              class="closing__link button button--light"
              to="/#planifica"
            >
              {{ $t('home.hero.plan') }}
            </RouterLink>
          </template>

          <div v-if="milestone.id === 'carrefour'" class="flights">
            <h3 class="flights__title">{{ $t('history.flights.title') }}</h3>
            <AerialTimeline />
          </div>
          <HistoryFigures v-else-if="milestone.id === 'fortyYears'" />
          <EnergyDiagram v-else-if="milestone.id === 'energy'" />

          <template #closing>
            <figure v-if="milestone.id === 'fiftyYears'" class="closing">
              <ResponsiveImage
                class="closing__image"
                :image="images.hero"
                :alt="$t('home.hero.photoAlt')"
                sizes="(min-width: 1024px) 72vw, 118vw"
              />
              <figcaption class="closing__credit">{{ $t('home.hero.photoCredit') }}</figcaption>
            </figure>
          </template>
        </HistoryMilestone>
      </template>
    </div>
  </div>
</template>

<style scoped lang="scss">
.prologue {
  padding-bottom: var(--space-3xl);

  &__comparator {
    aspect-ratio: 4 / 5;
    border-radius: var(--radius);

    @include from('md') {
      aspect-ratio: 16 / 9;
      width: 100%;
      max-height: 46rem;
    }
  }

  &__text {
    display: grid;
    gap: var(--space-xs) var(--space-2xl);
    margin-top: var(--space-lg);
    font-size: var(--text-lg);

    @include from('lg') {
      grid-template-columns: 1.15fr 1fr;
      align-items: baseline;
    }
  }

  &__title {
    color: var(--color-navy);
    font-size: var(--text-2xl);
  }
}

.plate {
  @include from('lg') {
    grid-row: 1 / 3;
    grid-column: 2;
  }

  &__image {
    width: 100%;
    aspect-ratio: 1119 / 687;
    border-radius: var(--radius);
    object-fit: cover;
  }

  .photo-credit {
    margin-top: var(--space-sm);
  }
}

// Datos de la apertura: filas con filete, como una ficha.
.facts {
  margin-block: var(--space-lg) var(--space-xs);
  border-top: 2px solid var(--color-navy);

  @include from('lg') {
    margin-top: auto;
  }

  &__row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: var(--space-md);
    padding-block: 0.7rem;
    border-bottom: 1px solid var(--color-border);
  }

  dt {
    color: var(--color-text-muted);
    font-size: var(--text-sm);
  }

  dd {
    color: var(--color-navy);
    font-family: var(--font-display);
    font-weight: 700;
    text-align: right;
  }
}

.mural {
  &__image {
    width: 100%;
    aspect-ratio: 4 / 3;
    border-radius: var(--radius);
    object-fit: cover;
    // El mural está en la mitad derecha de la foto.
    object-position: 100% 50%;
  }

  .photo-credit {
    margin-top: var(--space-sm);
  }
}

// Contracubierta: vuelve el edificio de la portada.
.closing {
  position: relative;
  margin-top: var(--space-2xl);

  &__link {
    margin-top: var(--space-lg);
  }

  &__image {
    width: 118%;
    max-width: none;
    margin-left: -18%;

    @include from('lg') {
      width: 72%;
      margin-left: 0;
    }
  }

  &__credit {
    padding: var(--space-xs) var(--gutter);
    background: var(--color-navy);
    color: var(--color-on-navy);
    font-size: 0.8125rem;

    @include from('lg') {
      position: absolute;
      right: max(var(--gutter), (100vw - var(--container)) / 2);
      bottom: var(--space-md);
      max-width: 13rem;
      padding: 0;
      background: none;
      color: var(--color-on-blue);
      text-align: right;
    }
  }
}

.flights {
  margin-top: clamp(2.5rem, 2rem + 2vw, 4rem);

  &__title {
    margin-bottom: var(--space-md);
    color: var(--color-navy);
    font-size: var(--text-xl);
  }
}
</style>
