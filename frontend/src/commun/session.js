import { createContext, useContext } from 'react'

// statut : 'chargement', 'connecte' ou 'visiteur'. utilisateur : UtilisateurDto { id, nom, email, role, classeId, classe }.
export const SessionContexte = createContext({ statut: 'visiteur', utilisateur: null, actualiser: () => {} })

export function useSession() {
  return useContext(SessionContexte)
}
