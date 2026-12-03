import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createEntry, listEntries, signin } from '../src/lib/api'
import { authenticate } from '../src/lib/auth-helper'
import { makeSession } from './test-utils'

function mockFetch(body: unknown, ok = true, status = 200) {
  const fetchMock = vi.fn().mockResolvedValue({
    ok,
    status,
    json: () => Promise.resolve(body),
  })
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

describe('api', () => {
  beforeEach(() => {
    vi.unstubAllGlobals()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('gets the list of projects from /api/projects', async () => {
    const projects = [{ _id: '1', title: 'Keyboard Kickers' }]
    const fetchMock = mockFetch(projects)

    const result = await listEntries('projects')

    expect(result).toEqual(projects)
    expect(fetchMock).toHaveBeenCalledWith('/api/projects', expect.objectContaining({ method: 'GET' }))
  })

  it('sends the JWT as a Bearer token for protected requests', async () => {
    authenticate(makeSession('admin'))
    const fetchMock = mockFetch({ message: 'Project successfully created!' })

    await createEntry('projects', { title: 'New Project' })

    const [url, options] = fetchMock.mock.calls[0]
    expect(url).toBe('/api/projects')
    expect(options.method).toBe('POST')
    expect(options.headers.Authorization).toBe('Bearer test-token')
    expect(JSON.parse(options.body)).toEqual({ title: 'New Project' })
  })

  it('throws the error message from the server', async () => {
    mockFetch({ error: "Email and password don't match." }, false, 401)

    await expect(signin('a@b.com', 'wrong')).rejects.toThrow("Email and password don't match.")
  })
})
