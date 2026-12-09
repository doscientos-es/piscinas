import { describe, expect, it } from 'vitest'

import { buildVisitNotes, parseVisitNotes } from './visit-checklist'

describe('buildVisitNotes', () => {
  it('crea una descripción con los trabajos habituales marcados', () => {
    expect(buildVisitNotes('', ['filter', 'ph'])).toBe(
      'Trabajos realizados:\n• He limpiado el filtro o realizado un lavado\n• He medido y ajustado el pH',
    )
  })

  it('conserva los detalles escritos por el técnico', () => {
    expect(buildVisitNotes('  El agua estaba algo turbia.  ', ['surface'])).toBe(
      'Trabajos realizados:\n• He retirado hojas y residuos\n\nEl agua estaba algo turbia.',
    )
  })

  it('ignora verificaciones que no pertenecen a la lista', () => {
    expect(buildVisitNotes('', ['desconocido'])).toBe('')
  })

  it('separa las verificaciones guardadas de las notas libres del informe', () => {
    expect(
      parseVisitNotes(
        'Trabajos realizados:\n• He limpiado el filtro o realizado un lavado\n• He medido y ajustado el pH\n\nEl agua estaba algo turbia.',
      ),
    ).toEqual({ completedCheckIds: ['filter', 'ph'], details: 'El agua estaba algo turbia.' })
  })
})
