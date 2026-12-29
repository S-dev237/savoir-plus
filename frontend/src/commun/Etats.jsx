import { Link } from 'react-router'

// Les états d'une page autres que son contenu : chargement, vide et erreur.

export function Chargement({ lignes = 4, forme = 'lignes' }) {
  return (
    <div className={`attente attente-${forme}`} role="status">
      <span className="invisible">Chargement…</span>
      {Array.from({ length: lignes }, (_, i) => (
        <div key={i} className="attente-bloc" aria-hidden="true">
          <span className="attente-image" />
          <span className="attente-texte" />
          <span className="attente-texte court" />
        </div>
      ))}
    </div>
  )
}

export function ListeVide({ titre, children, lien, action }) {
  return (
    <section className="vide">
      <div className="vide-fil" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <h2>{titre}</h2>
      {children && <p>{children}</p>}
      {lien && (
        <Link className="bouton" to={lien}>
          {action}
        </Link>
      )}
    </section>
  )
}

export function MessageErreur({ erreur, reessayer }) {
  if (erreur?.statut === 401) {
    return (
      <section className="message" role="alert">
        <p>Connecte-toi pour retrouver les leçons de ta classe.</p>
        <Link className="bouton" to="/connexion">
          Me connecter
        </Link>
      </section>
    )
  }
  return (
    <section className="message" role="alert">
      <p>{erreur?.message ?? 'Quelque chose n’a pas marché.'}</p>
      {reessayer && erreur?.statut !== 404 && erreur?.statut !== 403 && (
        <button type="button" className="bouton" onClick={reessayer}>
          Réessayer
        </button>
      )}
      {(erreur?.statut === 404 || erreur?.statut === 403) && (
        <Link className="bouton" to="/catalogue">
          Voir le catalogue
        </Link>
      )}
    </section>
  )
}
