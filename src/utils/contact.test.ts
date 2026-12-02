import { describe, expect, it } from 'vitest'
import { formatPhone, getDisplayHost, getPhoneHref, getWhatsAppHref } from './contact'

describe('contact', () => {
  it('agrupa los teléfonos de nueve cifras de tres en tres', () => {
    expect(formatPhone('963761386')).toBe('963 761 386')
    expect(formatPhone('+34 600')).toBe('+34 600')
  })

  it('genera enlaces tel: y de WhatsApp con el prefijo de España', () => {
    expect(getPhoneHref('963761386')).toBe('tel:+34963761386')
    expect(getWhatsAppHref('648681655')).toBe('https://wa.me/34648681655')
  })

  it('muestra el dominio sin www', () => {
    expect(getDisplayHost('http://www.belros.com')).toBe('belros.com')
    expect(getDisplayHost('https://inside-shops.com/es/')).toBe('inside-shops.com')
  })
})
