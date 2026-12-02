<script setup lang="ts">
import { MapPin, Menu, Phone, X } from '@lucide/vue'
import { onMounted, onUnmounted, ref, useTemplateRef, watch } from 'vue'
import { useRoute } from 'vue-router'
import BrandLogo from '@/components/BrandLogo.vue'
import LanguageSelector from '@/components/LanguageSelector.vue'
import { center } from '@/data/center'
import { navigationItems } from '@/router'

const DESKTOP_QUERY = '(min-width: 1024px)'

// «Cómo llegar» se muestra como botón, fuera de la lista.
const listItems = navigationItems.filter(({ name }) => name !== 'directions')

const route = useRoute()

// Dentro de una ficha de tienda, «Tiendas» sigue marcada como sección actual.
const isSectionOf = (name: string) => name === 'stores' && route.name === 'storeDetail'
const isMenuOpen = ref(false)
const header = useTemplateRef('header')
const menuButton = useTemplateRef('menuButton')

function closeMenu() {
  isMenuOpen.value = false
}

function closeMenuWithEscape() {
  if (!isMenuOpen.value) return
  closeMenu()
  menuButton.value?.focus()
}

function closeMenuWhenFocusLeaves(event: FocusEvent) {
  const nextElement = event.relatedTarget
  if (nextElement instanceof Node && !header.value?.contains(nextElement)) closeMenu()
}

watch(() => route.path, closeMenu)

// Con el menú abierto la página de fondo no se desplaza.
watch(isMenuOpen, (isOpen) => {
  document.documentElement.style.overflow = isOpen ? 'hidden' : ''
})

