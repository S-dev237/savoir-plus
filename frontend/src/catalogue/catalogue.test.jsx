import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import App from '../App.jsx'
import { repondre } from '../../demo/api.js'
import { fauxBackend } from '../test/fauxBackend.js'
import { decrireChapitres } from './chapitres.js'
import { examenDe } from './examens.js'

function ouvrir(adresse, options) {
  const fetch = fauxBackend(options)
  render(
    <MemoryRouter initialEntries={[adresse]}>
      <App />
    </MemoryRouter>,
  )
  return fetch
}

const contenu = () => within(screen.getByRole('main'))

describe('Accueil', () => {
  it('montre les nouvelles leçons et les matières de la classe', async () => {
    ouvrir('/')
    expect(await screen.findByRole('heading', { name: 'Nouveau en 3e' })).toBeInTheDocument()
    expect(contenu().getByRole('link', { name: /La réciproque/ })).toHaveAttribute('href', expect.stringMatching(/^\/lecons\/\d+$/))
    expect(await contenu().findByRole('link', { name: /Physique-Chimie.*Chapitre 2 sur 5/ })).toBeInTheDocument()
  })

  it('associe une vidéo de démonstration directe à chaque leçon de l’accueil', () => {
    const { corps } = repondre('GET', '/catalogue/accueil')
    const prefixesAcceptes = [
      'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/',
      'https://archive.org/download/BigBuckBunny_124/Content/',
      'https://test-videos.co.uk/vids/sintel/mp4/h264/720/',
    ]

    expect(corps.nouveautes).toHaveLength(9)
    for (const lecon of corps.nouveautes) {
      expect(prefixesAcceptes.some((prefixe) => lecon.urlVideo?.startsWith(prefixe))).toBe(true)
      expect(lecon.urlVideo).toMatch(/\.mp4$/)
    }
  })

  it('reste sans erreur pour un compte sans classe', async () => {
    ouvrir('/', {
      remplacements: {
        '/profil': { statut: 200, corps: { id: 9, nom: 'Admin', role: 'ADMIN', classeId: null, classe: null } },
        '/catalogue/accueil': { statut: 200, corps: { classe: null, nouveautes: [] } },
      },
    })
    expect(await screen.findByRole('heading', { name: 'Pas encore de nouvelle leçon' })).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('propose de se connecter quand la session manque', async () => {
    const refus = { statut: 401, corps: { code: 'NON_CONNECTE', message: 'Connecte-toi.' } }
    ouvrir('/', { remplacements: { '/profil': refus, '/catalogue/accueil': refus } })
    expect(within(await screen.findByRole('alert')).getByRole('link', { name: 'Me connecter' })).toHaveAttribute('href', '/connexion')
  })

  it('permet de réessayer après une panne', async () => {
    const remplacements = { '/catalogue/accueil': { statut: 500, corps: { code: 'ERREUR', message: 'Le serveur a un problème.' } } }
    ouvrir('/', { remplacements })
    expect(await screen.findByText('Le serveur a un problème.')).toBeInTheDocument()
    delete remplacements['/catalogue/accueil']
    fireEvent.click(screen.getByRole('button', { name: 'Réessayer' }))
    expect(await screen.findByRole('heading', { name: 'Nouveau en 3e' })).toBeInTheDocument()
  })
})

describe('Catalogue', () => {
  it('descend de la classe au chapitre', async () => {
    ouvrir('/catalogue')
    // La classe de l'élève est ouverte d'office.
    expect(await screen.findByRole('link', { name: '3e', current: true })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('link', { name: '6e' }))
    expect(await screen.findByRole('heading', { name: 'Mathématiques, 6e' })).toBeInTheDocument()

    fireEvent.click(await contenu().findByRole('link', { name: /Français.*Bientôt/ }))
    expect(await screen.findByText('Aucune leçon pour le moment.')).toBeInTheDocument()

    fireEvent.click(contenu().getByRole('link', { name: /Mathématiques.*leçons/ }))
    const liste = await contenu().findByRole('link', { name: /^1.*leçons/ })
    fireEvent.click(liste)
    expect(await screen.findByRole('navigation', { name: 'Fil d’Ariane' })).toHaveTextContent('6e, francophoneMathématiquesChapitre 1')
  })

  it('sépare les deux systèmes éducatifs', async () => {
    ouvrir('/catalogue')
    const anglophone = await screen.findByRole('region', { name: 'Système anglophone' })
    expect(within(anglophone).getByRole('link', { name: 'Upper Sixth' })).toBeInTheDocument()
    expect(within(anglophone).queryByRole('link', { name: '6e' })).not.toBeInTheDocument()
  })

  it('accepte une base encore vide', async () => {
    ouvrir('/catalogue', { remplacements: { '/catalogue/arbre': { statut: 200, corps: [] } } })
    expect(await screen.findByText(/Le catalogue est encore vide/)).toBeInTheDocument()
  })
})

describe('Matière et chapitre', () => {
  it('transmet la leçon au lecteur depuis le chapitre', async () => {
    ouvrir('/classes/4/matieres/406/chapitres/40601')
    fireEvent.click(await screen.findByRole('link', { name: /Observer les plantes à fleurs/ }))
    expect(await screen.findByRole('heading', { name: 'Observer les plantes à fleurs' })).toBeInTheDocument()
  })

  it('montre où l’élève en est', async () => {
    ouvrir('/classes/4/matieres/400')
    expect(await screen.findByText('Tu en es au chapitre 4 sur 8.')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Propriété de Thalès.*Tu en es là, leçon 2 sur 5/ })).toBeInTheDocument()
  })

  it('range les leçons dans l’ordre et propose de reprendre', async () => {
    ouvrir('/classes/4/matieres/400/chapitres/40003')
    expect(await screen.findByRole('link', { name: 'Reprendre à 4:12' })).toHaveAttribute('href', '/lecons/4000301')
    expect(screen.getByText('5 leçons, 44 min, 107 Mo. Il te reste 33 min.')).toBeInTheDocument()
  })

  it.each([
    ['une matière', '/classes/4/matieres/999'],
    ['un chapitre', '/classes/4/matieres/400/chapitres/999'],
  ])('signale %s qui n’existe pas', async (_, adresse) => {
    ouvrir(adresse)
    expect(await screen.findByRole('alert')).toHaveTextContent(/n’existe pas/)
    expect(screen.queryByRole('button', { name: 'Réessayer' })).not.toBeInTheDocument()
  })

  it('annonce un chapitre sans leçon', async () => {
    ouvrir('/classes/4/matieres/400/chapitres/40003', { remplacements: { '/catalogue/chapitres/40003/lecons': { statut: 200, corps: [] } } })
    expect(await screen.findByRole('heading', { name: 'Aucune leçon pour le moment' })).toBeInTheDocument()
  })
})

