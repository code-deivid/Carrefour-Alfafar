<script setup lang="ts">
import { ref } from 'vue'
import ExternalLink from '@/components/ExternalLink.vue'
import SitePlan from '@/components/SitePlan.vue'
import { center } from '@/data/center'

// El mapa es de un tercero: no se solicita nada hasta que el usuario lo pide.
const isMapVisible = ref(false)
</script>

<template>
  <div>
    <template v-if="isMapVisible">
      <iframe
        class="map"
        :src="center.mapEmbedUrl"
        :title="$t('directions.mapFrameTitle')"
        referrerpolicy="strict-origin-when-cross-origin"
      />
      <p class="map-note">
        <ExternalLink :href="center.mapCopyrightUrl" hide-icon>
          {{ $t('directions.mapAttribution') }}
        </ExternalLink>
      </p>
    </template>
    <template v-else>
      <SitePlan />
      <div class="consent">
        <button class="button button--outline" type="button" @click="isMapVisible = true">
          {{ $t('directions.mapLoad') }}
        </button>
        <!-- Aviso breve antes de activar el mapa, con acceso a la política de privacidad. -->
        <p class="map-note">
          {{ $t('directions.mapExternal') }}
          <ExternalLink :href="center.mapPrivacyUrl">{{
            $t('directions.mapPrivacy')
          }}</ExternalLink>
        </p>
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
  gap: var(--space-xs) var(--space-md);
  margin-top: var(--space-md);
}

.map-note {
  margin-top: var(--space-xs);
  color: var(--color-text-muted);
  font-size: 0.8125rem;

  .consent & {
    margin-top: 0;
  }

  :deep(a) {
    color: inherit;
    text-decoration: underline;
    text-underline-offset: 0.15em;

    &:hover {
      color: var(--color-navy);
    }
  }
}
</style>
