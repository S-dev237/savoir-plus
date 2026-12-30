import { Link } from 'react-router'
import Fil from './Fil.jsx'
import { matiereCourte, phrase } from './format.js'
import { etatLecon, filDeLecon, rangLecon } from './lecon.js'
import Vignette from './Vignette.jsx'

// Une leçon dans une grille (LeconResumeDto). `action` : place d'un bouton, par exemple « À regarder plus tard » du
// module Interactions.
// Sur téléphone, la carte se couche : image à gauche, texte à droite.
export default function CarteLecon({ lecon, action }) {
  const etat = etatLecon(lecon)
  return (
    <article className="carte">
      <Link className="carte-lien" to={`/lecons/${lecon.id}`} state={{ lecon }}>
        <span className="carte-image">
          <Vignette miniature={lecon.miniature} matiere={lecon.matiere} />
          <Fil {...filDeLecon(lecon)} taille="petite" />
        </span>
        <span className="carte-texte">
          <span className="titre-lecon">{lecon.titre}</span>
          <span className="discret">{phrase(matiereCourte(lecon.matiere), rangLecon(lecon) || lecon.chapitre)}</span>
          <span className={`etat-lecon ${etat.ton}`}>{etat.texte}</span>
        </span>
      </Link>
      {action}
    </article>
  )
}
