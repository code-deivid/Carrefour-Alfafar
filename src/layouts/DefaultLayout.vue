<script setup lang="ts">
import { useTemplateRef } from 'vue'
import { useRouter } from 'vue-router'
import AppFooter from '@/components/AppFooter.vue'
import AppHeader from '@/components/AppHeader.vue'

const main = useTemplateRef('main')
const router = useRouter()

// Al cambiar de página, el foco pasa al contenido para que los lectores de pantalla lo sigan.
router.afterEach((to, from) => {
  const isPageChange = from.matched.length > 0 && to.path !== from.path
  if (isPageChange) main.value?.focus({ preventScroll: true })
})
</script>

<template>
  <a class="skip-link" href="#contenido" @click.prevent="main?.focus()">
    {{ $t('site.skipToContent') }}
  </a>
  <AppHeader />
  <main id="contenido" ref="main" tabindex="-1">
    <RouterView />
  </main>
  <AppFooter />
</template>

<style scoped lang="scss">
.skip-link {
  position: fixed;
  z-index: 60;
  top: var(--space-xs);
  left: var(--space-xs);
  padding: var(--space-sm) var(--space-lg);
  background: var(--color-navy);
  color: var(--color-white);
  font-weight: 600;
  transform: translateY(-200%);

  &:focus {
    transform: none;
  }
}

main {
  // El pie no asoma mientras llega la primera página: así nada salta.
  min-height: 100svh;
}
</style>
