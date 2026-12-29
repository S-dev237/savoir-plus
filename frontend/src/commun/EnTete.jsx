import { Link } from 'react-router'
import { basculerEconomie, useEconomie } from './economie.js'
import Icone from './Icones.jsx'
import Logo from './Logo.jsx'
import { useSession } from './session.js'

// La même barre sur ordinateur et sur téléphone ; le CSS cache ce qui ne sert pas.
// titre et retour : sur téléphone, remplacent le logo par une flèche et le nom du niveau au-dessus.
export default function EnTete({ titre, retour }) {
  return (
    <header className={`entete${titre ? ' avec-titre' : ''}`}>
      <Link className="entete-logo" to="/" aria-label="Savoir+, accueil">
        <Logo />
      </Link>
      {titre && (
        <span className="entete-titre">
          <Link className="bouton-icone" to={retour} aria-label="Retour">
            <Icone nom="retour" />
          </Link>
          {titre}
        </span>
      )}
      {/* Place du module Recherche : le champ de recherche. */}
      <span className="entete-outils">
        <BoutonEconomie />
        <Compte />
      </span>
    </header>
  )
}

function BoutonEconomie() {
  const actif = useEconomie()
  return (
    <button type="button" className="economie" aria-pressed={actif} aria-label="Économie de données" onClick={basculerEconomie}>
      <span className="economie-long">Économie de données</span>
      <span className="economie-court">Éco</span>
      <span className="interrupteur" aria-hidden="true" />
    </button>
  )
}

function Compte() {
  const { statut, utilisateur } = useSession()
  if (statut === 'chargement') return null
  if (statut === 'visiteur') {
    return (
      <Link className="entete-compte" to="/connexion">
        <Icone nom="compte" />
        <span>Me connecter</span>
      </Link>
    )
  }
  return (
    <Link className="entete-compte" to="/profil">
      <Icone nom="compte" />
      <span>{utilisateur.classe ? `Classe : ${utilisateur.classe}` : utilisateur.nom}</span>
    </Link>
  )
}
