<script setup lang="ts">
import { useFormattedNumber } from '@/composables/useFormattedNumber'
import { figures2016 } from '@/data/history'

const activities = ['decoration', 'fashion', 'tastings'] as const

const formatNumber = useFormattedNumber()
</script>

<template>
  <div>
    <!-- Las cifras van dentro de frases para que siempre lleven su año. -->
    <div class="figures">
      <h3 class="visually-hidden">{{ $t('history.figures.title') }}</h3>
      <i18n-t class="figures__lead" keypath="history.figures.store" tag="p">
        <template #staff>
          <strong>{{ figures2016.storeStaff }}</strong>
        </template>
        <template #area>
          <strong>{{ formatNumber(figures2016.salesArea) }}&nbsp;m²</strong>
        </template>
      </i18n-t>
      <div class="figures__details">
        <i18n-t keypath="history.figures.region" tag="p">
          <template #regional>
            <strong>{{ formatNumber(figures2016.regionalStaff) }}</strong>
          </template>
          <template #founding>
            <strong>{{ figures2016.foundingStaff }}</strong>
          </template>
        </i18n-t>
        <i18n-t keypath="history.figures.suppliers" tag="p">
          <template #suppliers>
            <strong>{{ figures2016.valencianSuppliers }}</strong>
          </template>
        </i18n-t>
        <p class="figures__note">{{ $t('history.figures.note') }}</p>
      </div>
    </div>

    <div class="popup">
      <h3 class="popup__title">{{ $t('history.popUp.title') }}</h3>
      <p class="popup__text">{{ $t('history.popUp.text') }}</p>
      <ul class="popup__activities">
        <li v-for="activity in activities" :key="activity">
          {{ $t(`history.popUp.activities.${activity}`) }}
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped lang="scss">
.figures {
  display: grid;
  gap: var(--space-lg) clamp(2rem, 5vw, 5rem);
  margin-top: clamp(3rem, 2rem + 4vw, 6rem);

  @include from('lg') {
    grid-template-columns: 2.1fr 1fr;
  }

  strong {
    color: var(--color-blue);
    font-weight: 800;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  &__lead {
    max-width: 18ch;
    color: var(--color-navy);
    font-family: var(--font-display);
    font-size: clamp(2.125rem, 1.2rem + 4.2vw, 5rem);
    font-weight: 650;
    line-height: 1.06;
    letter-spacing: -0.035em;
  }

  &__details {
    display: grid;
    align-content: end;
    gap: var(--space-md);
    font-size: var(--text-lg);
  }

  &__note {
    padding-top: var(--space-md);
    border-top: 1px solid var(--color-border);
    color: var(--color-text-muted);
    font-size: var(--text-sm);
  }
}

.popup {
  display: grid;
  gap: var(--space-md) clamp(2rem, 5vw, 5rem);
  margin-top: clamp(3.5rem, 2rem + 5vw, 7rem);
  padding-top: var(--space-xl);
  border-top: 2px solid var(--color-navy);

  @include from('lg') {
    grid-template-columns: 1fr 1fr;
  }

  &__title {
    max-width: 16ch;
    color: var(--color-navy);
    font-size: var(--text-3xl);
  }

  &__text {
    font-size: var(--text-lg);
  }

  &__activities {
    display: grid;
    margin-top: var(--space-md);

    @include from('lg') {
      grid-template-columns: repeat(3, auto);
      justify-content: space-between;
      gap: var(--space-lg);
      grid-column: 1 / -1;
    }

    li {
      padding-block: 0.4rem;
      color: var(--color-blue);
      font-family: var(--font-display);
      font-size: var(--text-xl);
      font-weight: 700;
      letter-spacing: -0.02em;
    }
  }
}
</style>
