import { Link, useSearchParams } from 'react-router'
import { Chargement, MessageErreur } from '../commun/Etats.jsx'
import Fil from '../commun/Fil.jsx'
import { compter, matiereCourte, nomSysteme } from '../commun/format.js'
import Page from '../commun/Page.jsx'
import { useSession } from '../commun/session.js'
import SigneMatiere from '../commun/SigneMatiere.jsx'
import { useChargement } from '../commun/useChargement.js'
import { lienChapitre, lienMatiere, lireArbre, lireChapitres, lireMatieres, memeId, trouverClasse } from './catalogue.js'
import { decrireChapitres } from './chapitres.js'
import LigneClasses from './LigneClasses.jsx'
import './catalogue.css'

// Système > Cycle > Classe > Matière > Chapitre. L'adresse garde les choix (?classe=…&matiere=…), donc le bouton
// Retour du téléphone remonte d'un niveau. Sur ordinateur tout est visible à la fois, avec la classe de l'élève
// ouverte d'office ; sur téléphone, le CSS ne montre que l'étape en cours.
export default function Catalogue() {
  const [parametres] = useSearchParams()
  const { utilisateur } = useSession()
  const maClasse = utilisateur?.classeId
  const arbre = useChargement(lireArbre)

  const choixClasse = parametres.get('classe')
  const choixMatiere = parametres.get('matiere')
  const etape = !choixClasse ? 'classe' : !choixMatiere ? 'matiere' : 'chapitre'

  const premiere = arbre.donnees?.flatMap((s) => s.cycles).flatMap((c) => c.classes)[0]
  const lieu = trouverClasse(arbre.donnees, choixClasse ?? maClasse ?? premiere?.id)

  return (
    <Page nom="Catalogue" className={`catalogue etape-${etape}`}>
      <h1 className="catalogue-titre">Catalogue</h1>
      {arbre.chargement && <Chargement lignes={3} />}
      {arbre.erreur && <MessageErreur erreur={arbre.erreur} reessayer={arbre.recharger} />}
      {arbre.donnees && !premiere && <p>Le catalogue est encore vide. Reviens bientôt.</p>}
      {premiere && (
        <div className="choix-classe">
          <p className="etape-titre">Choisis ta classe</p>
          <div className="systemes">
            {arbre.donnees.map((systeme) => (
              <LigneClasses key={systeme.id} systeme={systeme} classeOuverte={lieu?.classe.id} maClasse={maClasse} />
            ))}
          </div>
        </div>
      )}
      {arbre.donnees && choixClasse && !lieu && <p>Cette classe n’existe pas. Choisis-en une dans la liste.</p>}
      {lieu && <Niveau key={lieu.classe.id} lieu={lieu} choixMatiere={choixMatiere} etape={etape} />}
    </Page>
  )
}

function Niveau({ lieu, choixMatiere, etape }) {
  const { systeme, cycle, classe } = lieu
  const matieres = useChargement(() => lireMatieres(classe.id), [classe.id])
  const matiere = matieres.donnees?.find((m) => memeId(m.id, choixMatiere)) ?? matieres.donnees?.[0]
  const versClasse = `/catalogue?classe=${classe.id}`

  return (
    <div className="niveau">
      <nav className="lieu" aria-label="Où tu es">
        <span>{nomSysteme(systeme.nom)}</span>
        <span>{cycle.nom}</span>
        <span>{classe.nom}</span>
        {matiere && <strong aria-current="page">{matiere.nom}</strong>}
      </nav>
      <nav className="etapes" aria-label="Étapes">
        <Link to="/catalogue" className="faite">
          {classe.nom}
        </Link>
        <Link to={versClasse} className={etape === 'chapitre' ? 'faite' : ''} aria-current={etape === 'matiere' ? 'step' : undefined}>
          {etape === 'chapitre' && matiere ? matiereCourte(matiere.nom) : 'Matière'}
        </Link>
        <span aria-current={etape === 'chapitre' ? 'step' : undefined}>Chapitre</span>
      </nav>
      {matieres.chargement && <Chargement lignes={4} />}
      {matieres.erreur && <MessageErreur erreur={matieres.erreur} reessayer={matieres.recharger} />}
      {matieres.donnees && !matiere && <p className="aucune">Aucune matière pour le moment en {classe.nom}.</p>}
      {matiere && (
        <div className="niveau-corps">
          <div className="choix-matiere">
            <p className="etape-titre">{classe.nom} : quelle matière ?</p>
            <ul>
              {matieres.donnees.map((m) => (
                <li key={m.id}>
                  <Link
                    className={`matiere${m.id === matiere.id ? ' est-ouverte' : ''}`}
                    to={`${versClasse}&matiere=${m.id}`}
                    aria-current={m.id === matiere.id ? 'true' : undefined}
                  >
                    <SigneMatiere matiere={m.nom} />
                    <span className="matiere-nom">{m.nom}</span>
                    <span className="matiere-nombre">{m.nbLecons ? compter(m.nbLecons, 'leçon') : 'Bientôt'}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Chapitres key={matiere.id} classe={classe} matiere={matiere} />
        </div>
      )}
    </div>
  )
}

function Chapitres({ classe, matiere }) {
  const { donnees, chargement, erreur, recharger } = useChargement(() => lireChapitres(matiere.id), [matiere.id])
  return (
    <section className="choix-chapitre">
      <header>
        <h2>
          {matiere.nom}, {classe.nom}
        </h2>
        <Link className="lien" to={lienMatiere(classe.id, matiere.id)}>
          Ouvrir la matière
        </Link>
      </header>
      {chargement && <Chargement lignes={4} />}
      {erreur && <MessageErreur erreur={erreur} reessayer={recharger} />}
      {donnees?.length === 0 && <p className="aucune">Aucune leçon pour le moment.</p>}
      {donnees?.length > 0 && (
        <ol>
          {decrireChapitres(donnees).map((c) => (
            <li key={c.id}>
              <Link className={`chapitre chapitre-${c.avancement}`} to={lienChapitre(classe.id, matiere.id, c.id)}>
                <span className="chapitre-numero">{c.numero}</span>
                <span className="chapitre-titre">{c.titre}</span>
                <span className="chapitre-etat">{c.avancement === 'nouveau' && c.nbLecons ? c.contenu : c.etat}</span>
                <span className="chapitre-fil" style={{ width: c.largeur }}>
                  <Fil segments={c.segments} taille="petite" fond={c.avancement === 'ici' ? 'orange' : 'blanc'} />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
