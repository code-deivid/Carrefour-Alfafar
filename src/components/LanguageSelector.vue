<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { locales, storeLocale } from '@/locales'
import type { LocaleCode } from '@/types'

const { locale } = useI18n()

function selectLocale(code: LocaleCode) {
  locale.value = code
  storeLocale(code)
}
</script>

<template>
  <div class="language" role="group" :aria-label="$t('nav.language')">
    <button
      v-for="{ code, label, htmlLang } in locales"
      :key="code"
      class="language__option"
      type="button"
      :lang="htmlLang"
      :aria-pressed="locale === code"
      @click="selectLocale(code)"
    >
      <span aria-hidden="true">{{ label.slice(0, 3) }}</span>
      <span class="visually-hidden">{{ label }}</span>
    </button>
  </div>
</template>

<style scoped lang="scss">
.language {
  display: flex;

  &__option {
    position: relative;
    min-width: 2.75rem;
    min-height: 2.75rem;
    padding: 0 0.4rem;
    border: 0;
    background: transparent;
    color: var(--color-text-muted);
    font-size: var(--text-sm);
    font-weight: 600;
    transition: color 0.2s;

    &::after {
      content: '';
      position: absolute;
      right: 0.5rem;
      bottom: 0.55rem;
      left: 0.5rem;
      height: 2px;
      background: currentcolor;
      transform: scaleX(0);
      transition: transform 0.3s var(--ease-out);
    }

    &:hover {
      color: var(--color-blue);
    }

    &[aria-pressed='true'] {
      color: var(--color-navy);

      &::after {
        transform: none;
      }
    }
  }
}
</style>
