<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import AppLoader from '@/components/AppLoader.vue'
import { usePageMetadata } from '@/composables/usePageMetadata'
import DefaultLayout from '@/layouts/DefaultLayout.vue'

const isLoading = ref(true)
const router = useRouter()

usePageMetadata()

// Solo en desarrollo: con ?loader la pantalla de carga se queda fija para poder revisarla.
const isLoaderPreview =
  import.meta.env.DEV && new URLSearchParams(window.location.search).has('loader')

// El loader solo cubre la primera carga: desaparece en cuanto la ruta y la tipografía están listas.
onMounted(async () => {
  if (isLoaderPreview) return
  await Promise.allSettled([router.isReady(), document.fonts.ready])
  isLoading.value = false
})
</script>

<template>
  <AppLoader :visible="isLoading" />
  <DefaultLayout />
</template>
