// Tous les appels au back end passent par ici : cookie de session, jeton CSRF et erreurs.
const BASE = '/api'

const MESSAGES = {
  0: 'Pas de connexion. Vérifie ton réseau, puis réessaie.',
  401: 'Connecte-toi pour voir cette page.',
  403: 'Tu n’as pas accès à cette page.',
  404: 'Cette page n’existe pas ou n’est plus disponible.',
}

// Le back end répond toujours { code, message, champs } en cas d'erreur. Le message peut s'afficher tel quel.
export class ErreurApi extends Error {
  constructor(statut, corps) {
    super(corps?.message || MESSAGES[statut] || 'Le serveur ne répond pas. Réessaie dans un instant.')
    this.name = 'ErreurApi'
    this.statut = statut
    this.code = corps?.code
    this.champs = corps?.champs
  }
}

function lireCookie(nom) {
  const paire = document.cookie.split('; ').find((c) => c.startsWith(`${nom}=`))
  return paire ? decodeURIComponent(paire.slice(nom.length + 1)) : null
}

function adresse(chemin, parametres = {}) {
  const requete = new URLSearchParams()
  for (const [nom, valeur] of Object.entries(parametres)) {
    if (valeur !== undefined && valeur !== null && valeur !== '') requete.set(nom, valeur)
  }
  const suite = requete.toString()
  return BASE + chemin + (suite ? `?${suite}` : '')
}

async function appeler(methode, url, corps, options) {
  const headers = { Accept: 'application/json' }
  if (corps !== undefined) headers['Content-Type'] = 'application/json'
  // Spring Security dépose le jeton dans le cookie XSRF-TOKEN et l'attend dans cet en-tête.
  const jeton = methode === 'GET' ? null : lireCookie('XSRF-TOKEN')
  if (jeton) headers['X-XSRF-TOKEN'] = jeton

  let reponse
  try {
    reponse = await fetch(url, {
      method: methode,
      headers,
      credentials: 'same-origin',
      body: corps === undefined ? undefined : JSON.stringify(corps),
      ...options,
    })
  } catch {
    throw new ErreurApi(0)
  }
  if (reponse.status === 204) return null
  const contenu = await reponse.json().catch(() => null)
  if (!reponse.ok || contenu === null) throw new ErreurApi(reponse.ok ? 502 : reponse.status, contenu)
  return contenu
}

// Deux composants qui demandent la même chose en même temps partagent un seul appel : c'est autant de données
// économisées pour l'élève.
const enCours = new Map()

function lire(chemin, parametres) {
  const url = adresse(chemin, parametres)
  if (!enCours.has(url)) {
    enCours.set(url, appeler('GET', url).finally(() => enCours.delete(url)))
  }
  return enCours.get(url)
}

export const api = {
  get: lire,
  post: (chemin, corps) => appeler('POST', adresse(chemin), corps),
  put: (chemin, corps, options) => appeler('PUT', adresse(chemin), corps, options),
  patch: (chemin, corps) => appeler('PATCH', adresse(chemin), corps),
  delete: (chemin) => appeler('DELETE', adresse(chemin)),
}
