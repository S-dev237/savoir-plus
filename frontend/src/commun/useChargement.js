import { useCallback, useEffect, useEffectEvent, useState } from 'react'

// Charge des données et suit les états d'une page : chargement, contenu ou erreur (l'état vide dépend du contenu).
// `cles` contient tout ce dont dépend l'appel : s'il change, on recharge.
export function useChargement(charger, cles = []) {
  const [essai, setEssai] = useState(0)
  const [reponse, setReponse] = useState({ demande: null })
  const demande = JSON.stringify([essai, ...cles])
  const lancer = useEffectEvent(async () => charger())

  useEffect(() => {
    let actuelle = true
    lancer().then(
      (donnees) => actuelle && setReponse({ demande, donnees }),
      (erreur) => actuelle && setReponse({ demande, erreur }),
    )
    // Une réponse arrivée trop tard (on a changé de page) est ignorée.
    return () => {
      actuelle = false
    }
  }, [demande])

  const recharger = useCallback(() => setEssai((n) => n + 1), [])
  // Tant que la réponse affichée n'est pas celle de la demande en cours, on charge.
  const chargement = reponse.demande !== demande
  return {
    donnees: chargement ? undefined : reponse.donnees,
    erreur: chargement ? undefined : reponse.erreur,
    chargement,
    recharger,
  }
}
