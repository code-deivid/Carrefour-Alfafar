<script setup lang="ts">
import { Mail, MessageCircle, Phone } from '@lucide/vue'
import { computed } from 'vue'
import ExternalLink from '@/components/ExternalLink.vue'
import SocialIcon from '@/components/stores/SocialIcon.vue'
import { useLocalized } from '@/composables/useLocalized'
import { getOfficialStoreUrl } from '@/data/stores'
import type { SocialNetwork, Store } from '@/types'
import { formatPhone, getDisplayHost, getPhoneHref, getWhatsAppHref } from '@/utils/contact'

const { store } = defineProps<{ store: Store }>()

const localize = useLocalized()

// Nombres de marca: iguales en los dos idiomas.
const networkNames: Record<SocialNetwork, string> = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  x: 'X (Twitter)',
  tiktok: 'TikTok',
  youtube: 'YouTube',
  linkedin: 'LinkedIn',
}

const hasDirectContact = computed(() => Boolean(store.phone || store.whatsapp || store.email))
const hasAnyContact = computed(
  () => hasDirectContact.value || Boolean(store.website || store.social?.length),
)
</script>

<template>
  <section class="contact" aria-labelledby="store-contact-title">
    <h2 id="store-contact-title" class="contact__title">{{ $t('storeDetail.contact') }}</h2>

    <dl v-if="hasDirectContact" class="contact__list">
      <div v-if="store.phone" class="contact__row">
        <dt><Phone aria-hidden="true" />{{ $t('storeDetail.phone') }}</dt>
        <dd>
          <a class="contact__value" :href="getPhoneHref(store.phone)">
            {{ formatPhone(store.phone) }}
          </a>
        </dd>
      </div>
      <div v-if="store.whatsapp" class="contact__row">
        <dt><MessageCircle aria-hidden="true" />{{ $t('storeDetail.whatsapp') }}</dt>
        <dd>
          <ExternalLink
            class="contact__value"
            :href="getWhatsAppHref(store.whatsapp)"
            :context="$t('storeDetail.whatsapp')"
            hide-icon
          >
            {{ formatPhone(store.whatsapp) }}
          </ExternalLink>
        </dd>
      </div>
      <div v-if="store.email" class="contact__row">
        <dt><Mail aria-hidden="true" />{{ $t('storeDetail.email') }}</dt>
        <dd>
          <a class="contact__value contact__value--email" :href="`mailto:${store.email}`">
            {{ store.email }}
          </a>
        </dd>
      </div>
    </dl>

    <p v-if="store.contactNote" class="contact__note">{{ localize(store.contactNote) }}</p>

    <div v-if="store.website" class="contact__website">
      <ExternalLink class="button contact__button" :href="store.website" :context="store.name">
        {{ $t('storeDetail.visitWebsite') }}
      </ExternalLink>
      <span class="contact__host">{{ getDisplayHost(store.website) }}</span>
    </div>

    <div v-if="store.social?.length" class="contact__social">
      <h3 class="contact__subtitle">{{ $t('storeDetail.social') }}</h3>
      <ul class="contact__networks">
        <li v-for="{ network, url } in store.social" :key="network">
          <ExternalLink class="contact__network" :href="url" :context="store.name" hide-icon>
            <SocialIcon :network="network" />
            {{ networkNames[network] }}
          </ExternalLink>
        </li>
      </ul>
    </div>

    <p v-if="!hasAnyContact" class="contact__empty">{{ $t('storeDetail.noContact') }}</p>

    <p class="contact__official">
      <ExternalLink class="text-link" :href="getOfficialStoreUrl(store.id)" :context="store.name">
        {{ $t('storeDetail.officialPage') }}
      </ExternalLink>
    </p>
  </section>
</template>

<style scoped lang="scss">
.contact {
  padding: clamp(1.25rem, 1rem + 1.2vw, 2rem);
  border-radius: var(--radius);
  background: var(--color-sky);

  &__title {
    color: var(--color-navy);
    font-size: var(--text-xl);
    letter-spacing: -0.02em;
  }

  &__list {
    display: grid;
    margin-top: var(--space-sm);
  }

  &__row {
    display: grid;
    gap: 0.1rem;
    padding-block: var(--space-sm);
    border-bottom: 1px solid rgb(0 59 112 / 14%);

    dt {
      display: flex;
      align-items: center;
      gap: 0.45rem;
      color: var(--color-text-muted);
      font-size: var(--text-sm);

      svg {
        width: 1rem;
        height: 1rem;
        color: var(--color-blue);
      }
    }
  }

  &__value {
    display: inline-flex;
    align-items: center;
    min-height: 2.75rem;
    color: var(--color-navy);
    font-family: var(--font-display);
    font-size: var(--text-lg);
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    text-decoration: underline;
    text-decoration-color: rgb(0 59 112 / 30%);
    text-decoration-thickness: 1px;
    text-underline-offset: 0.25em;
    transition: text-decoration-color 0.2s;

    &:hover {
      text-decoration-color: currentcolor;
    }

    // Los correos largos parten línea antes que desbordar en 320 px.
    &--email {
      font-family: var(--font-text);
      font-size: var(--text-base);
      font-weight: 600;
      overflow-wrap: anywhere;
    }
  }

  &__note {
    margin-top: var(--space-sm);
    color: var(--color-text-muted);
    font-size: var(--text-sm);
  }

  &__website {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-xs) var(--space-md);
    margin-top: var(--space-lg);
  }

  &__button {
    flex: 1 1 auto;

    @include from('sm') {
      flex: 0 0 auto;
    }
  }

  &__host {
    color: var(--color-text-muted);
    font-size: var(--text-sm);
    overflow-wrap: anywhere;
  }

  &__social {
    margin-top: var(--space-lg);
  }

  &__subtitle {
    color: var(--color-text-muted);
    font-family: var(--font-text);
    font-size: var(--text-sm);
    font-weight: 600;
    letter-spacing: 0;
  }

  &__networks {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-xs);
    margin-top: var(--space-xs);
  }

  &__network {
    min-height: 2.75rem;
    padding: 0 0.9rem 0 0.75rem;
    border: 1px solid rgb(0 59 112 / 18%);
    border-radius: var(--radius);
    background: var(--color-white);
    color: var(--color-navy);
    font-size: var(--text-sm);
    font-weight: 600;
    text-decoration: none;
    transition:
      border-color 0.2s,
      color 0.2s;

    &:hover {
      border-color: var(--color-blue);
      color: var(--color-blue);
    }
  }

  &__empty {
    margin-top: var(--space-sm);
  }

  &__official {
    margin-top: var(--space-lg);
    padding-top: var(--space-sm);
    border-top: 1px solid rgb(0 59 112 / 14%);
    font-size: var(--text-sm);

    .text-link {
      min-height: 2.75rem;
    }
  }
}
</style>
