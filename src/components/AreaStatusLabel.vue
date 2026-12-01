<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { AreaStatus } from '@/types'

const { status } = defineProps<{ status: AreaStatus }>()
const { t } = useI18n()

const label = computed(() => {
  switch (status.kind) {
    case 'open':
      return t('schedule.status.open', { time: status.closes })
    case 'closed':
      return status.opensToday
        ? t('schedule.status.closedOpensToday', { time: status.opensToday })
        : t('schedule.status.closed')
    case 'special':
      return t('schedule.status.special')
  }
  return ''
})
</script>

<template>
  <span class="status" :class="`status--${status.kind}`">{{ label }}</span>
</template>

<style scoped lang="scss">
.status {
  display: inline-flex;
  align-items: baseline;
  gap: 0.5em;
  color: var(--color-text);
  font-weight: 600;

  &::before {
    content: '';
    width: 0.6em;
    height: 0.6em;
    border-radius: 50%;
    background: currentcolor;
  }

  &--open {
    color: var(--color-open);
  }

  &--closed {
    color: var(--color-text-muted);
  }

  &--special {
    color: var(--color-special);
  }
}
</style>
