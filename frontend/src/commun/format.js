// 252 → « 4:12 »
export function horloge(secondes) {
  const s = Math.max(0, Math.round(secondes || 0))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const reste = String(s % 60).padStart(2, '0')
  return h ? `${h}:${String(m).padStart(2, '0')}:${reste}` : `${m}:${reste}`
}

// 2668 → « 44 min »
export function duree(secondes) {
  const minutes = Math.max(1, Math.round((secondes || 0) / 60))
  if (minutes < 60) return `${minutes} min`
  return `${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, '0')}`
}

// Rien si le back end ne donne pas la taille : on n'invente pas de chiffre.
export function taille(octets) {
  return octets ? `${Math.max(1, Math.round(octets / 1e6))} Mo` : ''
}

export function compter(nombre, nom) {
  return `${nombre} ${nom}${nombre > 1 ? 's' : ''}`
}

// Assemble les morceaux présents : phrase('6:48', '') → « 6:48 »
export function phrase(...morceaux) {
  return morceaux.filter(Boolean).join(', ')
}

export function sansAccents(texte = '') {
  return texte
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

// « Système éducatif francophone » → « Francophone »
export function nomSysteme(nom = '') {
  const court = nom.replace(/^syst[èe]me( éducatif)?\s+/i, '')
  return court.charAt(0).toUpperCase() + court.slice(1)
}

// Le nom long ne tient pas toujours sur un téléphone.
export function matiereCourte(nom = '') {
  return nom === 'Mathématiques' ? 'Maths' : nom
}
