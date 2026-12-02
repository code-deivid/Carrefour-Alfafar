<script setup lang="ts">
import type { SocialNetwork } from '@/types'

defineProps<{ network: SocialNetwork }>()
</script>

<!-- Lucide ya no incluye logotipos de marcas: se dibujan aquí con su mismo trazo. -->
<template>
  <svg
    class="social-icon"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <template v-if="network === 'facebook'">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </template>
    <template v-else-if="network === 'instagram'">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <path d="M17.5 6.5h.01" />
    </template>
    <template v-else-if="network === 'x'">
      <path d="M4 4l11.7 16H20L8.3 4z" />
      <path d="M4 20l6.8-6.8M13.2 10.8L20 4" />
    </template>
    <template v-else-if="network === 'tiktok'">
      <path d="M9 12a4 4 0 1 0 4 4V3c.6 2.6 2.6 4.6 5.5 5" />
    </template>
    <template v-else-if="network === 'youtube'">
      <path
        d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"
      />
      <path d="m10 15 5-3-5-3z" />
    </template>
    <template v-else>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </template>
  </svg>
</template>

<style scoped lang="scss">
.social-icon {
  width: 1.25rem;
  height: 1.25rem;
  flex: none;
}
</style>
