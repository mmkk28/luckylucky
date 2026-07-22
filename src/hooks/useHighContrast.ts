import { useSearchParams } from 'react-router-dom'

export function useHighContrast() {
  const [searchParams, setSearchParams] = useSearchParams()
  const highContrast = searchParams.get('hc') === '1'

  function toggle() {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      if (highContrast) next.delete('hc')
      else next.set('hc', '1')
      return next
    }, { replace: true })
  }

  return { highContrast, toggle }
}
