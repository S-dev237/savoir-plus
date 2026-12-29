import { useMemo } from 'react'
import { api } from './api.js'
import { SessionContexte } from './session.js'
import { useChargement } from './useChargement.js'

// Demande une seule fois qui est connecté. Le module Authentification appelle `actualiser` après une connexion, une
// déconnexion ou un changement de classe.
export default function SessionProvider({ children }) {
  const { donnees, chargement, recharger } = useChargement(() => api.get('/profil'))
  const valeur = useMemo(
    () => ({
      statut: chargement ? 'chargement' : donnees ? 'connecte' : 'visiteur',
      utilisateur: donnees ?? null,
      actualiser: recharger,
    }),
    [chargement, donnees, recharger],
  )
  return <SessionContexte value={valeur}>{children}</SessionContexte>
}
