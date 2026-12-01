<script setup lang="ts">
import AerialComparator from '@/components/AerialComparator.vue'
import AerialTimeline from '@/components/AerialTimeline.vue'
import HistoryFigures from '@/components/history/HistoryFigures.vue'
import HistoryMilestone from '@/components/history/HistoryMilestone.vue'
import HistoryYearNav from '@/components/history/HistoryYearNav.vue'
import SolarPanels from '@/components/history/SolarPanels.vue'
import PageHeading from '@/components/PageHeading.vue'
import ResponsiveImage from '@/components/ResponsiveImage.vue'
import { milestones } from '@/data/history'
import { images } from '@/data/images'
import type { MilestoneLayout } from '@/types'

const layouts: Record<string, MilestoneLayout> = {
  opening: 'opening',
  dana: 'quiet',
  reopening: 'headline',
  energy: 'title',
  fiftyYears: 'closing',
}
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
      <HistoryYearNav />
      <template v-for="milestone in milestones" :key="milestone.id">
        <HistoryMilestone :milestone="milestone" :layout="layouts[milestone.id]">
          <div v-if="milestone.id === 'carrefour'" class="flights">
            <h3 class="flights__title">{{ $t('history.flights.title') }}</h3>
            <AerialTimeline />
          </div>
          <HistoryFigures v-else-if="milestone.id === 'fortyYears'" />
          <SolarPanels v-else-if="milestone.id === 'energy'" />

          <template v-if="milestone.id === 'fiftyYears'" #action>
            <RouterLink class="closing__link button button--light" to="/#planifica">
              {{ $t('home.hero.plan') }}
            </RouterLink>
          </template>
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

        <!-- Lámina aparte: es de 2020, no ilustra la tienda efímera de 2016. -->
        <figure v-if="milestone.id === 'fortyYears'" class="exterior container">
          <ResponsiveImage
            class="exterior__image"
            :image="images.exterior"
            :alt="$t('history.exterior.alt')"
            sizes="(min-width: 1024px) 85vw, 150vw"
          />
          <figcaption>
            <strong class="exterior__year">2020</strong>
            <span class="photo-credit">{{ $t('history.exterior.caption') }}</span>
          </figcaption>
        </figure>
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

.exterior {
  display: grid;
  gap: var(--space-xs) var(--space-xl);
  padding-bottom: clamp(3.5rem, 2rem + 5vw, 7.5rem);

  @include from('lg') {
    grid-template-columns: 2.2fr 1fr;
    align-items: end;
  }

  &__year {
    display: block;
    color: var(--color-navy);
    font-family: var(--font-display);
    font-size: var(--text-xl);
    font-weight: 750;
  }

  // El encuadre se centra en la cubierta.
  &__image {
    width: 100%;
    aspect-ratio: 5 / 4;
    border-radius: var(--radius);
    object-fit: cover;
    object-position: 0 50%;

    @include reveal-on-scroll;

    @include from('md') {
      aspect-ratio: 3 / 2;
    }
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
  margin-top: clamp(3rem, 2rem + 4vw, 6rem);

  &__title {
    margin-bottom: var(--space-md);
    color: var(--color-navy);
    font-size: var(--text-xl);
  }
}
</style>
