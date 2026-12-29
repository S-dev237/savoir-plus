import { useChargement } from '../commun/useChargement.js'
import { lireArbre, lireMatieres, memeId, trouverClasse } from './catalogue.js'

// Les pages Matière et Chapitre s'ouvrent aussi par un lien direct : on retrouve les noms à partir des identifiants
// de l'adresse.
export function useNiveau(classeId, matiereId) {
  const { donnees, erreur } = useChargement(async () => {
    const [arbre, matieres] = await Promise.all([lireArbre(), lireMatieres(classeId)])
    const lieu = trouverClasse(arbre, classeId)
    const matiere = matieres.find((m) => memeId(m.id, matiereId))
    if (!lieu || !matiere) throw Object.assign(new Error('Cette matière n’existe pas.'), { statut: 404 })
    return { ...lieu, matiere }
  }, [classeId, matiereId])
  return { ...donnees, erreur }
}
