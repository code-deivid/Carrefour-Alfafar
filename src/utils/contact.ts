/** «963761386» → «963 761 386». Si no son nueve cifras, se deja como está. */
export function formatPhone(phone: string): string {
  return /^\d{9}$/.test(phone) ? phone.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3') : phone
}

export const getPhoneHref = (phone: string) => `tel:+34${phone}`

export const getWhatsAppHref = (phone: string) => `https://wa.me/34${phone}`

/** «https://www.belros.com/» → «belros.com», para mostrar la web sin ruido. */
export function getDisplayHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}
