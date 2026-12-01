<script setup lang="ts">
import { ref } from 'vue'
import SitePlan from '@/components/SitePlan.vue'
import { center } from '@/data/center'

// El mapa es de un tercero: no se solicita nada hasta que el usuario lo pide.
const isMapVisible = ref(false)
</script>

<template>
  <div>
    <iframe
      v-if="isMapVisible"
      class="map"
      :src="center.mapEmbedUrl"
      :title="$t('directions.mapFrameTitle')"
      referrerpolicy="strict-origin-when-cross-origin"
    />
    <template v-else>
      <SitePlan />
      <div class="consent">
        <button class="button button--outline" type="button" @click="isMapVisible = true">
          {{ $t('directions.mapLoad') }}
        </button>
        <p class="consent__text">{{ $t('directions.mapConsent') }}</p>
      </div>
    </template>
  </div>
</template>

<style scoped lang="scss">
.map {
  display: block;
  width: 100%;
  height: 100%;
  min-height: 30rem;
  border: 0;
  border-radius: var(--radius);
}

.consent {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-sm) var(--space-lg);
  margin-top: var(--space-md);

  &__text {
    flex: 1 1 16rem;
    color: var(--color-text-muted);
    font-size: var(--text-sm);
  }
}
</style>
