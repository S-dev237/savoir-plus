import { Link, NavLink, useLocation, useParams } from 'react-router'
import { lireMatieres } from '../catalogue/catalogue.js'
import Fil from './Fil.jsx'
import Icone from './Icones.jsx'
import { useSession } from './session.js'
import SigneMatiere from './SigneMatiere.jsx'
import { useChargement } from './useChargement.js'

// Chaque module ajoute ici sa page : À regarder plus tard (Interactions), Historique (Visionnage)…
const PAGES = [
  { lien: '/', nom: 'Accueil', icone: 'accueil' },
  { lien: '/catalogue', nom: 'Catalogue', icone: 'catalogue' },
]

export function MenuLateral({ avecMatieres }) {
  return (
    <nav className="menu-lateral" aria-label="Menu principal">
      {PAGES.map(({ lien, nom, icone }) => (
        <NavLink key={lien} to={lien} end className="menu-lien">
          <Icone nom={icone} />
          {nom}
        </NavLink>
      ))}
      {avecMatieres && <MatieresDeLaClasse />}
    </nav>
  )
}

function MatieresDeLaClasse() {
  const { utilisateur } = useSession()
  const { classeId, matiereId } = useParams()
  const maClasse = utilisateur?.classeId
  const { donnees: matieres } = useChargement(() => (maClasse ? lireMatieres(maClasse) : []), [maClasse])
  if (!matieres?.length) return null
  return (
    <>
      <h2>Tes matières de {utilisateur.classe}</h2>
      {matieres.map((matiere) => {
        const ouverte = String(maClasse) === classeId && String(matiere.id) === matiereId
        return (
          <Link
            key={matiere.id}
            to={`/classes/${maClasse}/matieres/${matiere.id}`}
            className={`menu-lien menu-matiere${ouverte ? ' active' : ''}`}
          >
            <SigneMatiere matiere={matiere.nom} />
            <span>
              {matiere.nom}
              <Fil segments={matiere.fil} taille="petite" />
            </span>
          </Link>
        )
      })}
    </>
  )
}

export function MenuBas() {
  // Les pages Matière et Chapitre font partie du catalogue.
  const dansCatalogue = useLocation().pathname.startsWith('/classes/')
  return (
    <nav className="menu-bas" aria-label="Menu principal">
      {PAGES.map(({ lien, nom, icone }) => (
        <NavLink
          key={lien}
          to={lien}
          end
          className={({ isActive }) => (isActive || (dansCatalogue && lien === '/catalogue') ? 'active' : undefined)}
        >
          <Icone nom={icone} taille={22} />
          {nom}
        </NavLink>
      ))}
    </nav>
  )
}
