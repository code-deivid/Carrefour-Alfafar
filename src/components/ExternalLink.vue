<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'

defineProps<{
  href: string
  hideIcon?: boolean
  /** Texto adicional solo para lectores de pantalla, p. ej. el nombre de la tienda. */
  context?: string
}>()
</script>

<template>
  <a class="external-link" :href="href" target="_blank" rel="noopener noreferrer">
    <slot />
    <ArrowUpRight v-if="!hideIcon" class="external-link__icon" aria-hidden="true" />
    <span class="visually-hidden">{{ context }} {{ $t('site.newTab') }}</span>
  </a>
</template>

<style scoped lang="scss">
.external-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35em;

  &__icon {
    width: 1em;
    height: 1em;
  }
}
</style>
