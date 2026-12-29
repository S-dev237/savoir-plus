import { Component } from 'react'

// Si le code d'une page n'arrive pas (réseau coupé) ou si elle plante, l'élève voit un message au lieu d'un écran
// blanc. React n'offre ce filet que sous forme de classe.
export default class Secours extends Component {
  state = { panne: false }

  static getDerivedStateFromError() {
    return { panne: true }
  }

  render() {
    if (!this.state.panne) return this.props.children
    return (
      <main className="secours">
        <section className="message" role="alert">
          <h1>La page ne s’est pas chargée</h1>
          <p>Vérifie ton réseau, puis réessaie.</p>
          <button type="button" className="bouton" onClick={() => window.location.reload()}>
            Réessayer
          </button>
        </section>
      </main>
    )
  }
}
