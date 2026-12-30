import { Link, useParams } from 'react-router'
import { Chargement, ListeVide, MessageErreur } from '../commun/Etats.jsx'
import Fil from '../commun/Fil.jsx'
import FilAriane from '../commun/FilAriane.jsx'
import { compter, duree, horloge, matiereCourte, nomSysteme, phrase, taille } from '../commun/format.js'
import Page from '../commun/Page.jsx'
import { dureeRestante, dureeTotale, estCommencee, indexEnCours } from '../commun/segments.js'
import { useChargement } from '../commun/useChargement.js'
import Vignette from '../commun/Vignette.jsx'
import { lienChapitre, lienMatiere, lireChapitres, lireLecons, memeId } from './catalogue.js'
import { decrireChapitres } from './chapitres.js'
import { useNiveau } from './useNiveau.js'
import './niveaux.css'

export default function Chapitre() {
  const { classeId, matiereId, chapitreId } = useParams()
  const { classe, systeme, matiere, erreur } = useNiveau(classeId, matiereId)
  const chapitres = useChargement(() => lireChapitres(matiereId), [matiereId])
  const lecons = useChargement(() => lireLecons(chapitreId), [chapitreId])

  const liste = decrireChapitres(chapitres.donnees ?? [])
  const index = liste.findIndex((c) => memeId(c.id, chapitreId))
  const chapitre = liste[index]
  const inconnu = chapitres.donnees && !chapitre && { statut: 404, message: 'Ce chapitre n’existe pas.' }
  const panne = erreur ?? chapitres.erreur ?? (inconnu || lecons.erreur)
  const versMatiere = lienMatiere(classeId, matiereId)

  return (
    <Page nom={chapitre?.titre} titre={matiere && `${matiereCourte(matiere.nom)}, ${classe.nom}`} retour={versMatiere} menuMatieres className="niveau-page">
      {panne && <MessageErreur erreur={panne} reessayer={lecons.recharger} />}
      {!panne && !(chapitre && matiere) && <Chargement lignes={5} />}
      {!panne && chapitre && matiere && (
        <>
          <header>
            <FilAriane
              etapes={[
                { nom: 'Catalogue', lien: '/catalogue' },
                { nom: `${classe.nom}, ${nomSysteme(systeme.nom).toLowerCase()}`, lien: `/catalogue?classe=${classeId}` },
                { nom: matiere.nom, lien: versMatiere },
                { nom: `Chapitre ${chapitre.numero}` },
              ]}
            />
            <h1>{chapitre.titre}</h1>
            {lecons.donnees?.length > 0 && <Resume lecons={lecons.donnees} />}
          </header>
          {lecons.chargement && <Chargement lignes={5} />}
          {lecons.donnees?.length === 0 && (
            <ListeVide titre="Aucune leçon pour le moment" lien={versMatiere} action="Voir les autres chapitres">
              Les leçons de ce chapitre apparaîtront ici dès leur publication.
            </ListeVide>
          )}
          {lecons.donnees?.length > 0 && <Lecons lecons={lecons.donnees} />}
          <Voisins avant={liste[index - 1]} apres={liste[index + 1]} lien={(id) => lienChapitre(classeId, matiereId, id)} />
        </>
      )}
    </Page>
  )
}

function Resume({ lecons }) {
  const total = dureeTotale(lecons)
  const reste = dureeRestante(lecons)
  const octets = lecons.every((l) => l.tailleOctets) ? lecons.reduce((t, l) => t + l.tailleOctets, 0) : 0
  return (
    <p>
      {phrase(compter(lecons.length, 'leçon'), total ? duree(total) : '', taille(octets))}.
      {total > 0 && reste === 0 && ' Tu as tout vu.'}
      {reste > 0 && reste < total && ` Il te reste ${duree(reste)}.`}
    </p>
  )
}

// Vide si le back end ne dit rien de l'avancement.
function etatDansChapitre(lecon) {
  if (lecon.terminee) return 'Vue en entier'
  if (estCommencee(lecon)) return `Arrêtée à ${horloge(lecon.positionS)}`
  return lecon.terminee === false ? 'À venir' : ''
}

// Les leçons pendent sous le fil : plus une leçon est longue, plus sa colonne est large. Sur téléphone, le fil descend
// le long de la page. Au-delà de 6 leçons, les colonnes seraient trop étroites : on revient à une grille.
function Lecons({ lecons }) {
  const ici = indexEnCours(lecons)
  const suspendues = lecons.length <= 6
  const colonnes = suspendues ? { '--colonnes': lecons.map((l) => `minmax(120px, ${l.dureeS || 1}fr)`).join(' ') } : undefined
  return (
    <ol className={suspendues ? 'lecons suspendues' : 'lecons'} style={colonnes}>
      {lecons.map((lecon, i) => {
        const etat = etatDansChapitre(lecon)
        const courante = i === ici
        return (
          <li key={lecon.id} className={courante ? 'est-ici' : ''} style={{ '--hauteur': `${Math.min(180, 60 + (lecon.dureeS || 0) / 7)}px` }}>
            <span className="lecon-fil">
              <Fil segments={[lecon]} courant={courante ? 0 : -1} taille="grande" titre={phrase(`Leçon ${i + 1}`, etat)} />
            </span>
            <span className="lecon-fil-vertical" aria-hidden="true">
              <Fil segments={[lecon]} courant={courante ? 0 : -1} vertical />
            </span>
            <div className="lecon-bloc">
              <Link to={`/lecons/${lecon.id}`} state={{ lecon }}>
                <Vignette miniature={lecon.miniature} matiere={lecon.matiere} />
                <span className="lecon-textes">
                  <span className={`lecon-etat${lecon.terminee || courante ? '' : ' discret'}`}>
                    <span className="lecon-numero">{i + 1}</span>
                    {etat}
                  </span>
                  <span className="titre-lecon">{lecon.titre}</span>
                  <span className="lecon-taille">
                    {phrase(lecon.dureeS ? horloge(lecon.dureeS) : '', taille(lecon.tailleOctets))}
                  </span>
                </span>
              </Link>
              {courante && (
                <Link className="bouton" to={`/lecons/${lecon.id}`} state={{ lecon }}>
                  Reprendre à {horloge(lecon.positionS)}
                </Link>
              )}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

function Voisins({ avant, apres, lien }) {
  if (!avant && !apres) return null
  return (
    <nav className="voisins" aria-label="Avant et après">
      {[avant, apres].filter(Boolean).map((c) => (
        <Link key={c.id} to={lien(c.id)} className={c === avant ? 'voisin-avant' : undefined}>
          <span className="discret">
            {c === apres && 'Ensuite, c'}
            {c === avant && 'C'}hapitre {c.numero}
          </span>
          <span className="voisin-titre">{c.titre}</span>
          <Fil segments={c.segments} />
          <span>{c.avancement === 'nouveau' ? c.contenu : c.etat}</span>
        </Link>
      ))}
    </nav>
  )
}
