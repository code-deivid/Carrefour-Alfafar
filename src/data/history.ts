import type { Milestone } from '@/types'

export const FIRST_YEAR = 1976
export const LAST_YEAR = 2026

/** Cifras de la nota de prensa de Carrefour del 30 de marzo de 2016. No son actuales. */
export const figures2016 = {
  salesArea: 12_200,
  storeStaff: 235,
  regionalStaff: 5_400,
  /** Personas que seguían en la cadena desde su llegada a València. */
  foundingStaff: 24,
  /** Empresas valencianas con relación comercial durante 2015. */
  valencianSuppliers: 959,
}

/** Planta fotovoltaica y baterías anunciadas en 2025 (esquema de `EnergyDiagram.vue`). */
export const solarPlant = { panels: 2_296, batteryKwh: 430 }

export const milestones: Milestone[] = [
  { id: 'opening', year: 1976, sourceIds: ['pressRelease2016', 'valenciaBonita'] },
  { id: 'carrefour', year: 2000, sourceIds: ['ara'] },
  { id: 'fortyYears', year: 2016, sourceIds: ['pressRelease2016'] },
  { id: 'dana', year: 2024, sourceIds: ['ser', 'interempresas'] },
  { id: 'reopening', year: 2025, sourceIds: ['ser'] },
  { id: 'energy', year: 2025, sourceIds: ['energyPress', 'interempresas'] },
  { id: 'fiftyYears', year: LAST_YEAR, sourceIds: ['pressRelease2016', 'ser'] },
]

/** Un acceso por año: si hay varios hitos en el mismo, lleva al primero. */
export const milestoneYears = milestones.filter(
  ({ year }, index) => milestones.findIndex((milestone) => milestone.year === year) === index,
)
