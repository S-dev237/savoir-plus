import '@testing-library/jest-dom/vitest'
import { cleanup, configure } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// Les pages sont téléchargées à la demande : la première prend un peu de temps.
configure({ asyncUtilTimeout: 4000 })
window.scrollTo = () => {}
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
