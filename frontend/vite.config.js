import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import demo from './demo/serveur.js'

export default defineConfig(({ mode }) => ({
  // `npm run demo` remplace le back end par un faux, en mémoire. `demo:contrat` ne donne que les champs du contrat.
  plugins: [react(), mode.startsWith('demo') && demo({ contratSeul: mode === 'demo-contrat' })],
  server: {
    // En développement, les appels à /api partent vers le back end Spring Boot.
    proxy: { '/api': 'http://localhost:8080' },
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
  },
}))
