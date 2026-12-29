import { sansAccents } from './format.js'

const SIGNES = {
  maths: (
    <>
      <path d="M24 7 6 40H42Z" />
      <path className="accent" strokeWidth="5" d="M11 25H37" />
    </>
  ),
  physique: (
    <>
      <path d="M4 24H13M35 24H44" />
      <circle cx="24" cy="24" r="11" />
      <path className="accent" strokeWidth="4" d="M17 17 31 31M31 17 17 31" />
    </>
  ),
  chimie: (
    <>
      <path d="M19 6V19L8 38C7 41 8 43 11 43H37C40 43 41 41 40 38L29 19V6M15 6H33" />
      <path className="accent" strokeWidth="5" d="M15 32H33" />
    </>
  ),
  svt: (
    <>
      <path d="M8 40C6 18 18 7 41 7 42 30 30 42 8 40Z" />
      <path className="accent" strokeWidth="5" d="M5 43 30 18" />
    </>
  ),
  francais: (
    <>
      <path strokeWidth="4" d="M12 14 4 24 12 34M21 14 13 24 21 34" />
      <path className="accent" strokeWidth="4" d="M27 14 35 24 27 34M36 14 44 24 36 34" />
    </>
  ),
  anglais: (
    <>
      <path d="M5 8H43V35H22L12 43V35H5Z" />
      <path className="accent" strokeWidth="4" d="M16 15V28M16 21.5H24M24 15V28M32 20V28M32 14V16.5" />
    </>
  ),
  histoire: (
    <>
      <path strokeWidth="5" d="M7 9H41M10 41H38" />
      <path d="M15 12V38M33 12V38" />
      <path className="accent" strokeWidth="5" d="M24 12V38" />
    </>
  ),
  geographie: (
    <>
      <circle cx="24" cy="24" r="18" />
      <path d="M24 6C12 16 12 32 24 42 36 32 36 16 24 6Z" />
      <path className="accent" strokeWidth="5" d="M6 24H42" />
    </>
  ),
  informatique: (
    <>
      <path d="M18 7C10 7 13 21 6 24 13 27 10 41 18 41M30 7C38 7 35 21 42 24 35 27 38 41 30 41" />
      <path className="accent" strokeWidth="5" d="M24 17V31" />
    </>
  ),
  autre: (
    <>
      <path d="M24 8V40" />
      <path className="accent" strokeWidth="5" d="M8 24H40" />
    </>
  ),
}

// Le nom des matières vient de la base : on reconnaît la famille, en français comme en anglais. L'ordre compte
// (« Physique-Chimie » est de la physique, « Chimie » seule est de la chimie).
const FAMILLES = [
  [/^math/, 'maths'],
  [/phys/, 'physique'],
  [/chimi|chemi/, 'chimie'],
  [/svt|biolog|science/, 'svt'],
  [/^fran|^french/, 'francais'],
  [/^angl|^engl/, 'anglais'],
  [/^hist/, 'histoire'],
  [/^geog/, 'geographie'],
  [/^info|comput/, 'informatique'],
]

export default function SigneMatiere({ matiere }) {
  const nom = sansAccents(matiere)
  const famille = FAMILLES.find(([motif]) => motif.test(nom))?.[1] ?? 'autre'
  return (
    <svg
      aria-hidden="true"
      className="signe"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinejoin="round"
    >
      {SIGNES[famille]}
    </svg>
  )
}
