<script setup lang="ts">
defineProps<{ title: string; intro?: string }>()
</script>

<template>
  <div class="heading container">
    <h1 class="heading__title">{{ title }}</h1>
    <p v-if="intro" class="heading__intro">{{ intro }}</p>
  </div>
</template>

<style scoped lang="scss">
.heading {
  display: grid;
  gap: var(--space-md) var(--space-2xl);
  padding-block: clamp(2.5rem, 1.5rem + 4vw, 5.5rem) clamp(2rem, 1.5rem + 2vw, 3.5rem);

  @include from('lg') {
    grid-template-columns: 1.4fr 1fr;
    align-items: end;
  }

  &__title {
    color: var(--color-blue);
    font-size: clamp(3rem, 2rem + 5.2vw, 6rem);
    font-weight: 800;
    line-height: 0.95;
    letter-spacing: -0.04em;
  }

  &__intro {
    max-width: 34ch;
    font-size: var(--text-xl);
    line-height: 1.35;

    @include from('lg') {
      padding-bottom: 0.4em;
    }
  }
}
</style>
