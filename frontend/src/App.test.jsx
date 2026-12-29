import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import App from './App.jsx'
import { fauxBackend } from './test/fauxBackend.js'

describe('App', () => {
  it('affiche le nom de la plateforme', async () => {
    fauxBackend()
    render(<App />, { wrapper: MemoryRouter })
    expect(await screen.findByRole('link', { name: 'Savoir+, accueil' })).toBeInTheDocument()
  })

  it('signale une adresse inconnue', async () => {
    fauxBackend()
    render(
      <MemoryRouter initialEntries={['/nulle-part']}>
        <App />
      </MemoryRouter>,
    )
    expect(await screen.findByRole('heading', { name: 'Page introuvable' })).toBeInTheDocument()
  })
})
