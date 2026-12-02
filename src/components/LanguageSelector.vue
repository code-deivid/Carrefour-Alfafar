<script setup lang="ts">
import { Check, ChevronDown } from '@lucide/vue'
import { computed, onBeforeUnmount, ref, useTemplateRef, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import LanguageFlag from '@/components/LanguageFlag.vue'
import { locales, storeLocale } from '@/locales'
import type { LocaleCode } from '@/types'

const { locale } = useI18n()

const isOpen = ref(false)
const root = useTemplateRef<HTMLElement>('root')
const toggle = useTemplateRef<HTMLButtonElement>('toggle')

const current = computed(() => locales.find(({ code }) => code === locale.value) ?? locales[0])

function selectLocale(code: LocaleCode) {
  locale.value = code
  storeLocale(code)
  isOpen.value = false
}

function close({ returnFocus = false } = {}) {
  isOpen.value = false
  if (returnFocus) toggle.value?.focus()
}

// El desplegable se cierra al pulsar fuera de él.
function onPointerDown(event: PointerEvent) {
  if (!root.value?.contains(event.target as Node)) close()
}

watch(isOpen, (open) => {
  if (open) document.addEventListener('pointerdown', onPointerDown)
  else document.removeEventListener('pointerdown', onPointerDown)
})

onBeforeUnmount(() => document.removeEventListener('pointerdown', onPointerDown))
</script>

<template>
  <div ref="root" class="language" @keydown.esc="close({ returnFocus: true })">
    <!-- Móvil (dentro del menú): las dos opciones a la vista. -->
    <div class="language__segments" role="group" :aria-label="$t('nav.language')">
      <button
        v-for="{ code, label, htmlLang } in locales"
        :key="code"
        class="language__segment"
        type="button"
        :lang="htmlLang"
        :aria-pressed="locale === code"
        @click="selectLocale(code)"
      >
        <LanguageFlag :locale="code" />
        {{ label }}
      </button>
    </div>

    <!-- Escritorio: el idioma actual y, al pulsarlo, la lista. Ocupa poco en la cabecera. -->
    <div class="language__menu">
      <button
        ref="toggle"
        class="language__toggle"
        type="button"
        aria-controls="language-list"
        :aria-expanded="isOpen"
        @click="isOpen = !isOpen"
      >
        <span class="visually-hidden">{{ $t('nav.language') }}:</span>
        <LanguageFlag :locale="current.code" />
        <span :lang="current.htmlLang">{{ current.label }}</span>
        <ChevronDown class="language__chevron" aria-hidden="true" />
      </button>

      <ul v-show="isOpen" id="language-list" class="language__list">
        <li v-for="{ code, label, htmlLang } in locales" :key="code">
          <button
            class="language__option"
            type="button"
            :lang="htmlLang"
            :aria-pressed="locale === code"
            @click="selectLocale(code)"
            @keydown.esc="close({ returnFocus: true })"
          >
            <LanguageFlag :locale="code" />
            {{ label }}
            <Check v-if="locale === code" class="language__check" aria-hidden="true" />
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped lang="scss">
.language {
  position: relative;

  // Control segmentado del menú móvil.
  &__segments {
    display: inline-flex;
    padding: 3px;
    border: 1px solid var(--color-border);
    border-radius: calc(var(--radius) + 3px);
    background: var(--color-white);

    @include from('lg') {
      display: none;
    }
  }

  &__segment {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    min-height: 2.75rem;
    padding: 0 0.85rem;
    border: 0;
    border-radius: var(--radius);
    background: transparent;
    color: var(--color-text-muted);
    font-size: var(--text-sm);
    font-weight: 600;
    transition:
      background-color 0.2s,
      color 0.2s;

    &:hover {
      color: var(--color-navy);
    }

    &[aria-pressed='true'] {
      background: var(--color-sky);
      color: var(--color-navy);
    }
  }

  &__menu {
    display: none;

    @include from('lg') {
      display: block;
    }
  }

  &__toggle {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    min-height: 2.75rem;
    padding: 0 0.6rem;
    border: 1px solid transparent;
    border-radius: var(--radius);
    background: transparent;
    color: var(--color-navy);
    font-size: 0.9375rem;
    font-weight: 600;
    white-space: nowrap;
    transition:
      border-color 0.2s,
      background-color 0.2s;

    &:hover,
    &[aria-expanded='true'] {
      border-color: var(--color-border);
      background: var(--color-white);
    }
  }

  &__chevron {
    width: 1rem;
    height: 1rem;
    color: var(--color-text-muted);
    transition: rotate 0.25s var(--ease-out);
  }

  &__toggle[aria-expanded='true'] &__chevron {
    rotate: 180deg;
  }

  &__list {
    position: absolute;
    z-index: 10;
    top: calc(100% + 0.35rem);
    right: 0;
    min-width: 12rem;
    padding: 0.3rem;
    border: 1px solid var(--color-border);
    border-radius: var(--radius);
    background: var(--color-white);
  }

  &__option {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    width: 100%;
    min-height: 2.75rem;
    padding: 0 0.7rem;
    border: 0;
    border-radius: calc(var(--radius) - 2px);
    background: transparent;
    color: var(--color-text);
    font-size: 0.9375rem;
    font-weight: 550;
    text-align: left;

    &:hover {
      background: var(--color-surface);
    }

    &[aria-pressed='true'] {
      color: var(--color-navy);
      font-weight: 650;
    }
  }

  &__check {
    width: 1rem;
    height: 1rem;
    margin-left: auto;
    color: var(--color-blue);
  }
}
</style>
