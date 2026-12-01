<script setup lang="ts">
import { Check, Copy } from '@lucide/vue'
import { onUnmounted, ref } from 'vue'
import { fullAddress } from '@/data/center'

const FEEDBACK_DURATION_MS = 3000

const copyState = ref<'idle' | 'copied' | 'copyFailed'>('idle')
let resetTimer: number | undefined

async function copyAddress() {
  try {
    await navigator.clipboard.writeText(fullAddress)
    copyState.value = 'copied'
  } catch {
    copyState.value = 'copyFailed'
  }
  window.clearTimeout(resetTimer)
  resetTimer = window.setTimeout(() => {
    copyState.value = 'idle'
  }, FEEDBACK_DURATION_MS)
}

onUnmounted(() => window.clearTimeout(resetTimer))
</script>

<template>
  <div class="copy">
    <button class="copy__button" type="button" @click="copyAddress">
      <component :is="copyState === 'copied' ? Check : Copy" :size="18" aria-hidden="true" />
      {{ $t('directions.copy') }}
    </button>
    <span class="copy__feedback" role="status">
      <template v-if="copyState !== 'idle'">{{ $t(`directions.${copyState}`) }}</template>
    </span>
  </div>
</template>

<style scoped lang="scss">
.copy {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-xs) var(--space-md);

  &__button {
    @include text-link;

    display: inline-flex;
    align-items: center;
    gap: 0.5em;
    min-height: 2.75rem;
    padding: 0;
    border: 0;
    background: none;
  }

  &__feedback {
    color: var(--color-open);
    font-weight: 600;
  }
}
</style>