describe('Avec les seuls champs du contrat', () => {
  it('n’invente ni avancement ni taille', async () => {
    ouvrir('/classes/4/matieres/400/chapitres/40003', { contratSeul: true })
    expect(await screen.findByText('5 leçons, 44 min.')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /Reprendre/ })).not.toBeInTheDocument()
    expect(contenu().queryByText(/Mo/)).not.toBeInTheDocument()
    expect(contenu().queryByText('À venir')).not.toBeInTheDocument()
  })

  it('compte les leçons au lieu des chapitres vus', async () => {
    ouvrir('/', { contratSeul: true })
    expect(await contenu().findByRole('link', { name: /Mathématiques.*39 leçons/ })).toBeInTheDocument()
  })
})

describe('decrireChapitres', () => {
  it('reconnaît les quatre états', () => {
    const vue = { dureeS: 100, terminee: true }
    const neuve = { dureeS: 100 }
    const etats = decrireChapitres([
      { nbLecons: 1, fil: [vue] },
      { nbLecons: 2, fil: [vue, neuve] },
      { nbLecons: 2, fil: [vue, { dureeS: 100, positionS: 40 }] },
      { nbLecons: 1, fil: [neuve] },
      { nbLecons: 0 },
    ]).map((c) => c.etat)
    expect(etats).toEqual(['Terminé', '1 leçon vue sur 2', 'Tu en es là, leçon 2 sur 2', 'À venir', 'Aucune leçon pour le moment'])
  })
})

describe('examenDe', () => {
  it('accepte les différentes écritures d’une classe', () => {
    expect(['3e', '1ère', 'Tle', 'Terminale', 'Upper Sixth', '5e'].map(examenDe)).toEqual([
      'BEPC',
      'Probatoire',
      'Baccalauréat',
      'Baccalauréat',
      'GCE A Level',
      undefined,
    ])
  })
})
