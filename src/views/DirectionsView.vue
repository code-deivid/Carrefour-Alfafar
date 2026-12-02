<script setup lang="ts">
import ConsentMap from '@/components/ConsentMap.vue'
import CopyAddressButton from '@/components/CopyAddressButton.vue'
import ExternalLink from '@/components/ExternalLink.vue'
import MapLinks from '@/components/MapLinks.vue'
import PageHeading from '@/components/PageHeading.vue'
import { center } from '@/data/center'
import { getStorePhoto } from '@/data/storePhotos'
import { stores } from '@/data/stores'

// Una foto de la galería, con su gente: invita a entrar más que un paisaje.
const visitPhoto = getStorePhoto('como-llegar')
</script>

<template>
  <div>
    <PageHeading :title="$t('directions.title')" :intro="$t('directions.intro')" />

    <div class="location container">
      <section>
        <h2 class="visually-hidden">{{ $t('directions.addressTitle') }}</h2>
        <address class="location__address">
          {{ center.streetAddress }}<br />{{ center.postalAddress }}
        </address>
        <CopyAddressButton />
        <MapLinks class="location__maps" />

        <a class="location__phone" :href="center.phone.href">{{ center.phone.display }}</a>
        <p class="location__label">{{ $t('directions.phoneTitle') }}</p>
      </section>

      <section>
        <h2 class="visually-hidden">{{ $t('directions.mapTitle') }}</h2>
        <ConsentMap />
      </section>
    </div>

    <section id="accesos" class="modes">
      <div class="container">
        <h2 class="section-title">{{ $t('directions.modesTitle') }}</h2>
        <ul class="modes__list">
          <li class="modes__item">
            <h3 class="modes__title">{{ $t('directions.car.title') }}</h3>
            <p class="modes__text">{{ $t('directions.car.text') }}</p>
          </li>
          <li class="modes__item">
            <h3 class="modes__title">{{ $t('directions.bus.title') }}</h3>
            <div class="modes__text">
              <p>{{ $t('directions.bus.text') }}</p>
              <ExternalLink class="modes__link text-link" :href="center.transportUrl">
                {{ $t('directions.bus.link') }}
              </ExternalLink>
            </div>
          </li>
          <li class="modes__item">
            <h3 class="modes__title">{{ $t('directions.bike.title') }}</h3>
            <p class="modes__text">{{ $t('directions.bike.text') }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section class="visit container" aria-labelledby="visit-title">
      <figure v-if="visitPhoto" class="visit__figure">
        <img
          class="visit__image"
          :src="visitPhoto.src"
          :alt="$t('directions.visit.photoAlt')"
          width="1000"
          height="667"
          loading="lazy"
          decoding="async"
        />
        <figcaption class="photo-credit">{{ $t('directions.visit.photoCaption') }}</figcaption>
      </figure>
      <div class="visit__text">
        <h2 id="visit-title" class="section-title">{{ $t('directions.visit.title') }}</h2>
        <p class="visit__lead">{{ $t('directions.visit.text') }}</p>
        <div class="visit__actions">
          <RouterLink class="button" to="/tiendas">
            {{ $t('directions.visit.stores', { count: stores.length }) }}
          </RouterLink>
          <RouterLink class="button button--outline" to="/horarios">
            {{ $t('directions.visit.schedule') }}
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss">
.location {
  display: grid;
  gap: var(--space-2xl) clamp(2rem, 5vw, 5rem);
  padding-bottom: var(--space-section);

  @include from('lg') {
    grid-template-columns: 1fr 1.4fr;
  }

  &__label {
    color: var(--color-text-muted);
  }

  &__address,
  &__phone {
    font-family: var(--font-display);
    font-size: var(--text-2xl);
    font-style: normal;
    font-weight: 750;
    line-height: 1.15;
    letter-spacing: -0.025em;
  }

  &__address {
    margin-block: var(--space-xs) var(--space-sm);
    color: var(--color-navy);
  }

  &__maps {
    margin-block: var(--space-md) var(--space-2xl);
  }

  &__phone {
    display: inline-block;
    padding-block: var(--space-xs);
    color: var(--color-blue);
    font-variant-numeric: tabular-nums;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
      text-decoration-thickness: 2px;
      text-underline-offset: 0.2em;
    }
  }
}

.modes {
  padding-block: var(--space-section);
  background: var(--color-sky);

  &__list {
    margin-top: var(--space-xl);
  }

  &__item {
    display: grid;
    gap: var(--space-sm) var(--space-xl);
    padding-block: var(--space-xl);
    border-top: 1px solid rgb(0 59 112 / 18%);

    @include from('lg') {
      grid-template-columns: 1fr 1.4fr;
    }
  }

  &__title {
    color: var(--color-blue);
    font-size: var(--text-2xl);
  }

  &__text {
    max-width: 62ch;
    font-size: var(--text-lg);
  }

  &__link {
    margin-top: var(--space-sm);
  }
}

.visit {
  display: grid;
  gap: var(--space-xl) clamp(2rem, 5vw, 5rem);
  padding-block: var(--space-section);

  @include from('lg') {
    grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
    align-items: center;
  }

  &__image {
    width: 100%;
    aspect-ratio: 3 / 2;
    border-radius: var(--radius);
    object-fit: cover;
  }

  .photo-credit {
    margin-top: var(--space-xs);
  }

  &__text {
    display: grid;
    justify-items: start;
    gap: var(--space-md);
  }

  &__lead {
    max-width: 38ch;
    font-size: var(--text-lg);
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-sm);
    margin-top: var(--space-xs);
  }
}
</style>
