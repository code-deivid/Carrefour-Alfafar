<script setup lang="ts">
import { ArrowLeft, ArrowRight } from '@lucide/vue'
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import ExternalLink from '@/components/ExternalLink.vue'
import StoreCard from '@/components/stores/StoreCard.vue'
import StoreContact from '@/components/stores/StoreContact.vue'
import StoreSchedule from '@/components/stores/StoreSchedule.vue'
import StoreSign from '@/components/stores/StoreSign.vue'
import { useLocalized } from '@/composables/useLocalized'
import { storeDescriptions } from '@/data/storeDescriptions'
import { getStoreLogo } from '@/data/storeLogos'
import { getStorePhoto } from '@/data/storePhotos'
import { getOfficialStoreUrl, getRelatedStores, getStoreById, stores } from '@/data/stores'
import NotFoundView from '@/views/NotFoundView.vue'

const route = useRoute()
const localize = useLocalized()

// El router ya manda los slugs desconocidos a la 404 (`redirectUnknownStore`); si aun así
// llegara uno, la vista muestra la 404 en lugar de fallar.
const store = computed(() => getStoreById(String(route.params.slug)))
const logo = computed(() => store.value && getStoreLogo(store.value.id))
const photo = computed(() => store.value && getStorePhoto(store.value.id))
const description = computed(() => {
  const text = store.value && storeDescriptions[store.value.id]
  return text ? localize(text) : undefined
})
const relatedStores = computed(() => (store.value ? getRelatedStores(store.value) : []))
</script>

<template>
  <article v-if="store" class="detail">
    <div class="detail__top container">
      <nav class="crumbs" :aria-label="$t('storeDetail.breadcrumb')">
        <ol class="crumbs__list">
          <li>
            <RouterLink to="/">{{ $t('nav.home') }}</RouterLink>
          </li>
          <li>
            <RouterLink to="/tiendas">{{ $t('nav.stores') }}</RouterLink>
          </li>
          <li aria-current="page">{{ store.name }}</li>
        </ol>
      </nav>
      <RouterLink class="detail__back" to="/tiendas">
        <ArrowLeft aria-hidden="true" />
        {{ $t('storeDetail.back') }}
      </RouterLink>
    </div>

    <header class="detail__identity container">
      <div class="detail__logo">
        <img v-if="logo" :src="logo" alt="" decoding="async" />
        <StoreSign v-else :store="store" compact />
      </div>
      <div>
        <h1 class="detail__name">{{ store.name }}</h1>
        <RouterLink
          class="detail__category"
          :to="{ name: 'stores', query: { categoria: store.category } }"
        >
          {{ $t(`stores.categories.${store.category}`) }}
        </RouterLink>
      </div>
    </header>

    <div class="detail__body container" :class="{ 'detail__body--no-about': !description }">
      <figure class="detail__photo">
        <!-- El CSS fija la proporción: el hueco está reservado antes de que llegue la foto. -->
        <img
          v-if="photo"
          class="detail__image"
          :src="photo.src"
          :alt="photo.alt ? localize(photo.alt) : $t('storeDetail.photoAlt', { name: store.name })"
          :style="photo.position && { objectPosition: photo.position }"
          width="1000"
          height="667"
          fetchpriority="high"
        />
        <div v-else class="detail__placeholder">
          <StoreSign class="detail__placeholder-sign" :store="store" />
        </div>
        <figcaption v-if="!photo" class="detail__caption">
          {{ $t('storeDetail.photoPending') }}
        </figcaption>
        <figcaption v-else-if="photo.caption || photo.credit" class="detail__caption">
          <template v-if="photo.caption">{{ localize(photo.caption) }}</template>
          <ExternalLink
            v-if="photo.credit"
            class="detail__credit"
            :href="photo.credit.url"
            hide-icon
          >
            {{ photo.credit.label }}
          </ExternalLink>
        </figcaption>
      </figure>

      <div class="detail__aside">
        <StoreSchedule :store="store" />
        <StoreContact :store="store" />
      </div>

      <section v-if="description" class="detail__about" aria-labelledby="store-about-title">
        <h2 id="store-about-title" class="detail__section-title">
          {{ $t('storeDetail.about', { name: store.name }) }}
        </h2>
        <div class="detail__text">
          <template v-for="(block, index) in description" :key="index">
            <ul v-if="Array.isArray(block)">
              <li v-for="item in block" :key="item">{{ item }}</li>
            </ul>
            <p v-else>{{ block }}</p>
          </template>
        </div>
        <p class="detail__source">
          <ExternalLink :href="getOfficialStoreUrl(store.id)" :context="store.name">
            {{ $t('storeDetail.descriptionSource') }}
          </ExternalLink>
        </p>
      </section>
    </div>

    <section class="related container" aria-labelledby="related-title">
      <div class="related__header">
        <h2 id="related-title" class="detail__section-title">{{ $t('storeDetail.related') }}</h2>
        <RouterLink class="related__all" to="/tiendas">
          {{ $t('storeDetail.allStores', { count: stores.length }) }}
          <ArrowRight aria-hidden="true" />
        </RouterLink>
      </div>
      <ul class="related__grid">
        <StoreCard
          v-for="relatedStore in relatedStores"
          :key="relatedStore.id"
          :store="relatedStore"
          heading-level="h3"
        />
      </ul>
    </section>
  </article>
  <NotFoundView v-else />
