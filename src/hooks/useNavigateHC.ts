import { useNavigate, useSearchParams } from 'react-router-dom'

export function useNavigateHC() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const hc = searchParams.get('hc')

  return (path: string) => navigate(hc ? `${path}?hc=1` : path)
}
