import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Page from './Page.jsx'

describe('Page', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('ne traite pas le résultat de scrollTo comme une fonction de nettoyage', () => {
    const erreur = vi.spyOn(console, 'error').mockImplementation(() => {})
    vi.spyOn(window, 'scrollTo').mockReturnValue(Promise.resolve())

    render(
      <MemoryRouter>
        <Page nom="Test" retour="/">
          <p>Contenu de test</p>
        </Page>
      </MemoryRouter>,
    )

    expect(screen.getByText('Contenu de test')).toBeInTheDocument()
    expect(window.scrollTo).toHaveBeenCalledWith(0, 0)
    expect(erreur).not.toHaveBeenCalled()
  })
})
