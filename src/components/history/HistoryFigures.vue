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
      <i18n-t class="figures__lead" scope="global" keypath="history.figures.store" tag="p">
        <template #staff>
          <strong>{{ figures2016.storeStaff }}</strong>
        </template>
        <template #area>
          <strong>{{ formatNumber(figures2016.salesArea) }}&nbsp;m²</strong>
        </template>
      </i18n-t>
      <div class="figures__details">
        <i18n-t scope="global" keypath="history.figures.region" tag="p">
          <template #regional>
            <strong>{{ formatNumber(figures2016.regionalStaff) }}</strong>
          </template>
          <template #founding>
            <strong>{{ figures2016.foundingStaff }}</strong>
          </template>
        </i18n-t>
        <i18n-t scope="global" keypath="history.figures.suppliers" tag="p">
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
  gap: var(--space-lg) clamp(2rem, 4vw, 4.5rem);
  margin-top: clamp(2.5rem, 2rem + 2vw, 4rem);

  @include from('lg') {
    grid-template-columns: 1fr 1fr;
  }

  strong {
    color: var(--color-blue);
    font-weight: 800;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  &__lead {
    max-width: 22ch;
    color: var(--color-navy);
    font-family: var(--font-display);
    font-size: var(--text-2xl);
    font-weight: 600;
    line-height: 1.2;
    letter-spacing: -0.02em;
  }

  &__details {
    display: grid;
    align-content: start;
    gap: var(--space-md);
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
  margin-top: clamp(2.5rem, 2rem + 2vw, 4rem);
  padding: clamp(1.5rem, 1rem + 2.5vw, 3rem);
  border-radius: var(--radius);
  background: var(--color-sky);

  @include from('lg') {
    grid-template-columns: 1fr 1fr;
  }

  &__title {
    max-width: 16ch;
    color: var(--color-navy);
    font-size: var(--text-2xl);
  }

  &__text {
    font-size: var(--text-lg);
  }

  &__activities {
    display: grid;
    margin-top: var(--space-md);

    @include from('lg') {
      grid-template-columns: repeat(3, auto);
      justify-content: start;
      gap: var(--space-lg);
      grid-column: 1 / -1;
    }

    li {
      padding-block: 0.4rem;
      color: var(--color-navy);
      font-weight: 600;
    }
  }
}
</style>
