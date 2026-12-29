import { Link } from 'react-router'
import Page from './Page.jsx'

// Une page qui n'a qu'un message : adresse inconnue, ou page qu'un autre module n'a pas encore livrée.
export default function PageSimple({ titre, children }) {
  return (
    <Page nom={titre}>
      <h1>{titre}</h1>
      <section className="message">
        <p>{children}</p>
        <Link className="bouton" to="/catalogue">
          Voir le catalogue
        </Link>
      </section>
    </Page>
  )
}
