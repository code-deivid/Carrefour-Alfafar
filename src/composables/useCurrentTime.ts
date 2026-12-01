import { onMounted, onUnmounted, ref } from 'vue'

const UPDATE_INTERVAL_MS = 30_000

/** Hora actual, actualizada para que los estados de apertura no queden obsoletos. */
export function useCurrentTime() {
  const now = ref(new Date())
  let intervalId: number | undefined

  onMounted(() => {
    intervalId = window.setInterval(() => {
      now.value = new Date()
    }, UPDATE_INTERVAL_MS)
  })
  onUnmounted(() => window.clearInterval(intervalId))

  return now
}
