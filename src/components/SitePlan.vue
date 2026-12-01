<script setup lang="ts">
import BrandLogo from '@/components/BrandLogo.vue'
import ResponsiveImage from '@/components/ResponsiveImage.vue'
import { images } from '@/data/images'
</script>

<template>
  <figure>
    <div class="site">
      <ResponsiveImage
        class="site__image"
        :image="images.aerialSite"
        :alt="$t('directions.siteAlt')"
        sizes="(min-width: 1024px) 50vw, 92vw"
      />
      <span class="site__marker" aria-hidden="true"><BrandLogo decorative /></span>
    </div>
    <figcaption class="photo-credit">{{ $t('directions.siteCredit') }}</figcaption>
  </figure>
</template>

<style scoped lang="scss">
.site {
  position: relative;

  &__image {
    width: 100%;
    border-radius: var(--radius);

    @include reveal-on-scroll;
  }

  // El punto inferior del marcador cae sobre el edificio.
  &__marker {
    position: absolute;
    top: 50%;
    left: 50%;
    width: clamp(3.75rem, 8vw, 5.25rem);
    padding: 0.6rem 0.7rem;
    border-radius: var(--radius);
    background: var(--color-white);
    transform: translate(-50%, calc(-100% - 0.7rem));

    &::after {
      content: '';
      position: absolute;
      bottom: -0.65rem;
      left: calc(50% - 0.7rem);
      width: 1.4rem;
      height: 0.7rem;
      background: inherit;
      clip-path: polygon(0 0, 100% 0, 50% 100%);
    }
  }
}

.photo-credit {
  margin-top: var(--space-xs);
}
</style>
