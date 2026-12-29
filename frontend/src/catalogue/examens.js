import { sansAccents } from '../commun/format.js'

// L'examen qui termine une classe. La base ne le contient pas : c'est un repère affiché sous la ligne des classes.
const EXAMENS = {
  cm2: 'CEP',
  '3e': 'BEPC',
  '1re': 'Probatoire',
  '1ere': 'Probatoire',
  premiere: 'Probatoire',
  tle: 'Baccalauréat',
  terminale: 'Baccalauréat',
  'form 5': 'GCE O Level',
  'upper sixth': 'GCE A Level',
}

export function examenDe(classe) {
  return EXAMENS[sansAccents(classe).trim()]
}
