import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import EntryManager from '../src/components/EntryManager'
import * as api from '../src/lib/api'
import { makeSession, renderWithProviders } from './test-utils'

vi.mock('../src/lib/api', () => ({
  listEntries: vi.fn(),
  createEntry: vi.fn(),
  updateEntry: vi.fn(),
  removeEntry: vi.fn(),
}))

const project = {
  _id: 'p1',
  title: 'Keyboard Kickers',
  firstname: 'Michael',
  lastname: 'Kendrick',
  email: 'michael@example.com',
  completion: '2026-04-30T00:00:00.000Z',
  description: 'Cartoon soccer game with shared keyboard controls',
}

function renderManager(role: 'user' | 'admin' | null) {
  return renderWithProviders(
    <EntryManager collection="projects" sectionCode="DATABASE / PROJECTS" heading="Project Entries" singular="Project" />,
    { session: role ? makeSession(role) : null },
  )
}

describe('EntryManager (Projects from the database)', () => {
  beforeEach(() => {
    vi.mocked(api.listEntries).mockReset().mockResolvedValue([project])
    vi.mocked(api.removeEntry).mockReset().mockResolvedValue({ message: 'deleted' })
  })

  it('loads and shows the projects from the API', async () => {
    renderManager(null)

    expect(await screen.findByText('Keyboard Kickers')).toBeInTheDocument()
    expect(screen.getByText('Cartoon soccer game with shared keyboard controls')).toBeInTheDocument()
    expect(api.listEntries).toHaveBeenCalledWith('projects')
  })

  it('is read only for a normal user', async () => {
    renderManager('user')

    await screen.findByText('Keyboard Kickers')
    expect(screen.getByText(/READ ONLY/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: '+ Add Project' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Edit' })).not.toBeInTheDocument()
  })

  it('gives the admin Add, Edit and Delete buttons', async () => {
    renderManager('admin')

    await screen.findByText('Keyboard Kickers')
    expect(screen.getByRole('button', { name: '+ Add Project' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Edit' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument()
  })

  it('opens the Add Project form for the admin', async () => {
    renderManager('admin')

    await userEvent.click(await screen.findByRole('button', { name: '+ Add Project' }))

    const dialog = await screen.findByRole('dialog')
    expect(within(dialog).getByText('Add Project', { selector: 'h2' })).toBeInTheDocument()
    expect(within(dialog).getByLabelText('Title')).toBeInTheDocument()
  })

  it('deletes a project after the admin confirms', async () => {
    renderManager('admin')

    await userEvent.click(await screen.findByRole('button', { name: 'Delete' }))
    const dialog = await screen.findByRole('dialog')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Delete' }))

    expect(api.removeEntry).toHaveBeenCalledWith('projects', 'p1')
  })
})