const desktopMedia = window.matchMedia(DESKTOP_QUERY)
onMounted(() => desktopMedia.addEventListener('change', closeMenu))
onUnmounted(() => {
  desktopMedia.removeEventListener('change', closeMenu)
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <header
    ref="header"
    class="header"
    @keydown.esc="closeMenuWithEscape"
    @focusout="closeMenuWhenFocusLeaves"
  >
    <div class="header__bar container">
      <RouterLink class="header__brand" to="/" @click="closeMenu">
        <BrandLogo class="header__logo" />
        <span class="header__name">
          {{ $t('site.town') }}
          <span class="header__tagline">{{ $t('site.tagline') }}</span>
        </span>
      </RouterLink>

      <RouterLink class="header__shortcut" to="/como-llegar" :aria-label="$t('nav.directions')">
        <MapPin :size="22" aria-hidden="true" />
      </RouterLink>

      <button
        ref="menuButton"
        class="header__toggle"
        type="button"
        aria-controls="main-menu"
        :aria-expanded="isMenuOpen"
        :aria-label="isMenuOpen ? $t('nav.closeMenu') : $t('nav.openMenu')"
        @click="isMenuOpen = !isMenuOpen"
      >
        <component :is="isMenuOpen ? X : Menu" aria-hidden="true" />
      </button>

      <div id="main-menu" class="header__menu" :class="{ 'header__menu--open': isMenuOpen }">
        <nav class="header__nav" :aria-label="$t('nav.label')">
          <ul class="header__list">
            <li v-for="{ name, path } in listItems" :key="name">
              <RouterLink
                class="header__link"
                :class="{ 'header__link--section': isSectionOf(name) }"
                :to="path"
                v-bind="isSectionOf(name) ? { 'aria-current': 'true' } : {}"
                @click="closeMenu"
              >
                {{ $t(`nav.${name}`) }}
              </RouterLink>
            </li>
          </ul>
          <RouterLink class="header__cta button button--red" to="/como-llegar" @click="closeMenu">
            {{ $t('nav.directions') }}
          </RouterLink>
        </nav>
        <div class="header__extras">
          <a class="header__phone" :href="center.phone.href">
            <Phone :size="18" aria-hidden="true" />
            {{ $t('nav.call', { phone: center.phone.display }) }}
          </a>
          <LanguageSelector />
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped lang="scss">
.header {
  position: sticky;
  z-index: 50;
  top: 0;
  background: var(--color-white);
  box-shadow: 0 1px 0 var(--color-border);

  &__bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: var(--space-lg);
    height: var(--header-height);
  }

  &__brand {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    color: var(--color-navy);
    text-decoration: none;
  }

  &__logo {
    width: 3.75rem;

    @include from('lg') {
      width: 4.125rem;
    }
  }

  &__name {
    display: grid;
    font-family: var(--font-display);
    font-size: 1.3125rem;
    font-weight: 800;
    line-height: 1.05;
    letter-spacing: -0.025em;
  }

  &__tagline {
    color: var(--color-text-muted);
    font-family: var(--font-text);
    font-size: 0.8125rem;
    font-weight: 450;
    line-height: 1.25;
    letter-spacing: 0;
    white-space: nowrap;

    @media (width >= 1024px) and (width < 1180px) {
      display: none;
    }
  }

  // Acceso directo en móvil; en escritorio está el botón completo.
  &__shortcut {
    display: none;
    place-items: center;
    width: 2.75rem;
    height: 2.75rem;
    margin-left: auto;
    border-radius: var(--radius);
    background: var(--color-red);
    color: var(--color-white);

    @media (360px <= width < 1024px) {
      display: grid;
    }
  }

  &__toggle {
    display: grid;
    place-items: center;
    width: 3rem;
    height: 3rem;
    margin-right: -0.7rem;
    padding: 0;
    border: 0;
    border-radius: var(--radius);
    background: transparent;
    color: var(--color-navy);

    @include from('lg') {
      display: none;
    }
  }

  // Móvil: panel a pantalla completa que baja desde la cabecera.
  &__menu {
    position: fixed;
    inset: var(--header-height) 0 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: var(--space-xl);
    padding: var(--space-md) var(--gutter) var(--space-lg);
    overflow-y: auto;
    visibility: hidden;
    background: var(--color-white);
    clip-path: inset(0 0 100%);
    transition:
      clip-path 0.4s var(--ease-out),
      visibility 0s 0.4s;

    &--open {
      visibility: visible;
      clip-path: inset(0);
      transition: clip-path 0.4s var(--ease-out);
    }

    @include from('lg') {
      position: static;
      flex-direction: row;
      align-items: center;
      gap: clamp(0.75rem, 1.4vw, 1.5rem);
      padding: 0;
      overflow: visible;
      visibility: visible;
      clip-path: none;
      transition: none;
    }
  }

  &__nav {
    display: grid;
    gap: var(--space-lg);

    @include from('lg') {
      display: flex;
      align-items: center;
      gap: clamp(0.9rem, 1.7vw, 1.9rem);
    }
  }

  &__list {
    display: grid;

    @include from('lg') {
      display: flex;
      gap: clamp(0.9rem, 1.7vw, 1.9rem);
    }
  }

  &__link {
    position: relative;
    justify-self: start;
    display: block;
    padding-block: 0.6rem;
    color: var(--color-navy);
    font-family: var(--font-display);
    font-size: clamp(1.75rem, 1.2rem + 2.6vw, 2.5rem);
    font-weight: 750;
    line-height: 1.15;
    letter-spacing: -0.03em;
    text-decoration: none;

    @include from('lg') {
      padding-block: 0.5rem;
      color: var(--color-text);
      font-family: var(--font-text);
      font-size: 1rem;
      font-weight: 550;
      letter-spacing: -0.005em;
      white-space: nowrap;
      transition: color 0.2s;
    }

    &::after {
      content: '';
      position: absolute;
      right: 0;
      bottom: 0.25rem;
      left: 0;
      height: 3px;
      background: var(--color-red);
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.35s var(--ease-out);
    }

    &:hover {
      color: var(--color-blue);
    }

    &.router-link-exact-active,
    &--section {
      color: var(--color-blue);

      &::after {
        transform: none;
      }
    }
  }

  &__cta {
    justify-self: start;

    @include from('lg') {
      min-height: 2.75rem;
      padding: 0.4rem 1.15rem;
      font-size: 1rem;
      white-space: nowrap;
    }
  }

  &__extras {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: var(--space-sm);
    padding-top: var(--space-md);
    border-top: 1px solid var(--color-border);

    @include from('lg') {
      padding: 0;
      border: 0;
    }
  }

  &__phone {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    min-height: 2.75rem;
    color: var(--color-navy);
    font-weight: 600;
    text-decoration: none;

    @include from('lg') {
      display: none;
    }
  }
}
</style>
