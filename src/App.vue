<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { usePageMetadata } from '@/composables/usePageMetadata'
import DefaultLayout from '@/layouts/DefaultLayout.vue'

const router = useRouter()

usePageMetadata()

// Solo en desarrollo: con ?loader la pantalla de carga se queda fija para poder revisarla.
const isLoaderPreview =
  import.meta.env.DEV && new URLSearchParams(window.location.search).has('loader')

// Lo que dura la salida del loader (transition de .loader en index.html).
const LOADER_LEAVE_MS = 300

// El loader de index.html solo cubre la primera carga: se retira en cuanto la ruta y la
// tipografía están listas, sin esperar a las imágenes. Las navegaciones internas no lo usan.
onMounted(async () => {
  const loader = document.getElementById('app-loader')
  if (!loader || isLoaderPreview) return
  await Promise.allSettled([router.isReady(), document.fonts.ready])
  loader.classList.add('loader--leaving')
  window.setTimeout(() => loader.remove(), LOADER_LEAVE_MS)
})
</script>

<template>
  <DefaultLayout />
</template>
