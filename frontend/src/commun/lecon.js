import { horloge, phrase, taille } from './format.js'
import { estCommencee } from './segments.js'

// « Vue en entier », « Arrêtée à 4:12 sur 9:35 » ou « 6:48, 16 Mo »
export function etatLecon(lecon) {
  if (lecon.terminee) return { texte: 'Vue en entier', ton: 'finie' }
  if (estCommencee(lecon)) {
    return { texte: `Arrêtée à ${horloge(lecon.positionS)} sur ${horloge(lecon.dureeS)}`, ton: 'commencee' }
  }
  return { texte: phrase(lecon.dureeS ? horloge(lecon.dureeS) : '', taille(lecon.tailleOctets)), ton: 'nouvelle' }
}

// La ligne sous une carte : tout le chapitre si le back end donne `fil`, sinon la leçon seule.
export function filDeLecon(lecon) {
  if (lecon.fil?.length && lecon.numero) return { segments: lecon.fil, courant: lecon.numero - 1 }
  return { segments: [lecon], courant: -1 }
}

export function rangLecon(lecon) {
  return lecon.numero && lecon.fil?.length ? `leçon ${lecon.numero} sur ${lecon.fil.length}` : ''
}
