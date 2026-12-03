import { describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ContactForm from '../src/components/forms/ContactForm'
import { renderWithProviders } from './test-utils'

async function fillForm(email = 'jane@example.com') {
  await userEvent.type(screen.getByLabelText('First Name'), 'Jane')
  await userEvent.type(screen.getByLabelText('Last Name'), 'Doe')
  await userEvent.type(screen.getByLabelText('Contact Number'), '4165550199')
  await userEvent.type(screen.getByLabelText('Email'), email)
  await userEvent.type(screen.getByLabelText('Message'), 'Hello Michael')
}

describe('Contact form', () => {
  it('shows a message for every required field when sent empty', async () => {
    const onSave = vi.fn()
    renderWithProviders(<ContactForm onSave={onSave} />)

    await userEvent.click(screen.getByRole('button', { name: 'Send Message' }))

    expect(await screen.findByText('First name is required')).toBeInTheDocument()
    expect(screen.getByText('Last name is required')).toBeInTheDocument()
    expect(screen.getByText('Contact number is required')).toBeInTheDocument()
    expect(screen.getByText('Email is required')).toBeInTheDocument()
    expect(screen.getByText('Message is required')).toBeInTheDocument()
    expect(onSave).not.toHaveBeenCalled()
  })

  it('rejects an email address that is not valid', async () => {
    const onSave = vi.fn()
    renderWithProviders(<ContactForm onSave={onSave} />)

    await fillForm('not-an-email')
    await userEvent.click(screen.getByRole('button', { name: 'Send Message' }))

    expect(await screen.findByText('Please enter a valid email address')).toBeInTheDocument()
    expect(onSave).not.toHaveBeenCalled()
  })

  it('sends the values, shows the success message and clears the form', async () => {
    const onSave = vi.fn().mockResolvedValue(undefined)
    renderWithProviders(<ContactForm onSave={onSave} successMessage="Message sent!" />)

    await fillForm()
    await userEvent.click(screen.getByRole('button', { name: 'Send Message' }))

    expect(onSave).toHaveBeenCalledWith({
      firstname: 'Jane',
      lastname: 'Doe',
      contactNumber: '4165550199',
      email: 'jane@example.com',
      message: 'Hello Michael',
    })
    expect(await screen.findByText('Message sent!')).toBeInTheDocument()
    expect(screen.getByLabelText('First Name')).toHaveValue('')
  })
})
