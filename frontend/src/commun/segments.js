// Le fil : une ligne dont chaque segment est une leçon (ou un chapitre), aussi long que sa durée et rempli jusqu'où
// l'élève s'est arrêté. Un segment : { dureeS, positionS, terminee, enCours }. Tout est facultatif sauf le segment.

export function partVue({ dureeS, positionS, terminee }) {
  if (terminee) return 1
  return dureeS && positionS ? Math.min(1, positionS / dureeS) : 0
}

export function estCommencee(segment) {
  const part = partVue(segment)
  return part > 0 && part < 1
}

// Où en est l'élève : le segment désigné par le back end, sinon le dernier commencé. -1 s'il n'y en a pas.
export function indexEnCours(segments) {
  const designe = segments.findIndex((s) => s.enCours)
  return designe >= 0 ? designe : segments.findLastIndex(estCommencee)
}

// Sans détail venu du back end : des segments vides, tous de la même longueur.
export function segmentsVides(nombre) {
  return Array.from({ length: nombre || 0 }, () => ({}))
}

export function dureeTotale(segments) {
  return segments.reduce((total, s) => total + (s.dureeS || 0), 0)
}

export function dureeRestante(segments) {
  return segments.reduce((total, s) => total + (s.dureeS || 0) * (1 - partVue(s)), 0)
}

// Un chapitre vu de loin : ses leçons réunies en un seul segment.
export function resumer(segments) {
  const total = dureeTotale(segments)
  return {
    dureeS: total,
    positionS: total - dureeRestante(segments),
    terminee: segments.length > 0 && segments.every((s) => s.terminee),
    enCours: segments.some(estCommencee),
  }
}
