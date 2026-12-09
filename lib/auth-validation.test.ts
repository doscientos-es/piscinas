import { describe, expect, it } from 'vitest'

import { validateAuthInput } from './auth-validation'

describe('validateAuthInput', () => {
  it('requiere una dirección de correo electrónico válida', () => {
    expect(
      validateAuthInput({
        email: 'no-es-un-correu',
        password: 'segura123',
      }),
  ).toBe('Introduce una dirección de correo electrónico válida.')
  })

  it('acepta credenciales válidas para iniciar sesión', () => {
    expect(
      validateAuthInput({
        email: 'operaciones@concepteblau.cat',
        password: 'segura123',
      }),
    ).toBeNull()
  })
})
