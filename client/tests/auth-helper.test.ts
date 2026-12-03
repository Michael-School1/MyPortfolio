import { describe, expect, it } from 'vitest'
import { authenticate, clearSession, getSession } from '../src/lib/auth-helper'
import { makeSession } from './test-utils'

describe('auth-helper', () => {
  it('returns null when nobody is signed in', () => {
    expect(getSession()).toBeNull()
  })

  it('saves the session and reads it back', () => {
    const session = makeSession('user')
    authenticate(session)
    expect(getSession()).toEqual(session)
  })

  it('clears the session on sign out', () => {
    authenticate(makeSession('admin'))
    clearSession()
    expect(getSession()).toBeNull()
  })

  it('returns null if the saved value is not valid JSON', () => {
    sessionStorage.setItem('jwt', 'not json')
    expect(getSession()).toBeNull()
  })
})
