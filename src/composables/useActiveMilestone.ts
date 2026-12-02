import { onMounted, onUnmounted, ref } from 'vue'
import { milestones } from '@/data/history'
import type { Milestone } from '@/types'

/** El hito activo es el último que ha cruzado esta altura de la pantalla. */
const READING_LINE = 0.4
/** Margen para que arranque el desplazamiento tras elegir un año. */
const START_DELAY = 800
/** Tiempo sin eventos de scroll para dar el desplazamiento por terminado. */
const SETTLE_DELAY = 150

const latestFirst = [...milestones].reverse()
const [firstMilestone] = milestones as [Milestone, ...Milestone[]]

/** Siempre hay un hito activo, y solo uno. */
export function useActiveMilestone() {
  const activeMilestone = ref(firstMilestone)
  let frame = 0
  let navigationTimer = 0

  function updateActive() {
    frame = 0
    navigationTimer = 0
    const line = window.innerHeight * READING_LINE
    const reached = latestFirst.find(({ id }) => {
      const section = document.getElementById(`hito-${id}`)
      return section !== null && section.getBoundingClientRect().top <= line
    })
    activeMilestone.value = reached ?? firstMilestone
  }

  function waitForNavigation(delay: number) {
    clearTimeout(navigationTimer)
    navigationTimer = window.setTimeout(updateActive, delay)
  }

  function onScroll() {
    if (navigationTimer !== 0) waitForNavigation(SETTLE_DELAY)
    else if (frame === 0) frame = requestAnimationFrame(updateActive)
  }

  /** Al elegir un año se marca ya, sin pasar por los intermedios durante el desplazamiento. */
  function goTo(milestone: Milestone) {
    cancelAnimationFrame(frame)
    frame = 0
    activeMilestone.value = milestone
    waitForNavigation(START_DELAY)
  }

  /** Si la persona se desplaza por su cuenta, manda su posición. */
  function cancelNavigation() {
    clearTimeout(navigationTimer)
    navigationTimer = 0
  }

  onMounted(() => {
    updateActive()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    window.addEventListener('wheel', cancelNavigation, { passive: true })
    window.addEventListener('touchmove', cancelNavigation, { passive: true })
  })
  onUnmounted(() => {
    cancelAnimationFrame(frame)
    cancelNavigation()
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
    window.removeEventListener('wheel', cancelNavigation)
    window.removeEventListener('touchmove', cancelNavigation)
  })

  return { activeMilestone, goTo }
}
