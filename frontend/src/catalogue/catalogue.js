import { api } from '../commun/api.js'

export const lireArbre = () => api.get('/catalogue/arbre')
export const lireMatieres = (classeId) => api.get(`/catalogue/classes/${classeId}/matieres`)
export const lireChapitres = (matiereId) => api.get(`/catalogue/matieres/${matiereId}/chapitres`)
export const lireLecons = (chapitreId) => api.get(`/catalogue/chapitres/${chapitreId}/lecons`)
export const lireAccueil = () => api.get('/catalogue/accueil')

// Les adresses des pages : un seul endroit à changer.
export const lienMatiere = (classeId, matiereId) => `/classes/${classeId}/matieres/${matiereId}`
export const lienChapitre = (classeId, matiereId, chapitreId) =>
  `${lienMatiere(classeId, matiereId)}/chapitres/${chapitreId}`

export const memeId = (a, b) => String(a) === String(b)

// Remonte d'une classe à son cycle et à son système.
export function trouverClasse(arbre, classeId) {
  for (const systeme of arbre ?? []) {
    for (const cycle of systeme.cycles) {
      const classe = cycle.classes.find((c) => memeId(c.id, classeId))
      if (classe) return { systeme, cycle, classe }
    }
  }
  return null
}
