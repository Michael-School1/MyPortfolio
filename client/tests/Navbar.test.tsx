import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Navbar from '../src/components/Navbar'
import { makeSession, renderWithProviders } from './test-utils'

describe('Navbar', () => {
  it('links to every page', () => {
    renderWithProviders(<Navbar />)

    for (const page of ['Home', 'About', 'Projects', 'Education', 'Services', 'Contact']) {
      expect(screen.getByRole('link', { name: new RegExp(page) })).toBeInTheDocument()
    }
  })

  it('shows Sign In and Sign Up when nobody is signed in', () => {
    renderWithProviders(<Navbar />)

    expect(screen.getByRole('link', { name: 'Sign In' })).toHaveAttribute('href', '/signin')
    expect(screen.getByRole('link', { name: 'Sign Up' })).toHaveAttribute('href', '/signup')
    expect(screen.queryByRole('button', { name: 'Sign Out' })).not.toBeInTheDocument()
  })

  it('shows the name, the role and Sign Out for a signed-in admin', async () => {
    const { auth } = renderWithProviders(<Navbar />, { session: makeSession('admin', 'Michael') })

    expect(screen.getByText('Michael')).toBeInTheDocument()
    expect(screen.getByText('Admin')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Sign In' })).not.toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Sign Out' }))
    expect(auth.logout).toHaveBeenCalled()
  })

  it('shows the User role for a normal user', () => {
    renderWithProviders(<Navbar />, { session: makeSession('user', 'Test User') })

    expect(screen.getByText('Test User')).toBeInTheDocument()
    expect(screen.getByText('User')).toBeInTheDocument()
  })
})
