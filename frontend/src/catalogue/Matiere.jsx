import { Link, useParams } from 'react-router'
import { Chargement, MessageErreur } from '../commun/Etats.jsx'
import Fil from '../commun/Fil.jsx'
import FilAriane from '../commun/FilAriane.jsx'
import { nomSysteme } from '../commun/format.js'
import Page from '../commun/Page.jsx'
import { indexEnCours, resumer } from '../commun/segments.js'
import SigneMatiere from '../commun/SigneMatiere.jsx'
import { useChargement } from '../commun/useChargement.js'
import { lienChapitre, lireChapitres } from './catalogue.js'
import { decrireChapitres } from './chapitres.js'
import { useNiveau } from './useNiveau.js'
import './niveaux.css'

export default function Matiere() {
  const { classeId, matiereId } = useParams()
  const { classe, systeme, matiere, erreur } = useNiveau(classeId, matiereId)
  const chapitres = useChargement(() => lireChapitres(matiereId), [matiereId])
  const versCatalogue = `/catalogue?classe=${classeId}`

  const liste = decrireChapitres(chapitres.donnees ?? [])
  const avecFil = liste.length > 0 && liste.every((c) => c.fil)
  const fil = avecFil ? liste.map((c) => resumer(c.segments)) : []
  const ici = indexEnCours(fil)
  const panne = erreur ?? chapitres.erreur

  return (
    <Page nom={matiere?.nom} titre={classe && `${classe.nom}, ${nomSysteme(systeme.nom).toLowerCase()}`} retour={versCatalogue} menuMatieres className="niveau-page">
      {panne && <MessageErreur erreur={panne} reessayer={chapitres.recharger} />}
      {!panne && !(matiere && classe) && <Chargement lignes={6} />}
      {!panne && matiere && classe && (
        <>
          <header>
            <FilAriane
              etapes={[
                { nom: 'Catalogue', lien: '/catalogue' },
                { nom: `${classe.nom}, ${nomSysteme(systeme.nom).toLowerCase()}`, lien: versCatalogue },
                { nom: matiere.nom },
              ]}
            />
            <h1 className="titre-matiere">
              <SigneMatiere matiere={matiere.nom} />
              {matiere.nom}
            </h1>
            {avecFil && (
              <div className="matiere-fil">
                <Fil segments={fil} taille="grande" />
                <div aria-hidden="true">
                  {fil.map((s, i) => (
                    <span key={liste[i].id} style={{ flexGrow: s.dureeS || 1 }}>
                      {i + 1}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {ici >= 0 && (
              <p>
                Tu en es au chapitre {ici + 1} sur {liste.length}.
              </p>
            )}
          </header>
          {chapitres.chargement && <Chargement lignes={6} />}
          {chapitres.donnees?.length === 0 && <p>Aucune leçon pour le moment.</p>}
          {liste.length > 0 && (
            <ol className="chapitres" aria-label="Chapitres dans l’ordre">
              {liste.map((c) => (
                <li key={c.id}>
                  <Link className={`rang-chapitre chapitre-${c.avancement}`} to={lienChapitre(classeId, matiereId, c.id)}>
                    <span className="rang-numero">{c.numero}</span>
                    <span className="rang-titre">
                      <span>{c.titre}</span>
                      <span className="rang-contenu">{c.contenu}</span>
                    </span>
                    <span className="rang-etat">{c.etat}</span>
                    <span className="rang-fil">
                      <span style={{ width: c.avancement === 'ici' ? '100%' : c.largeur }}>
                        <Fil
                          segments={c.segments}
                          taille={c.avancement === 'ici' ? 'grande' : 'moyenne'}
                          fond={c.avancement === 'ici' ? 'orange' : 'blanc'}
                        />
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </>
      )}
    </Page>
  )
}
