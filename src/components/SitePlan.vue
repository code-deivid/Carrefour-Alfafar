<script setup lang="ts">
import BrandLogo from '@/components/BrandLogo.vue'
import ResponsiveImage from '@/components/ResponsiveImage.vue'
import { images } from '@/data/images'

const licenseUrl = 'https://creativecommons.org/licenses/by/4.0/deed.es'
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
      <!-- Atribución CC BY 4.0 en la esquina, como en las ortofotos de Historia. -->
      <figcaption class="site__credit">
        <a :href="licenseUrl" target="_blank" rel="noopener noreferrer">
          {{ $t('directions.siteCredit') }}
        </a>
      </figcaption>
    </div>
  </figure>
</template>

<style scoped lang="scss">
.site {
  position: relative;

  &__image {
    width: 100%;
    border-radius: var(--radius);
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

  &__credit {
    position: absolute;
    right: 0;
    bottom: 0;
    border-radius: var(--radius) 0;
    background: rgb(0 59 112 / 85%);
    font-size: 0.75rem;

    a {
      display: block;
      padding: 0.2rem 0.6rem;
      color: var(--color-white);
      text-decoration: none;

      &:hover {
        text-decoration: underline;
      }
    }
  }
}
</style>
