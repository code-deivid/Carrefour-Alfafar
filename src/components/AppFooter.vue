<script setup lang="ts">
import BrandLogo from '@/components/BrandLogo.vue'
import ExternalLink from '@/components/ExternalLink.vue'
import { useFormattedDate } from '@/composables/useFormattedDate'
import { author, center } from '@/data/center'
import { areaSchedules, SCHEDULES_VERIFIED_ON } from '@/data/schedules'
import { imageCredits, scheduleSources, sources } from '@/data/sources'
import { navigationItems } from '@/router'

const formatDate = useFormattedDate()
const informationSources = [...sources, ...scheduleSources]
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__main">
        <div class="footer__brand">
          <BrandLogo class="footer__logo" />
          <p class="footer__name">{{ $t('site.town') }}</p>
        </div>

        <div class="footer__visit">
          <address class="footer__address">
            {{ center.streetAddress }}<br />
            {{ center.postalAddress }}
          </address>
          <a class="footer__phone" :href="center.phone.href">{{ center.phone.display }}</a>
          <p>{{ $t('footer.officialNote') }}</p>
          <ExternalLink class="text-link" :href="center.officialUrl">
            {{ $t('footer.officialSite') }}
          </ExternalLink>
        </div>

        <div>
          <h2 class="footer__heading">{{ $t('footer.schedule') }}</h2>
          <dl class="footer__hours">
            <div v-for="area in areaSchedules" :key="area.id">
              <dt>{{ $t(`schedule.areas.${area.id}`) }}</dt>
              <dd>{{ $t('schedule.range', { opens: area.opens, closes: area.closes }) }}</dd>
            </div>
          </dl>
          <p class="footer__days">{{ $t('schedule.weekdays') }}</p>
        </div>

        <nav :aria-label="$t('footer.navigation')">
          <h2 class="footer__heading">{{ $t('footer.navigation') }}</h2>
          <ul class="footer__nav">
            <li v-for="{ name, path } in navigationItems" :key="name">
              <RouterLink class="footer__link" :to="path">{{ $t(`nav.${name}`) }}</RouterLink>
            </li>
          </ul>
        </nav>
      </div>

      <div class="footer__references">
        <details class="footer__sources">
          <summary class="footer__summary">{{ $t('footer.sources') }}</summary>
          <ul class="footer__source-list">
            <li v-for="source in informationSources" :key="source.id">
              <ExternalLink class="footer__link" :href="source.url" hide-icon>
                {{ source.label }}
              </ExternalLink>
            </li>
          </ul>
        </details>
        <section>
          <h2 class="footer__heading">{{ $t('footer.imageCredits') }}</h2>
          <ul>
            <li v-for="credit in imageCredits" :key="credit.id">
              <ExternalLink class="footer__link" :href="credit.url" hide-icon>
                {{ credit.label }}
              </ExternalLink>
            </li>
          </ul>
        </section>
      </div>
    </div>

    <div class="footer__legal">
      <div class="footer__legal-inner container">
        <p class="footer__disclaimer">{{ $t('site.disclaimer') }}</p>
        <i18n-t scope="global" keypath="footer.credits" tag="p">
          <template #author>
            <ExternalLink class="footer__author" :href="author.url" hide-icon>
              {{ author.name }}
            </ExternalLink>
          </template>
        </i18n-t>
        <p>{{ $t('footer.updated', { date: formatDate(SCHEDULES_VERIFIED_ON) }) }}</p>
      </div>
    </div>
  </footer>
</template>

<style scoped lang="scss">
.footer {
  background: var(--color-sky);
  font-size: 1rem;

  &__main {
    display: grid;
    gap: var(--space-xl) clamp(2rem, 4vw, 4.5rem);
    padding-block: var(--space-3xl) var(--space-2xl);

    @include from('sm') {
      grid-template-columns: repeat(2, 1fr);
    }

    @include from('lg') {
      grid-template-columns: 1.1fr 1.3fr 1.5fr auto;
    }
  }

  &__logo {
    width: 5.5rem;

    @include from('sm') {
      width: 8rem;
    }
  }

  &__name {
    margin-top: var(--space-sm);
    color: var(--color-navy);
    font-family: var(--font-display);
    font-size: 2rem;
    font-weight: 800;
    line-height: 1;
    letter-spacing: -0.03em;
  }

  &__visit {
    display: grid;
    justify-items: start;
    align-content: start;
    gap: var(--space-xs);
  }

  &__address {
    color: var(--color-navy);
    font-size: var(--text-lg);
    font-style: normal;
    font-weight: 600;
    line-height: 1.35;
  }

  &__phone {
    padding-block: 0.15rem;
    color: var(--color-blue);
    font-size: var(--text-lg);
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
      text-underline-offset: 0.25em;
    }
  }

  &__heading {
    margin-bottom: var(--space-sm);
    color: var(--color-navy);
    font-family: var(--font-text);
    font-size: 1rem;
    font-weight: 700;
    letter-spacing: 0;
  }

  &__hours > div {
    display: flex;
    justify-content: space-between;
    gap: var(--space-md);
    padding-block: 0.45rem;
    border-bottom: 1px solid rgb(0 59 112 / 18%);

    dd {
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
  }

  &__days {
    margin-top: var(--space-xs);
    color: var(--color-text-muted);
  }

  &__link {
    display: inline-flex;
    padding-block: 0.25rem;
    color: var(--color-text);
    text-decoration: none;

    &:hover {
      color: var(--color-blue);
      text-decoration: underline;
      text-underline-offset: 0.25em;
    }
  }

  &__references {
    display: grid;
    gap: var(--space-xl) clamp(2rem, 4vw, 4.5rem);
    padding-block: var(--space-xl) var(--space-2xl);
    border-top: 1px solid rgb(0 59 112 / 18%);
    font-size: var(--text-sm);

    @include from('lg') {
      grid-template-columns: 2fr 1fr;
    }
  }

  &__nav {
    columns: 2;

    @include from('sm') {
      columns: 1;
    }
  }

  &__summary {
    width: fit-content;
    min-height: 2rem;
    margin-bottom: var(--space-xs);
    color: var(--color-navy);
    font-size: 1rem;
    font-weight: 700;
    cursor: pointer;

    &:hover {
      color: var(--color-blue);
    }
  }

  &__source-list {
    @include from('md') {
      columns: 2;
      column-gap: var(--space-xl);

      li {
        break-inside: avoid;
      }
    }
  }

  &__legal {
    background: var(--color-navy);
    color: var(--color-on-navy);
    font-size: var(--text-sm);

    :focus-visible {
      @include focus-ring(var(--color-white));
    }
  }

  &__legal-inner {
    display: grid;
    gap: var(--space-xs) var(--space-xl);
    padding-block: var(--space-lg);

    @include from('lg') {
      grid-template-columns: 1fr auto auto;
      align-items: baseline;
    }
  }

  &__disclaimer {
    color: var(--color-white);
    font-size: 1rem;
  }

  &__author {
    color: var(--color-white);
    font-weight: 600;
    text-underline-offset: 0.25em;
  }
}
</style>
