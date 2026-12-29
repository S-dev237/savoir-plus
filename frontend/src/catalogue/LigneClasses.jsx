import { Link } from 'react-router'
import { memeId } from './catalogue.js'
import { nomSysteme } from '../commun/format.js'
import { examenDe } from './examens.js'

// Un système éducatif est une ligne : ses classes se suivent, groupées par cycle, avec l'examen là où il tombe.
// Sur téléphone, la ligne descend et les systèmes sont côte à côte.
export default function LigneClasses({ systeme, classeOuverte, maClasse }) {
  const cycles = systeme.cycles.filter((cycle) => cycle.classes.length > 0)
  if (!cycles.length) return null
  return (
    <section className="ligne-classes" aria-label={`Système ${nomSysteme(systeme.nom).toLowerCase()}`}>
      <h2>{nomSysteme(systeme.nom)}</h2>
      <div className="cycles">
        {cycles.map((cycle) => (
          <div key={cycle.id} className="cycle" style={{ '--classes': cycle.classes.length }}>
            <h3>{cycle.nom}</h3>
            <ul>
              {cycle.classes.map((classe) => {
                const examen = examenDe(classe.nom)
                const ouverte = memeId(classe.id, classeOuverte)
                const mienne = memeId(classe.id, maClasse)
                return (
                  <li key={classe.id}>
                    <Link
                      className={`classe${ouverte ? ' est-ouverte' : ''}`}
                      to={`/catalogue?classe=${classe.id}`}
                      aria-current={ouverte ? 'true' : undefined}
                      preventScrollReset
                    >
                      {classe.nom}
                    </Link>
                    <span className="classe-notes">
                      {mienne && <span className="classe-mienne">ta classe</span>}
                      {examen && <span className="classe-examen">{examen}</span>}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
