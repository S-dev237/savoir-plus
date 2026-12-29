import { vi } from 'vitest'
import { repondre } from '../../demo/api.js'

// Remplace fetch par le faux back end de la démonstration.
// remplacements : { '/catalogue/accueil': { statut: 500, corps: {…} } } pour tester un cas précis.
export function fauxBackend({ contratSeul = false, remplacements = {} } = {}) {
  const fetch = vi.fn(async (adresse, { method = 'GET' } = {}) => {
    const chemin = String(adresse).replace(/^\/api/, '').split('?')[0]
    const { statut, corps } = remplacements[chemin] ?? repondre(method, chemin, { contratSeul })
    return new Response(JSON.stringify(corps), { status: statut, headers: { 'Content-Type': 'application/json' } })
  })
  vi.stubGlobal('fetch', fetch)
  return fetch
}
