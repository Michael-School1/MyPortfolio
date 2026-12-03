import type { ReactElement } from 'react'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ThemeProvider } from '@mui/material/styles'
import { vi } from 'vitest'
import theme from '../src/theme'
import { AuthContext } from '../src/lib/authContext'
import type { AuthState } from '../src/lib/authContext'
import type { Role, Session } from '../src/lib/types'

export function makeSession(role: Role, name = role === 'admin' ? 'Admin' : 'Test User'): Session {
  return {
    token: 'test-token',
    user: { _id: 'user-1', name, email: `${role}@test.com`, role },
  }
}

// Renders a component with the same providers the real app uses:
// Material UI theme, the signed-in user (AuthContext) and React Router.
export function renderWithProviders(
  ui: ReactElement,
  { session = null, route = '/' }: { session?: Session | null; route?: string } = {},
) {
  const auth: AuthState = {
    session,
    isSignedIn: session !== null,
    isAdmin: session?.user.role === 'admin',
    login: vi.fn(),
    logout: vi.fn(async () => {}),
  }

  const result = render(
    <ThemeProvider theme={theme}>
      <AuthContext.Provider value={auth}>
        <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
      </AuthContext.Provider>
    </ThemeProvider>,
  )

  return { ...result, auth }
}
