<script setup lang="ts">
import CopyAddressButton from '@/components/CopyAddressButton.vue'
import MapLinks from '@/components/MapLinks.vue'
import SitePlan from '@/components/SitePlan.vue'
import { center } from '@/data/center'
</script>

<template>
  <section id="planifica" class="plan section">
    <div class="plan__inner container">
      <div class="plan__info">
        <h2 class="section-title">{{ $t('home.plan.title') }}</h2>
        <address class="plan__address">
          {{ center.streetAddress }}<br />{{ center.postalAddress }}
        </address>
        <CopyAddressButton />
        <MapLinks />
        <RouterLink class="text-link" to="/como-llegar">
          {{ $t('home.plan.directionsLink') }}
        </RouterLink>
      </div>
      <SitePlan class="plan__site" />
    </div>
  </section>
</template>

<style scoped lang="scss">
.plan {
  &__inner {
    display: grid;
    gap: var(--space-xl) clamp(2rem, 5vw, 5rem);

    @include from('lg') {
      grid-template-columns: 1fr 1.4fr;
      align-items: center;
    }
  }

  &__info {
    display: grid;
    justify-items: start;
    gap: var(--space-md);
  }

  &__address {
    margin-top: var(--space-sm);
    font-size: var(--text-xl);
    font-style: normal;
    line-height: 1.35;
  }
}
</style>
