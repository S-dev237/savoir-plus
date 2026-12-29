import { useSyncExternalStore } from 'react'

// Mode économie de données : les images deviennent de simples signes et la vidéo ne se charge qu'au clic.
// Le choix est gardé sur l'appareil. Sans choix, on suit le réglage « économiseur de données » du téléphone.
const CLE = 'savoir-eco'
const abonnes = new Set()

function lire() {
  try {
    const choix = localStorage.getItem(CLE)
    if (choix !== null) return choix === '1'
  } catch {
    // Stockage bloqué par le navigateur : on garde le réglage du téléphone.
  }
  return navigator.connection?.saveData === true
}

let actif = lire()

export function basculerEconomie() {
  actif = !actif
  try {
    localStorage.setItem(CLE, actif ? '1' : '0')
  } catch {
    // Le choix vaut alors jusqu'à la fermeture de la page.
  }
  abonnes.forEach((prevenir) => prevenir())
}

function abonner(prevenir) {
  abonnes.add(prevenir)
  return () => abonnes.delete(prevenir)
}

export function useEconomie() {
  return useSyncExternalStore(abonner, () => actif)
}
