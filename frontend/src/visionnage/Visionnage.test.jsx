import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { MemoryRouter, Route, Routes } from 'react-router'
import Visionnage from './Visionnage.jsx'

const lecon = {
  id: 42,
  titre: 'Les parties d’une cellule',
  description: 'Découvre les éléments principaux qui composent une cellule.',
  matiere: 'SVT',
  chapitre: 'La cellule',
  urlVideo: 'https://example.test/lecon.mp4',
}

function afficher(leconState = lecon) {
  return render(
    <MemoryRouter
      initialEntries={[
        {
          pathname: `/lecons/${lecon.id}`,
          state: leconState ? { lecon: leconState } : null,
        },
      ]}
    >
      <Routes>
        <Route path="/lecons/:id" element={<Visionnage />} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('Visionnage', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  afterEach(() => {
    window.localStorage.clear()
    vi.restoreAllMocks()
  })

  it('affiche la leçon reçue du Catalogue dans le cadre partagé', () => {
    afficher()
    const video = screen.getByLabelText(`Vidéo : ${lecon.titre}`)
    const titre = screen.getByRole('heading', { name: lecon.titre })
    expect(titre).toBeInTheDocument()
    expect(video.compareDocumentPosition(titre) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(screen.getByText(lecon.description)).toBeInTheDocument()
    expect(screen.getByText(lecon.matiere)).toBeInTheDocument()
    expect(screen.getByText(lecon.chapitre)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Au programme' })).toBeInTheDocument()
    expect(video).toHaveAttribute('src', lecon.urlVideo)
    expect(screen.getByText('Regarder la leçon')).toBeInTheDocument()
    expect(screen.queryByText(/La lecture démarre/)).not.toBeInTheDocument()
  })

  it('reprend et sauvegarde la progression sur cet appareil', () => {
    window.localStorage.setItem('savoir-plus:visionnage:progress:42', '18')
    afficher()

    const video = screen.getByLabelText(`Vidéo : ${lecon.titre}`)
    Object.defineProperty(video, 'duration', { configurable: true, value: 120 })
    Object.defineProperty(video, 'currentTime', {
      configurable: true,
      writable: true,
      value: 0,
    })

    fireEvent.loadedMetadata(video)
    expect(video.currentTime).toBe(18)

    video.currentTime = 31
    fireEvent.pause(video)
    expect(window.localStorage.getItem('savoir-plus:visionnage:progress:42')).toBe('31')
  })

  it('signale une URL vidéo absente', () => {
    afficher({ ...lecon, urlVideo: undefined })
    expect(screen.getByRole('alert')).toHaveTextContent(
      'La vidéo de cette leçon n’est pas encore disponible.',
    )
  })

  it('demande de revenir au Catalogue si la route est ouverte sans les données de la leçon', () => {
    afficher(null)
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Ouvre une leçon depuis le catalogue',
    )
  })

  it('signale une erreur de chargement vidéo', () => {
    afficher()
    fireEvent.error(screen.getByLabelText(`Vidéo : ${lecon.titre}`))
    expect(screen.getByRole('alert')).toHaveTextContent(
      'La vidéo n’a pas pu être chargée.',
    )
  })

  it('signale si le navigateur refuse l’accès à la progression locale', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('Stockage indisponible')
    })

    afficher()
    expect(screen.getByRole('alert')).toHaveTextContent(
      'La progression n’a pas pu être enregistrée sur cet appareil.',
    )
  })
})
