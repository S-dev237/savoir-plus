import { indexEnCours, partVue } from './segments.js'

// taille : 'petite', 'moyenne' ou 'grande'. fond : 'blanc' ou 'orange'.
// courant : le segment à épaissir (par défaut, celui où l'élève s'est arrêté).
export default function Fil({ segments, taille = 'moyenne', fond = 'blanc', vertical = false, courant, titre }) {
  if (!segments?.length) return null
  const epais = courant ?? indexEnCours(segments)
  const connues = segments.filter((s) => s.dureeS)
  const moyenne = connues.reduce((t, s) => t + s.dureeS, 0) / (connues.length || 1) || 1
  const etiquette = titre ?? (epais >= 0 ? `Partie ${epais + 1} en cours, sur ${segments.length}` : `${segments.length} parties`)

  return (
    <div role="img" aria-label={etiquette} className={`fil fil-${taille} fil-${fond}${vertical ? ' fil-vertical' : ''}`}>
      {segments.map((segment, i) => {
        const part = partVue(segment)
        const position = `${(part * 100).toFixed(1)}%`
        return (
          <span
            key={i}
            className={`fil-segment${i === epais ? ' est-courant' : ''}`}
            style={{ flexGrow: segment.dureeS || moyenne, '--part': position }}
          >
            <span className="fil-vu" />
            {i === epais && part > 0 && part < 1 && <span className="fil-repere" />}
          </span>
        )
      })}
    </div>
  )
}
