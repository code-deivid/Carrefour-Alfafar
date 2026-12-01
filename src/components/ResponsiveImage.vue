<script setup lang="ts">
import type { ImageAsset } from '@/types'

const { priority = false } = defineProps<{
  image: ImageAsset
  alt: string
  sizes: string
  /** Solo para la imagen principal (LCP): desactiva la carga diferida. */
  priority?: boolean
}>()
</script>

<template>
  <img
    :srcset="image.srcset"
    :sizes="sizes"
    :src="image.src"
    :width="image.width"
    :height="image.height"
    :alt="alt"
    :loading="priority ? 'eager' : 'lazy'"
    :fetchpriority="priority ? 'high' : undefined"
    decoding="async"
  />
</template>
