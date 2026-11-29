import { Outlet, useParams } from 'react-router-dom'
import { Global, css } from '@emotion/react'
import personasData from '../../../docs/persona-schemas-final.json'
import type { Persona } from '../../../lib/personas/types.js'
import { PersonaHeader } from '../PersonaHeader/PersonaHeader'
import { Footer } from '../Footer/Footer'
import { useHighContrast } from '../../hooks/useHighContrast'
import {
  PageBackground,
  TopBar,
  ContrastToggleWrapper,
  ContrastToggleLabel,
  ContrastToggleTrack,
  Wrapper,
  Title,
  SampleNotice,
} from '../../App.styles'
import { SAMPLE_NOTICE } from '../../../lib/sample/sampleReadings.js'

const personas = personasData as Persona[]

type Props = {
  isSample?: boolean
}

export function Layout({ isSample = false }: Props) {
  const { personaId } = useParams()
  const { highContrast, toggle } = useHighContrast()

  const persona = personas.find((p) => p.id === personaId) ?? null
  const theme = persona?.themeTokens
  const activePalette = theme ? (highContrast ? theme.paletteHighContrast : theme.palette) : null

  const themeCSS = activePalette
    ? css`
        :root {
          --ll-primary: ${activePalette[0]};
          --ll-accent: ${highContrast ? activePalette[0] : activePalette[1]};
          --ll-light: ${activePalette[2]};
          --ll-label: ${highContrast ? activePalette[0] : (persona?.labelColor ?? activePalette[0])};
          --ll-card-filter: ${highContrast ? 'none' : (theme?.cardFilter ?? 'none')};
        }
      `
    : css`:root {}`

  return (
    <>
      <Global styles={themeCSS} />
      <PageBackground
        url={theme?.backgroundUrl ?? 'https://storage.googleapis.com/fortune-teller-assets/landing/landing-bg.png'}
        color={theme ? '#f8f5f0' : '#8DAA7B'}
      />
      <Wrapper>
        <TopBar>
          <ContrastToggleWrapper>
            <ContrastToggleLabel>High contrast</ContrastToggleLabel>
            <ContrastToggleTrack
              active={highContrast}
              role="switch"
              aria-checked={highContrast}
              onClick={toggle}
            >
              {highContrast ? 'ON' : 'OFF'}
            </ContrastToggleTrack>
          </ContrastToggleWrapper>
        </TopBar>

        <Title>Lucky Lucky</Title>

        {isSample && <SampleNotice>{SAMPLE_NOTICE}</SampleNotice>}

        {persona && <PersonaHeader persona={persona} />}

        <Outlet />
      </Wrapper>
      <Footer />
    </>
  )
}
