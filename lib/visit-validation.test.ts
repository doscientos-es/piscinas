import { describe, expect, it } from 'vitest'

import { validateVisitCompletion } from './visit-validation'

const products = [{ id: 'cloro', stockQuantity: 10 }]

describe('validateVisitCompletion', () => {
  it('requiere una descripción de la intervención', () => {
    expect(validateVisitCompletion('  ', [], products)).toBe(
    'Describe el trabajo realizado antes de cerrar el informe.',
    )
  })

  it('impide registrar más producto del disponible', () => {
    expect(
      validateVisitCompletion('Neteja', [{ productId: 'cloro', quantity: 12 }], products),
  ).toBe('La cantidad indicada supera las existencias disponibles.')
  })

  it('acepta un informe sin consumo cuando la descripción es válida', () => {
    expect(validateVisitCompletion('Neteja de cistells', [], products)).toBeNull()
  })
})
