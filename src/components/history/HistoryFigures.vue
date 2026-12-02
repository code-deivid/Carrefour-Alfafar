<script setup lang="ts">
import { computed } from 'vue'
import { useFormattedNumber } from '@/composables/useFormattedNumber'
import { figures2016 } from '@/data/history'

const activities = ['decoration', 'fashion', 'tastings'] as const

const formatNumber = useFormattedNumber()

// Cuatro cifras de la nota de prensa; cada etiqueta lleva su año o su contexto.
const stats = computed(() => [
  { id: 'staff', value: String(figures2016.storeStaff) },
  { id: 'area', value: `${formatNumber(figures2016.salesArea)}\u00a0m²` },
  // La nota de prensa dice «más de 5.400»: la cifra no es exacta.
  { id: 'regional', value: formatNumber(figures2016.regionalStaff), approximate: true },
  { id: 'suppliers', value: String(figures2016.valencianSuppliers) },
])
</script>

<template>
  <div>
    <div class="figures">
      <h3 class="figures__title">{{ $t('history.figures.title') }}</h3>
      <dl class="figures__list">
        <div v-for="{ id, value, approximate } in stats" :key="id" class="figures__item">
          <dt>{{ $t(`history.figures.stats.${id}`) }}</dt>
          <dd class="figures__value">
            <span v-if="approximate" class="figures__prefix">{{
              $t('history.figures.moreThan')
            }}</span>
            {{ value }}
          </dd>
        </div>
      </dl>
      <p class="figures__founding">
        {{ $t('history.figures.founding', { count: figures2016.foundingStaff }) }}
      </p>
      <p class="figures__note">{{ $t('history.figures.note') }}</p>
    </div>

    <div class="popup">
      <h3 class="popup__title">{{ $t('history.popUp.title') }}</h3>
      <div>
        <p class="popup__text">{{ $t('history.popUp.text') }}</p>
        <ul class="popup__activities">
          <li v-for="activity in activities" :key="activity">
            {{ $t(`history.popUp.activities.${activity}`) }}
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.figures {
  margin-top: clamp(2.5rem, 2rem + 2vw, 4rem);

  &__title {
    color: var(--color-text-muted);
    font-family: var(--font-text);
    font-size: var(--text-sm);
    font-weight: 600;
    letter-spacing: 0;
  }

  // Banda de cifras: un filo marino arriba y columnas separadas por filetes finos.
  &__list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    margin-top: var(--space-sm);
    border-top: 2px solid var(--color-navy);

    @include from('lg') {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }

  &__item {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    padding: var(--space-md) var(--space-md) var(--space-md) 0;
    border-bottom: 1px solid var(--color-border);

    @include from('lg') {
      padding-left: var(--space-md);
      border-bottom: 0;
      border-left: 1px solid var(--color-border);

      &:first-child {
        padding-left: 0;
        border-left: 0;
      }
    }

    dt {
      max-width: 22ch;
      color: var(--color-text);
      font-size: var(--text-sm);
      line-height: 1.45;
    }
  }

  &__value {
    order: -1;
    color: var(--color-navy);
    font-family: var(--font-display);
    font-size: clamp(1.75rem, 1.4rem + 1.6vw, 2.75rem);
    font-weight: 800;
    line-height: 1;
    letter-spacing: -0.03em;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  // «Más de» en pequeño delante de la cifra: la línea base de las cuatro cifras no cambia.
  &__prefix {
    margin-right: 0.15em;
    font-family: var(--font-text);
    font-size: var(--text-base);
    font-weight: 600;
    letter-spacing: 0;
  }

  &__founding {
    max-width: 70ch;
    margin-top: var(--space-md);
    color: var(--color-navy);
    font-size: var(--text-base);
  }

  &__note {
    max-width: 70ch;
    margin-top: var(--space-xs);
    color: var(--color-text-muted);
    font-size: var(--text-sm);
  }
}

.popup {
  display: grid;
  gap: var(--space-sm) clamp(2rem, 5vw, 5rem);
  margin-top: clamp(2.5rem, 2rem + 2vw, 3.5rem);
  padding: clamp(1.5rem, 1rem + 2vw, 2.5rem);
  border-radius: var(--radius);
  background: var(--color-sky);

  @include from('lg') {
    grid-template-columns: 1fr 1.3fr;
    align-items: start;
  }

  &__title {
    max-width: 18ch;
    color: var(--color-navy);
    font-size: var(--text-xl);
  }

  &__activities {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem 0;
    margin-top: var(--space-sm);
    color: var(--color-navy);
    font-size: var(--text-sm);
    font-weight: 600;

    // El punto va al final de cada actividad: si la lista parte línea, no la empieza.
    li:not(:last-child)::after {
      content: '·';
      margin-inline: 0.6em;
      color: var(--color-text-muted);
    }
  }
}
</style>
