import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from '@mui/material/styles'
import '@fontsource/roboto/latin-400.css'
import '@fontsource/roboto/latin-500.css'
import './index.css'
import App from './App.tsx'
import AuthProvider from './components/AuthProvider.tsx'
import theme from './theme.ts'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </ThemeProvider>
  </StrictMode>,
)
