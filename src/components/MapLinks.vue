<script setup lang="ts">
import ExternalLink from '@/components/ExternalLink.vue'
import { center } from '@/data/center'
</script>

<template>
  <div class="map-links">
    <ExternalLink class="button button--red" :href="center.googleMapsUrl">
      {{ $t('directions.googleMaps') }}
    </ExternalLink>
    <ExternalLink class="button button--outline" :href="center.appleMapsUrl">
      {{ $t('directions.appleMaps') }}
    </ExternalLink>
  </div>
</template>

<style scoped lang="scss">
.map-links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
}
</style>