</template>

<style scoped lang="scss">
.crumbs {
  font-size: var(--text-sm);

  &__list {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    color: var(--color-text-muted);

    li {
      display: inline-flex;
      align-items: center;
    }

    li + li::before {
      content: '/';
      margin-inline: 0.6em;
      color: var(--color-border);
    }

    a {
      display: inline-flex;
      align-items: center;
      min-height: 2.75rem;
      color: var(--color-blue);
      text-decoration: underline;
      text-decoration-color: transparent;
      text-underline-offset: 0.28em;
      transition: text-decoration-color 0.2s;

      &:hover {
        text-decoration-color: currentcolor;
      }
    }

    [aria-current='page'] {
      color: var(--color-text);
      font-weight: 600;
    }
  }
}

.detail {
  &__top {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 0 var(--space-lg);
    padding-top: var(--space-md);
  }

  &__back {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    min-height: 2.75rem;
    color: var(--color-navy);
    font-size: var(--text-sm);
    font-weight: 650;
    text-decoration: none;

    svg {
      width: 1.05rem;
      height: 1.05rem;
      transition: transform 0.3s var(--ease-out);
    }

    &:hover svg {
      transform: translateX(-3px);
    }
  }

  &__identity {
    display: flex;
    align-items: center;
    gap: var(--space-md) clamp(1rem, 0.5rem + 2vw, 1.75rem);
    padding-block: clamp(1.25rem, 0.75rem + 2vw, 2.25rem) clamp(1.5rem, 1rem + 2vw, 2.75rem);
  }

  // Caja apaisada: los logotipos son casi siempre más anchos que altos.
  &__logo {
    display: grid;
    flex: none;
    place-items: center;
    width: clamp(4.5rem, 2.5rem + 8vw, 9rem);
    aspect-ratio: 16 / 10;
    overflow: hidden;
    border: 1px solid var(--color-border);
    border-radius: var(--radius);
    background: var(--color-white);

    img {
      width: 78%;
      height: 66%;
      object-fit: contain;
    }

    .sign {
      width: 100%;
    }
  }

  &__name {
    color: var(--color-navy);
    font-size: clamp(1.625rem, 1.25rem + 2.2vw, 3rem);
    font-weight: 800;
    line-height: 1.02;
    letter-spacing: -0.035em;
    text-wrap: balance;
    overflow-wrap: break-word;
    hyphens: manual;
  }

  &__category {
    display: inline-flex;
    align-items: center;
    min-height: 2.75rem;
    color: var(--color-text-muted);
    font-size: var(--text-base);
    text-decoration: underline;
    text-decoration-color: transparent;
    text-underline-offset: 0.28em;
    transition:
      color 0.2s,
      text-decoration-color 0.2s;

    &:hover {
      color: var(--color-blue);
      text-decoration-color: currentcolor;
    }
  }

  // Móvil: foto, horario y contacto, descripción. Escritorio: foto y texto a la izquierda,
  // datos prácticos a la derecha.
  &__body {
    display: grid;
    gap: var(--space-xl);
    padding-bottom: var(--space-3xl);

    @include from('lg') {
      grid-template-columns: minmax(0, 1.55fr) minmax(20rem, 1fr);
      // Si la columna lateral es más alta, el espacio sobrante va debajo de la descripción
      // y no entre la foto y el texto.
      grid-template-rows: auto 1fr;
      grid-template-areas:
        'photo aside'
        'about aside';
      align-items: start;
      gap: var(--space-2xl) clamp(2rem, 1rem + 3vw, 4.5rem);
    }

    &--no-about {
      @include from('lg') {
        grid-template-rows: auto;
        grid-template-areas: 'photo aside';
      }
    }
  }

  &__photo {
    @include from('lg') {
      grid-area: photo;
    }
    margin: 0;
    // Sale a sangre en móvil para ganar ancho sin agrandar la página.
    margin-inline: calc(var(--gutter) * -1);

    @include from('md') {
      margin-inline: 0;
    }
  }

  &__image,
  &__placeholder {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;

    @include from('md') {
      aspect-ratio: 3 / 2;
      border-radius: var(--radius);
    }
  }

  &__image {
    height: auto;
    object-fit: cover;
    background: var(--color-surface);
  }

  // Sin foto, el hueco es más bajo: no hace falta reservar tanto espacio para el logotipo.
  &__placeholder {
    display: grid;

    @include from('md') {
      aspect-ratio: 2 / 1;
    }

    border-block: 1px solid var(--color-border);
    background: var(--color-white);

    @include from('md') {
      border: 1px solid var(--color-border);
    }
  }

  &__placeholder &__placeholder-sign {
    width: 100%;
    height: 100%;
    aspect-ratio: auto;
    background: transparent;

    :deep(.sign__logo) {
      width: 34%;
      height: 26%;
    }
  }

  &__caption {
    display: flex;
    flex-wrap: wrap;
    gap: 0 var(--space-md);
    margin-top: var(--space-xs);
    padding-inline: var(--gutter);
    color: var(--color-text-muted);
    font-size: var(--text-sm);

    @include from('md') {
      padding-inline: 0;
    }
  }

  &__credit {
    color: inherit;
    text-decoration: underline;
    text-underline-offset: 0.2em;
  }

  &__aside {
    display: grid;

    @include from('lg') {
      grid-area: aside;
    }
    gap: var(--space-xl);

    @include from('md') {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      align-items: start;
    }

    @include from('lg') {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  &__about {
    @include from('lg') {
      grid-area: about;
    }
  }

  &__section-title {
    color: var(--color-navy);
    font-size: var(--text-2xl);
    letter-spacing: -0.03em;
    text-wrap: balance;
  }

  &__text {
    display: grid;
    gap: var(--space-md);
    max-width: 66ch;
    margin-top: var(--space-md);
    font-size: var(--text-base);
    line-height: 1.65;

    > p:first-child {
      font-size: var(--text-lg);
      line-height: 1.55;
    }

    ul {
      display: grid;
      gap: 0.35rem;
      padding-left: 1.1rem;
      list-style: none;

      li {
        position: relative;

        &::before {
          content: '';
          position: absolute;
          top: 0.8em;
          left: -1.1rem;
          width: 0.5rem;
          height: 2px;
          background: var(--color-blue);
        }
      }
    }
  }

  &__source {
    margin-top: var(--space-lg);
    color: var(--color-text-muted);
    font-size: var(--text-sm);

    a {
      min-height: 2.75rem;
      color: inherit;
      text-decoration: underline;
      text-underline-offset: 0.2em;
    }
  }
}

.related {
  padding-block: var(--space-2xl) var(--space-section);
  border-top: 1px solid var(--color-border);

  &__header {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: baseline;
    gap: var(--space-xs) var(--space-xl);
    margin-bottom: var(--space-lg);
  }

  &__all {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    min-height: 2.75rem;
    color: var(--color-blue);
    font-weight: 650;
    text-decoration: none;

    svg {
      width: 1.1rem;
      height: 1.1rem;
      transition: transform 0.3s var(--ease-out);
    }

    &:hover svg {
      transform: translateX(3px);
    }
  }

  &__grid {
    display: grid;
    gap: var(--space-sm);

    @include from('sm') {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: var(--space-md);
    }

    @include from('lg') {
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 1.25rem;
    }
  }
}
</style>
