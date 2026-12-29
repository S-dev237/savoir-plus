import { render, screen } from '@testing-library/react'
import { lazy, Suspense } from 'react'
import { expect, it, vi } from 'vitest'
import Secours from './Secours.jsx'

it('affiche un message quand le code d’une page n’arrive pas', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  const Perdue = lazy(() => Promise.reject(new TypeError('Failed to fetch dynamically imported module')))
  render(
    <Secours>
      <Suspense fallback={null}>
        <Perdue />
      </Suspense>
    </Secours>,
  )
  expect(await screen.findByRole('alert')).toHaveTextContent('La page ne s’est pas chargée')
  expect(screen.getByRole('button', { name: 'Réessayer' })).toBeInTheDocument()
  vi.restoreAllMocks()
})
