import { repondre } from './api.js'

// Branche le faux back end sur le serveur de Vite : `vite --mode demo`, ou `vite preview --mode demo` après un build.
export default function demo(options) {
  const brancher = (serveur) => {
    serveur.middlewares.use('/api', (requete, reponse) => {
      const { statut, corps } = repondre(requete.method, requete.url.split('?')[0], options)
      reponse.writeHead(statut, { 'Content-Type': 'application/json' })
      reponse.end(JSON.stringify(corps))
    })
  }
  return { name: 'savoir-demo', configureServer: brancher, configurePreviewServer: brancher }
}
