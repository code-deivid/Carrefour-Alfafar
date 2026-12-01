import {
  Baby,
  Banknote,
  Bike,
  Camera,
  CarTaxiFront,
  Fuel,
  KeyRound,
  PawPrint,
  Scissors,
  Shirt,
  Ticket,
  Truck,
  WashingMachine,
  Wifi,
  Wrench,
} from '@lucide/vue'
import type { Component } from 'vue'
import type { ServiceGroupId } from '@/types'

export interface Service {
  /** Clave de `services.items` en los archivos de traducción. */
  id: string
  group: ServiceGroupId
  icon: Component
  officialUrl?: string
}

export const serviceGroups: ServiceGroupId[] = ['mobility', 'errands', 'family', 'care']

/** Servicios publicados en la web oficial del centro. */
export const services: Service[] = [
  {
    id: 'petrolStation',
    group: 'mobility',
    icon: Fuel,
    officialUrl: 'https://www.cc-carrefour-alfafar.com/gasolinera/',
  },
  { id: 'taxi', group: 'mobility', icon: CarTaxiFront },
  { id: 'bikeParking', group: 'mobility', icon: Bike },
  { id: 'bikeAssembly', group: 'mobility', icon: Wrench },
  { id: 'cashMachine', group: 'errands', icon: Banknote },
  { id: 'homeDelivery', group: 'errands', icon: Truck },
  { id: 'lottery', group: 'errands', icon: Ticket },
  { id: 'photoBooth', group: 'errands', icon: Camera },
  { id: 'keyCutting', group: 'errands', icon: KeyRound },
  { id: 'wifi', group: 'family', icon: Wifi },
  { id: 'playArea', group: 'family', icon: Baby },
  {
    id: 'petFriendly',
    group: 'family',
    icon: PawPrint,
    officialUrl: 'https://www.cc-carrefour-alfafar.com/somos-pet-friendly/',
  },
  { id: 'hairdresser', group: 'care', icon: Scissors },
  { id: 'dryCleaning', group: 'care', icon: Shirt },
  { id: 'washing', group: 'care', icon: WashingMachine },
]

const FEATURED_SERVICE_IDS = [
  'wifi',
  'petrolStation',
  'cashMachine',
  'homeDelivery',
  'taxi',
  'playArea',
  'bikeParking',
  'petFriendly',
]

export const featuredServices = FEATURED_SERVICE_IDS.flatMap(
  (id) => services.find((service) => service.id === id) ?? [],
)
