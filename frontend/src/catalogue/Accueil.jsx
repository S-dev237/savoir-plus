import { Link } from 'react-router'
import CarteLecon from '../commun/CarteLecon.jsx'
import { Chargement, ListeVide, MessageErreur } from '../commun/Etats.jsx'
import Fil from '../commun/Fil.jsx'
import { compter } from '../commun/format.js'
import Page from '../commun/Page.jsx'
import { indexEnCours } from '../commun/segments.js'
import { useSession } from '../commun/session.js'
import SigneMatiere from '../commun/SigneMatiere.jsx'
import { useChargement } from '../commun/useChargement.js'
import { lienMatiere, lireAccueil, lireMatieres } from './catalogue.js'
import './accueil.css'

export default function Accueil() {
  const { utilisateur } = useSession()
  const classeId = utilisateur?.classeId
  const accueil = useChargement(lireAccueil)
  const { nouveautes, classe } = accueil.donnees ?? {}

  return (
    <Page nom="Accueil" className="accueil">
      {accueil.chargement && <Chargement lignes={8} forme="grille" />}
      {accueil.erreur && <MessageErreur erreur={accueil.erreur} reessayer={accueil.recharger} />}
      {accueil.donnees && (
        <>
          {/* Place du module Visionnage : bloc « Reprendre ta leçon », à partir de l'historique. */}
          {nouveautes.length > 0 ? (
            <section aria-labelledby="nouveautes">
              <h1 id="nouveautes">{classe ? `Nouveau en ${classe}` : 'Nouvelles leçons'}</h1>
              <div className="grille">
                {nouveautes.map((lecon) => (
                  <CarteLecon key={lecon.id} lecon={lecon} />
                ))}
              </div>
            </section>
          ) : (
            <ListeVide titre="Pas encore de nouvelle leçon" lien="/catalogue" action="Voir le catalogue">
              Les leçons de ta classe apparaîtront ici dès leur publication.
            </ListeVide>
          )}
          {classeId && <TesMatieres classeId={classeId} />}
        </>
      )}
    </Page>
  )
}

function TesMatieres({ classeId }) {
  const { donnees: matieres, erreur, recharger } = useChargement(() => lireMatieres(classeId), [classeId])
  if (erreur) return <MessageErreur erreur={erreur} reessayer={recharger} />
  if (!matieres?.length) return null
  return (
    <section aria-labelledby="matieres">
      <h2 id="matieres">Tes matières</h2>
      <div className="tes-matieres">
        {matieres.map((matiere) => {
          const chapitre = matiere.fil ? indexEnCours(matiere.fil) + 1 : 0
          return (
            <Link key={matiere.id} to={lienMatiere(classeId, matiere.id)}>
              <SigneMatiere matiere={matiere.nom} />
              <span>
                <span className="tes-matieres-nom">
                  <span>{matiere.nom}</span>
                  <span className="discret">
                    {chapitre ? `Chapitre ${chapitre} sur ${matiere.fil.length}` : compter(matiere.nbLecons, 'leçon')}
                  </span>
                </span>
                <Fil segments={matiere.fil} />
              </span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
