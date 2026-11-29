import { useNavigate, useSearchParams } from 'react-router-dom'

// Appends ?hc=1 to a path when high-contrast mode is on, for links and redirects
export function useHCPath() {
  const [searchParams] = useSearchParams()
  const hc = searchParams.get('hc')

  return (path: string) => (hc ? `${path}?hc=1` : path)
}

export function useNavigateHC() {
  const navigate = useNavigate()
  const withHC = useHCPath()

  return (path: string) => navigate(withHC(path))
}
