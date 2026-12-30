// Un faux back end en mémoire pour le catalogue : `npm run demo` et les tests. Il suit le contrat de la répartition des
// modules (partie Catalogue). Rien d'ici ne part en production.
import { mathematiques, programme3e } from './donnees.js'

const OCTETS_PAR_SECONDE = 40_000
const eleve = { id: 1, nom: 'Élève de démonstration', email: 'eleve@example.org', role: 'APPRENANT', classeId: 4, classe: '3e' }

const arbre = [
  systeme(1, 'Système éducatif francophone', {
    '1er cycle': ['6e', '5e', '4e', '3e'],
    '2nd cycle': ['2nde', '1re', 'Terminale'],
  }),
  systeme(2, 'Système éducatif anglophone', {
    'First cycle': ['Form 1', 'Form 2', 'Form 3', 'Form 4', 'Form 5'],
    'Second cycle': ['Lower Sixth', 'Upper Sixth'],
  }),
]

function systeme(id, nom, cycles) {
  let classeId = (id - 1) * 7
  return {
    id,
    nom,
    cycles: Object.entries(cycles).map(([nomCycle, classes], i) => ({
      id: id * 10 + i,
      nom: nomCycle,
      classes: classes.map((classe) => ({ id: ++classeId, nom: classe })),
    })),
  }
}

// --- Matières, chapitres et leçons de chaque classe

const matieres = []
for (const classe of arbre.flatMap((s) => s.cycles).flatMap((c) => c.classes)) {
  // Hors de la 3e, seules les mathématiques sont remplies : l'autre matière montre l'état vide.
  const programme =
    classe.nom === eleve.classe
      ? programme3e
      : {
          Mathématiques: mathematiques[classe.nom].map((titre, i) => ({
            titre,
            lecons: Array.from({ length: 3 + (i % 4) }, (_, j) => [null, 360 + ((i * 97 + j * 61) % 300), 0]),
          })),
          [classe.nom.startsWith('F') || classe.nom.includes('Sixth') ? 'English' : 'Français']: [],
        }
  Object.entries(programme).forEach(([nom, chapitres], i) => matieres.push(matiere(classe.id * 100 + i, nom, chapitres, classe.id)))
}

function matiere(id, nom, chapitres, classeId) {
  return { id, nom, classeId, chapitres: chapitres.map((c, i) => chapitre(id * 100 + i, c, i + 1, nom)) }
}

function chapitre(id, { titre, lecons }, ordre, nomMatiere) {
  return {
    id,
    titre,
    ordre,
    lecons: lecons.map(([titreLecon, dureeS, vue, miniature, , description, urlVideo], i) => ({
      id: id * 100 + i,
      titre: titreLecon ?? `${titre}, partie ${i + 1}`,
      miniature: miniature ? `/miniatures/${miniature}.svg` : null,
      dureeS,
      matiere: nomMatiere,
      chapitre: titre,
      datePublication: '2026-12-20T08:00:00Z',
      positionS: vue === 1 ? 0 : Math.round(dureeS * vue),
      terminee: vue === 1,
      description,
      urlVideo,
      tailleOctets: dureeS * OCTETS_PAR_SECONDE,
    })),
  }
}

const lecons = matieres.flatMap((m) => m.chapitres).flatMap((c) => c.lecons)

// --- Ce que l'API renvoie

const somme = (liste, valeur) => liste.reduce((total, x) => total + valeur(x), 0)
const segment = ({ dureeS, positionS, terminee }) => ({ dureeS, positionS, terminee })

function segmentDeChapitre({ lecons: liste }) {
  return {
    dureeS: somme(liste, (l) => l.dureeS),
    positionS: somme(liste, (l) => (l.terminee ? l.dureeS : l.positionS)),
    terminee: liste.length > 0 && liste.every((l) => l.terminee),
    enCours: liste.some((l) => l.positionS > 0),
  }
}

const matiereDto = (m) => ({
  id: m.id,
  nom: m.nom,
  nbLecons: somme(m.chapitres, (c) => c.lecons.length),
  fil: m.chapitres.map(segmentDeChapitre),
})

const chapitreDto = (c) => ({ id: c.id, titre: c.titre, ordre: c.ordre, nbLecons: c.lecons.length, fil: c.lecons.map(segment) })

function nouveautes() {
  const deLaClasse = matieres.filter((m) => m.classeId === eleve.classeId)
  return deLaClasse
    .flatMap((m) => m.chapitres.flatMap((c) => c.lecons).filter((l) => l.miniature && l.titre !== 'Exercice type BEPC' && !l.terminee && !l.positionS).slice(0, 2))
    .slice(0, 10)
    .map((lecon) => {
      const voisines = lecons.filter((l) => l.chapitre === lecon.chapitre && l.matiere === lecon.matiere)
      return { ...lecon, numero: voisines.indexOf(lecon) + 1, fil: voisines.map(segment) }
    })
}

const FACULTATIFS = ['fil', 'numero', 'positionS', 'terminee', 'description', 'tailleOctets', 'urlVideo']

// contratSeul : retire les champs facultatifs, pour voir l'interface avec le strict minimum promis par le contrat.
export function repondre(methode, chemin, { contratSeul = false } = {}) {
  const corps = methode === 'GET' ? lire(chemin) : undefined
  if (!corps) return { statut: 404, corps: { code: 'INTROUVABLE', message: 'Cette page n’existe pas.' } }
  if (!contratSeul) return { statut: 200, corps }
  return {
    statut: 200,
    corps: JSON.parse(JSON.stringify(corps, (cle, valeur) => (FACULTATIFS.includes(cle) ? undefined : valeur))),
  }
}

function lire(chemin) {
  if (chemin === '/profil') return eleve
  if (chemin === '/catalogue/arbre') return arbre
  if (chemin === '/catalogue/accueil') return { classe: eleve.classe, nouveautes: nouveautes() }
  const [, type, id] = chemin.match(/^\/catalogue\/(classes|matieres|chapitres)\/(\d+)\/(?:matieres|chapitres|lecons)$/) ?? []
  if (type === 'classes') {
    const liste = matieres.filter((m) => m.classeId === Number(id))
    return liste.length ? liste.map(matiereDto) : undefined
  }
  if (type === 'matieres') return matieres.find((m) => m.id === Number(id))?.chapitres.map(chapitreDto)
  if (type === 'chapitres') return matieres.flatMap((m) => m.chapitres).find((c) => c.id === Number(id))?.lecons
  return undefined
}
