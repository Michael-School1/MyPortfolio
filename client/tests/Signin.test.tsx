import { describe, expect, it, vi, beforeEach } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Signin from '../src/pages/Signin'
import * as api from '../src/lib/api'
import { makeSession, renderWithProviders } from './test-utils'

vi.mock('../src/lib/api', () => ({ signin: vi.fn() }))

describe('Sign In page', () => {
  beforeEach(() => {
    vi.mocked(api.signin).mockReset()
  })

  it('shows the email and password fields and a Submit button', () => {
    renderWithProviders(<Signin />)

    expect(screen.getByRole('heading', { name: 'Sign In' })).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Submit' })).toBeInTheDocument()
  })

  it('shows required messages and does not call the API when the form is empty', async () => {
    renderWithProviders(<Signin />)

    await userEvent.click(screen.getByRole('button', { name: 'Submit' }))

    expect(await screen.findByText('Email is required')).toBeInTheDocument()
    expect(screen.getByText('Password is required')).toBeInTheDocument()
    expect(api.signin).not.toHaveBeenCalled()
  })

  it('signs the user in with the email and password typed', async () => {
    const session = makeSession('user')
    vi.mocked(api.signin).mockResolvedValue(session)
    const { auth } = renderWithProviders(<Signin />)

    await userEvent.type(screen.getByLabelText('Email'), 'user@test.com')
    await userEvent.type(screen.getByLabelText('Password'), 'password123')
    await userEvent.click(screen.getByRole('button', { name: 'Submit' }))

    expect(api.signin).toHaveBeenCalledWith('user@test.com', 'password123')
    expect(auth.login).toHaveBeenCalledWith(session)
  })

  it('shows the error from the server when sign in fails', async () => {
    vi.mocked(api.signin).mockRejectedValue(new Error("Email and password don't match."))
    renderWithProviders(<Signin />)

    await userEvent.type(screen.getByLabelText('Email'), 'user@test.com')
    await userEvent.type(screen.getByLabelText('Password'), 'wrong')
    await userEvent.click(screen.getByRole('button', { name: 'Submit' }))

    expect(await screen.findByText("Email and password don't match.")).toBeInTheDocument()
  })
})
