<script setup lang="ts">
import ExternalLink from '@/components/ExternalLink.vue'
import { getSource } from '@/data/sources'

const steps = ['flood', 'works', 'reopening'] as const
</script>

<template>
  <section class="community">
    <div class="container">
      <h2 class="community__title">{{ $t('home.community.title') }}</h2>
      <ol class="community__steps">
        <li v-for="step in steps" :key="step" class="community__step">
          <p class="community__date">{{ $t(`home.community.steps.${step}.date`) }}</p>
          <p>{{ $t(`home.community.steps.${step}.text`) }}</p>
        </li>
      </ol>
      <ExternalLink class="community__source" :href="getSource('ser').url" hide-icon>
        {{ $t('home.community.source') }}
      </ExternalLink>
    </div>
  </section>
</template>

<style scoped lang="scss">
.community {
  padding-block: clamp(5rem, 3rem + 8vw, 10rem);
  background: var(--color-navy);
  color: var(--color-on-navy);

  &__title {
    max-width: 14ch;
    color: var(--color-white);
    font-size: var(--text-4xl);
  }

  &__steps {
    display: grid;
    gap: var(--space-xl) clamp(2rem, 4vw, 4rem);
    margin-block: clamp(2.5rem, 2rem + 3vw, 5rem) var(--space-xl);

    @include from('lg') {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  &__step {
    max-width: 44ch;
    padding-top: var(--space-md);
    border-top: 1px solid var(--color-on-navy-line);
    font-size: var(--text-lg);
  }

  &__date {
    margin-bottom: var(--space-xs);
    color: var(--color-white);
    font-weight: 700;
  }

  &__source {
    padding-block: 0.3rem;
    font-size: var(--text-sm);
    text-underline-offset: 0.25em;
  }

  :focus-visible {
    @include focus-ring(var(--color-white));
  }
}
</style>
