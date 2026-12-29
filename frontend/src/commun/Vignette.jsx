import { useState } from 'react'
import { useEconomie } from './economie.js'
import SigneMatiere from './SigneMatiere.jsx'

// L'image d'une leçon. Sans image, si elle ne charge pas, ou en économie de données : le signe de la matière.
export default function Vignette({ miniature, matiere }) {
  const economie = useEconomie()
  const [enPanne, setEnPanne] = useState(null)

  if (!miniature || economie || enPanne === miniature) {
    return (
      <span className="vignette vignette-signe">
        <SigneMatiere matiere={matiere} />
      </span>
    )
  }
  return (
    <span className="vignette">
      <img src={miniature} alt="" loading="lazy" decoding="async" onError={() => setEnPanne(miniature)} />
    </span>
  )
}
