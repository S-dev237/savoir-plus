import { compter, duree, phrase } from '../commun/format.js'
import { dureeTotale, indexEnCours, segmentsVides } from '../commun/segments.js'

// « À venir » seulement si le back end a dit que rien n'est vu.
function nouveau({ nbLecons, fil }) {
  if (!nbLecons) return 'Aucune leçon pour le moment'
  return fil ? 'À venir' : ''
}

// Prépare les chapitres d'une matière pour l'affichage. `fil` (une entrée par leçon) est facultatif : sans lui, on ne
// connaît que le nombre de leçons et l'avancement n'est pas affiché.
export function decrireChapitres(chapitres) {
  const plusLong = Math.max(1, ...chapitres.map((c) => dureeTotale(c.fil ?? [])))
  return chapitres.map((chapitre, i) => {
    const segments = chapitre.fil ?? segmentsVides(chapitre.nbLecons)
    const total = dureeTotale(segments)
    const vues = segments.filter((s) => s.terminee).length
    const enCours = indexEnCours(segments)
    const contenu = phrase(compter(chapitre.nbLecons, 'leçon'), total ? duree(total) : '')
    let avancement = 'nouveau'
    if (enCours >= 0) avancement = 'ici'
    else if (vues > 0) avancement = vues === segments.length ? 'fini' : 'commence'
    return {
      ...chapitre,
      numero: i + 1,
      segments,
      largeur: total ? `${((total / plusLong) * 100).toFixed(1)}%` : '100%',
      contenu,
      avancement,
      etat: {
        ici: `Tu en es là, leçon ${enCours + 1} sur ${segments.length}`,
        fini: 'Terminé',
        commence: `${compter(vues, 'leçon')} vue${vues > 1 ? 's' : ''} sur ${segments.length}`,
        nouveau: nouveau(chapitre),
      }[avancement],
    }
  })
}
