<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import ExternalLink from '@/components/ExternalLink.vue'
import PageHeading from '@/components/PageHeading.vue'
import { center } from '@/data/center'
import { serviceGroups, services } from '@/data/services'
import type { ServiceGroupId } from '@/types'

const { te } = useI18n()

const getGroupServices = (groupId: ServiceGroupId) =>
  services.filter(({ group }) => group === groupId)
</script>

<template>
  <div>
    <PageHeading :title="$t('services.title')" :intro="$t('services.intro')" />

    <div class="services container">
      <section v-for="groupId in serviceGroups" :key="groupId" class="services__group">
        <h2 class="services__group-title">{{ $t(`services.groups.${groupId}`) }}</h2>
        <ul>
          <li v-for="service in getGroupServices(groupId)" :key="service.id" class="services__item">
            <component :is="service.icon" class="services__icon" aria-hidden="true" />
            <div>
              <h3 class="services__name">{{ $t(`services.items.${service.id}.name`) }}</h3>
              <p v-if="te(`services.items.${service.id}.text`)" class="services__text">
                {{ $t(`services.items.${service.id}.text`) }}
              </p>
              <ExternalLink
                v-if="service.officialUrl"
                class="text-link"
                :href="service.officialUrl"
                :context="$t(`services.items.${service.id}.name`)"
              >
                {{ $t('services.moreInfo') }}
              </ExternalLink>
            </div>
          </li>
        </ul>
      </section>

      <p class="services__note">
        {{ $t('services.note') }}
        <ExternalLink class="text-link" :href="center.officialServicesUrl">
          {{ $t('services.officialLink') }}
        </ExternalLink>
      </p>
    </div>
  </div>
</template>

<style scoped lang="scss">
.services {
  padding-bottom: var(--space-section);

  &__group {
    display: grid;
    gap: var(--space-lg) clamp(2rem, 5vw, 5rem);
    padding-block: var(--space-2xl);
    border-top: 2px solid var(--color-navy);

    @include from('lg') {
      grid-template-columns: 1fr 2fr;
    }

    > ul {
      display: grid;
      column-gap: clamp(1.5rem, 4vw, 4rem);
      align-content: start;

      @include from('md') {
        grid-template-columns: repeat(2, 1fr);
      }
    }
  }

  &__group-title {
    color: var(--color-navy);
    font-size: var(--text-3xl);
  }

  &__item {
    display: grid;
    grid-template-columns: 2.75rem 1fr;
    align-content: start;
    padding-block: var(--space-md);
    border-bottom: 1px solid var(--color-border);
  }

  &__icon {
    margin-top: 0.1rem;
    color: var(--color-blue);
  }

  &__name {
    font-size: var(--text-lg);
    font-weight: 650;
    line-height: 1.35;
    letter-spacing: -0.015em;
  }

  &__text {
    color: var(--color-text-muted);
  }

  &__note {
    padding-top: var(--space-lg);
    border-top: 2px solid var(--color-navy);
  }
}
</style>
