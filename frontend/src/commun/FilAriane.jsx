import { Link } from 'react-router'

// etapes : [{ nom, lien }]. La dernière, sans lien, est la page où l'on est.
export default function FilAriane({ etapes }) {
  return (
    <nav className="ariane" aria-label="Fil d’Ariane">
      <ol>
        {etapes.map(({ nom, lien }) => (
          <li key={nom}>{lien ? <Link to={lien}>{nom}</Link> : <span aria-current="page">{nom}</span>}</li>
        ))}
      </ol>
    </nav>
  )
}
