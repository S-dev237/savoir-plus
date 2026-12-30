import { useEffect } from 'react'
import { useLocation } from 'react-router'
import EnTete from './EnTete.jsx'
import { MenuBas, MenuLateral } from './Menu.jsx'
import './commun.css'

// Le cadre de toutes les pages : barre du haut, menu à gauche (ordinateur) ou en bas (téléphone), contenu.
// nom : titre de l'onglet. menuMatieres : ajoute au menu les matières de la classe.
export default function Page({ nom, titre, retour, menuMatieres = false, className = '', children }) {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="page">
      <title>{nom ? `${nom} · Savoir+` : 'Savoir+'}</title>
      <a className="aller-au-contenu" href="#contenu">
        Aller au contenu
      </a>
      <EnTete titre={titre} retour={retour} />
      <div className="page-corps">
        <MenuLateral avecMatieres={menuMatieres} />
        <main id="contenu" tabIndex={-1} className={className}>
          {children}
        </main>
      </div>
      <MenuBas />
    </div>
  )
}
