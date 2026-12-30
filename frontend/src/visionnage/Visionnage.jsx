import { useRef, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router'
import Page from '../commun/Page.jsx'
import './visionnage.css'

const CLE_PROGRESS = 'savoir-plus:visionnage:progress:'
const INTERVALLE_SAUVEGARDE_MS = 5000

function lirePosition(id, positionInitiale) {
  try {
    const position = Number(window.localStorage.getItem(`${CLE_PROGRESS}${id}`))
    return {
      position: Number.isFinite(position) && position > 0 ? position : positionInitiale || 0,
      erreur: false,
    }
  } catch {
    return { position: positionInitiale || 0, erreur: true }
  }
}

export default function Visionnage() {
  const { id } = useParams()
  const { state } = useLocation()
  const lecon = state?.lecon

  if (!lecon || String(lecon.id) !== id) {
    return (
      <Page nom="Leçon" retour="/catalogue" className="visionnage-page">
        <section className="visionnage-message" role="alert">
          <h1>Ouvre une leçon depuis le catalogue</h1>
          <p>Les informations de cette leçon ne sont pas disponibles ici.</p>
          <Link className="visionnage-retour" to="/catalogue">
            Retour au catalogue
          </Link>
        </section>
      </Page>
    )
  }

  return <Lecteur key={lecon.id} lecon={lecon} />
}

function Lecteur({ lecon }) {
  const videoRef = useRef(null)
  const derniereSauvegarde = useRef(0)
  const [progressionInitiale] = useState(() => lirePosition(lecon.id, lecon.positionS))
  const [etatVideo, setEtatVideo] = useState('chargement')
  const [erreurStockage, setErreurStockage] = useState(progressionInitiale.erreur)

  function sauvegarder(video, forcer = false) {
    const maintenant = Date.now()
    if (!forcer && maintenant - derniereSauvegarde.current < INTERVALLE_SAUVEGARDE_MS) return

    try {
      window.localStorage.setItem(`${CLE_PROGRESS}${lecon.id}`, String(video.currentTime))
      derniereSauvegarde.current = maintenant
      setErreurStockage(false)
    } catch {
      setErreurStockage(true)
    }
  }

  function chargerMetadonnees() {
    const video = videoRef.current
    if (video && progressionInitiale.position > 0 && progressionInitiale.position < video.duration) {
      video.currentTime = progressionInitiale.position
    }
    setEtatVideo('pret')
  }

  return (
    <Page nom={lecon.titre} retour="/catalogue" className="visionnage-page">
      <article className="visionnage-lecon">
        <section className="visionnage-media" aria-label={`Vidéo de la leçon : ${lecon.titre}`}>
          <div className="visionnage-media-entete">
            <span className="visionnage-media-titre">
              <span className="visionnage-media-point" aria-hidden="true" />
              Regarder la leçon
            </span>
          </div>
          {lecon.urlVideo ? (
            <div className="visionnage-lecteur">
              <video
                ref={videoRef}
                aria-label={`Vidéo : ${lecon.titre}`}
                controls
                preload="metadata"
                src={lecon.urlVideo}
                onLoadedMetadata={chargerMetadonnees}
                onTimeUpdate={(event) => sauvegarder(event.currentTarget)}
                onPause={(event) => sauvegarder(event.currentTarget, true)}
                onEnded={(event) => {
                  event.currentTarget.currentTime = 0
                  sauvegarder(event.currentTarget, true)
                }}
                onError={() => setEtatVideo('erreur')}
              />
            </div>
          ) : (
            <p className="visionnage-message visionnage-message--erreur" role="alert">
              La vidéo de cette leçon n’est pas encore disponible.
            </p>
          )}
        </section>

        {lecon.urlVideo && etatVideo === 'chargement' && (
          <p className="visionnage-message" role="status">
            Chargement de la vidéo…
          </p>
        )}
        {etatVideo === 'erreur' && (
          <p className="visionnage-message visionnage-message--erreur" role="alert">
            La vidéo n’a pas pu être chargée. Vérifie ta connexion puis réessaie.
          </p>
        )}
        {erreurStockage && (
          <p className="visionnage-message visionnage-message--erreur" role="alert">
            La progression n’a pas pu être enregistrée sur cet appareil.
          </p>
        )}

        <header className="visionnage-entete">
          {(lecon.matiere || lecon.chapitre) && (
            <div className="visionnage-contexte">
              {lecon.matiere && <span>{lecon.matiere}</span>}
              {lecon.matiere && lecon.chapitre && <span aria-hidden="true">·</span>}
              {lecon.chapitre && <span>{lecon.chapitre}</span>}
            </div>
          )}
          <h1>{lecon.titre}</h1>
        </header>

        <section className="visionnage-resume" aria-labelledby="visionnage-resume-titre">
          <h2 id="visionnage-resume-titre">Au programme</h2>
          <p>{lecon.description || 'Aucune description disponible pour cette leçon.'}</p>
        </section>
      </article>
    </Page>
  )
}
