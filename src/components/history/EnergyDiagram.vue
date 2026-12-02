<script setup lang="ts">
import { useFormattedNumber } from '@/composables/useFormattedNumber'
import { solarPlant } from '@/data/history'

const formatNumber = useFormattedNumber()

interface DiagramLayout {
  id: 'wide' | 'narrow'
  viewBox: string
  sun: { cx: number; cy: number; rays: string }
  building: { x: number; width: number; top: number; base: number; door: number }
  panels: { columns: number; x: number; step: number }
  battery: { x: number; y: number }
  link: string
  ground: string
}

// El mismo esquema en dos proporciones: apaisado desde md, más alto en móvil
// para que el dibujo no quede diminuto.
const layouts: DiagramLayout[] = [
  {
    id: 'wide',
    viewBox: '0 0 800 280',
    sun: { cx: 84, cy: 64, rays: 'M118 84 L196 122 M112 100 L170 134 M126 70 L236 116' },
    building: { x: 160, width: 440, top: 152, base: 244, door: 100 },
    panels: { columns: 13, x: 178, step: 32 },
    battery: { x: 660, y: 178 },
    link: 'M604 132 H700 V170',
    ground: 'M40 244 H760',
  },
  {
    id: 'narrow',
    viewBox: '0 0 400 260',
    sun: { cx: 42, cy: 42, rays: 'M68 58 L112 92 M60 72 L92 98' },
    building: { x: 24, width: 252, top: 132, base: 224, door: 72 },
    panels: { columns: 7, x: 36, step: 32 },
    battery: { x: 300, y: 158 },
    link: 'M280 112 H340 V150',
    ground: 'M8 224 H392',
  },
]

const panelRows = [0, 1]

const panelPath = ({ panels, building }: DiagramLayout, row: number, column: number) => {
  const x = panels.x + column * panels.step + row * 8
  const y = building.top - 6 - row * 12
  return `M${x} ${y} l24 0 l6 -9 l-24 0 Z`
}
</script>

<template>
  <figure class="energy">
    <h3 class="energy__title">{{ $t('history.energy.title') }}</h3>

    <svg
      v-for="layout in layouts"
      :key="layout.id"
      class="energy__diagram"
      :class="`energy__diagram--${layout.id}`"
      :viewBox="layout.viewBox"
      aria-hidden="true"
    >
      <defs>
        <marker
          :id="`energy-arrow-${layout.id}`"
          viewBox="0 0 10 10"
          refX="5"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0 0 L10 5 L0 10 Z" fill="currentcolor" />
        </marker>
      </defs>

      <!-- Sol y radiación hacia la cubierta. -->
      <g class="energy__sun">
        <circle :cx="layout.sun.cx" :cy="layout.sun.cy" r="24" />
        <path :d="layout.sun.rays" />
      </g>

      <!-- Edificio del centro, de perfil, con la planta fotovoltaica encima. -->
      <rect
        class="energy__building"
        :x="layout.building.x"
        :y="layout.building.top"
        :width="layout.building.width"
        :height="layout.building.base - layout.building.top"
      />
      <path
        class="energy__entrance"
        :d="`M${layout.building.x + (layout.building.width - layout.building.door) / 2} ${layout.building.base} v-44 h${layout.building.door} v44`"
      />
      <g class="energy__panels">
        <template v-for="row in panelRows" :key="row">
          <path
            v-for="column in layout.panels.columns"
            :key="column"
            :d="panelPath(layout, row, column - 1)"
          />
        </template>
      </g>

      <!-- Conexión de la planta con las baterías. -->
      <path class="energy__link" :d="layout.link" :marker-end="`url(#energy-arrow-${layout.id})`" />

      <!-- Baterías: armario con tres niveles de carga. -->
      <g class="energy__battery">
        <rect :x="layout.battery.x" :y="layout.battery.y" width="80" height="66" rx="6" />
        <rect
          v-for="level in 3"
          :key="level"
          class="energy__charge"
          :x="layout.battery.x + 12"
          :y="layout.battery.y + level * 16 - 4"
          width="56"
          height="10"
          rx="2"
        />
      </g>

      <path class="energy__ground" :d="layout.ground" />
    </svg>

    <dl class="energy__figures">
      <div class="energy__figure">
        <dt>{{ $t('history.energy.panels') }}</dt>
        <dd class="energy__value">{{ formatNumber(solarPlant.panels) }}</dd>
      </div>
      <div class="energy__figure">
        <dt>{{ $t('history.energy.battery') }}</dt>
        <dd class="energy__value">{{ solarPlant.batteryKwh }}&nbsp;kWh</dd>
      </div>
    </dl>

    <figcaption class="photo-credit">{{ $t('history.energy.caption') }}</figcaption>
  </figure>
</template>

<style scoped lang="scss">
.energy {
  margin-top: clamp(2.5rem, 2rem + 2vw, 4rem);
  padding: clamp(1.25rem, 0.75rem + 2.5vw, 3rem);
  border-radius: var(--radius);
  background: var(--color-sky);

  &__title {
    color: var(--color-navy);
    font-size: var(--text-xl);
  }

  &__diagram {
    display: block;
    width: 100%;
    height: auto;
    margin-top: var(--space-lg);
    overflow: visible;
    color: var(--color-blue);

    &--wide {
      display: none;

      @include from('md') {
        display: block;
      }
    }

    &--narrow {
      @include from('md') {
        display: none;
      }
    }
  }

  &__sun {
    circle {
      fill: #f5b400;
    }

    path {
      fill: none;
      stroke: #f5b400;
      stroke-width: 2;
      stroke-dasharray: 4 6;
      stroke-linecap: round;
    }
  }

  &__building {
    fill: var(--color-white);
    stroke: var(--color-navy);
    stroke-width: 2;
  }

  &__entrance {
    fill: none;
    stroke: var(--color-navy);
    stroke-width: 2;
  }

  &__panels path {
    fill: var(--color-blue);
  }

  &__link {
    fill: none;
    stroke: currentcolor;
    stroke-width: 3;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  &__battery rect:first-child {
    fill: var(--color-navy);
  }

  &__charge {
    fill: #7fc4ff;
  }

  &__ground {
    stroke: var(--color-navy);
    stroke-width: 2;
    opacity: 0.25;
  }

  // Las dos cifras, debajo de la parte del dibujo a la que se refieren.
  &__figures {
    display: grid;
    gap: var(--space-md) var(--space-xl);
    margin-top: var(--space-lg);
    padding-top: var(--space-md);
    border-top: 1px solid rgb(0 59 112 / 14%);

    @include from('sm') {
      grid-template-columns: 1.6fr 1fr;
    }
  }

  &__figure {
    display: grid;
    gap: 0.15rem;
  }

  // La cifra se lee antes que su etiqueta.
  &__value {
    order: -1;
    color: var(--color-navy);
    font-family: var(--font-display);
    font-size: var(--text-3xl);
    font-weight: 800;
    line-height: 1;
    letter-spacing: -0.03em;
    font-variant-numeric: tabular-nums;
  }

  .photo-credit {
    margin-top: var(--space-md);
  }
}
</style>
