import { lazy, Suspense } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import PageSimple from './commun/PageSimple.jsx'
import Secours from './commun/Secours.jsx'
import SessionProvider from './commun/SessionProvider.jsx'

// Chaque page est téléchargée quand on l'ouvre : la première visite pèse moins lourd sur une connexion lente.
const Accueil = lazy(() => import('./catalogue/Accueil.jsx'))
const Catalogue = lazy(() => import('./catalogue/Catalogue.jsx'))
const Matiere = lazy(() => import('./catalogue/Matiere.jsx'))
const Chapitre = lazy(() => import('./catalogue/Chapitre.jsx'))
const Visionnage = lazy(() => import('./visionnage/Visionnage.jsx'))

// Place des pages des autres modules vers lesquelles le catalogue mène déjà : remplacer PageSimple par la vraie page.
const aVenir = (titre) => <PageSimple titre={titre}>Cette page arrive bientôt.</PageSimple>

export default function App() {
  const { pathname } = useLocation()
  return (
    <SessionProvider>
      <Secours key={pathname}>
        <Suspense fallback={null}>
          <Routes>
            {/* Catalogue */}
            <Route path="/" element={<Accueil />} />
            <Route path="/catalogue" element={<Catalogue />} />
            <Route path="/classes/:classeId/matieres/:matiereId" element={<Matiere />} />
            <Route path="/classes/:classeId/matieres/:matiereId/chapitres/:chapitreId" element={<Chapitre />} />
            {/* Visionnage */}
            <Route path="/lecons/:id" element={<Visionnage />} />
            {/* Authentification */}
            <Route path="/connexion" element={aVenir('Connexion')} />
            <Route path="/profil" element={aVenir('Ton profil')} />
            <Route path="*" element={<PageSimple titre="Page introuvable">Cette adresse ne mène nulle part.</PageSimple>} />
          </Routes>
        </Suspense>
      </Secours>
    </SessionProvider>
  )
}
