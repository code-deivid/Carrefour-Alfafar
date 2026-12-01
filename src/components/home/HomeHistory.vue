<script setup lang="ts">
import ResponsiveImage from '@/components/ResponsiveImage.vue'
import { milestoneYears } from '@/data/history'
import { images } from '@/data/images'
</script>

<template>
  <section class="past">
    <figure>
      <ResponsiveImage
        class="past__image"
        :image="images.aerialBefore"
        :alt="$t('aerial.beforeAlt')"
        sizes="(min-width: 1024px) 60vw, 150vw"
      />
      <figcaption class="photo-credit">
        {{ $t('aerial.before') }}. {{ $t('aerial.credit') }}
      </figcaption>
    </figure>

    <div class="past__text">
      <h2 class="section-title">{{ $t('home.history.title') }}</h2>
      <p class="past__lead">{{ $t('home.history.text') }}</p>
      <RouterLink class="button" to="/historia">{{ $t('home.history.link') }}</RouterLink>
    </div>

    <nav class="past__years" :aria-label="$t('home.history.yearsLabel')">
      <RouterLink
        v-for="{ id, year } in milestoneYears"
        :key="id"
        class="past__year"
        :to="`/historia#hito-${id}`"
      >
        {{ year }}
      </RouterLink>
    </nav>
  </section>
</template>

<style scoped lang="scss">
.past {
  @include container;

  display: grid;
  gap: var(--space-xl) clamp(2rem, 5vw, 5rem);

  @include from('lg') {
    grid-template-columns: 1.5fr 1fr;
    align-items: end;
  }

  &__image {
    width: 100%;
    aspect-ratio: 4 / 3;
    border-radius: var(--radius);
    object-fit: cover;
    object-position: 60% 50%;

    @include reveal-on-scroll;

    @include from('md') {
      aspect-ratio: 16 / 10;
    }
  }

  .photo-credit {
    margin-top: var(--space-xs);
  }

  &__text {
    display: grid;
    justify-items: start;
    gap: var(--space-lg);

    @include from('lg') {
      padding-bottom: 2rem;
    }
  }

  &__lead {
    max-width: 46ch;
    font-size: var(--text-lg);
  }

  // Tres columnas en móvil; una sola regla de años desde tableta.
  &__years {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    border-top: 2px solid var(--color-navy);

    @include from('md') {
      grid-template-columns: repeat(6, 1fr);
    }

    @include from('lg') {
      grid-column: 1 / -1;
    }
  }

  &__year {
    padding-block: var(--space-md);
    color: var(--color-blue);
    font-family: var(--font-display);
    font-size: clamp(1.625rem, 1.2rem + 1.8vw, 2.75rem);
    font-weight: 750;
    line-height: 1.1;
    letter-spacing: -0.03em;
    font-variant-numeric: tabular-nums;
    text-decoration: none;
    transition: color 0.2s;

    &:hover {
      color: var(--color-red);
    }
  }
}
</style>
