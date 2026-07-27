import { Outlet, Link } from 'react-router-dom'
import { Global, css } from '@emotion/react'
import styled from '@emotion/styled'
import { Footer } from '../Footer/Footer'
import { PageBackground, Wrapper } from '../../App.styles'

const neutralTheme = css`
  :root {
    --ll-primary: #4a6741;
    --ll-accent: #D7AAA5;
    --ll-light: #fff;
    --ll-label: #4a6741;
    --ll-card-filter: none;
  }
`

const GCS = 'https://storage.googleapis.com/fortune-teller-assets/landing'

const LogoLink = styled(Link)`
  display: flex;
  justify-content: center;
  margin-bottom: 1rem;

  &:focus-visible {
    outline: 3px solid var(--ll-primary, #111);
    outline-offset: 4px;
    border-radius: 4px;
  }
`

const LogoImage = styled.img`
  max-width: 320px;
  width: 100%;
  height: auto;
  display: block;
`

export function NeutralLayout() {
  return (
    <>
      <Global styles={neutralTheme} />
      <PageBackground url={`${GCS}/landing-bg.png`} color="#8DAA7B" />
      <Wrapper>
        <LogoLink to="/">
          <LogoImage src={`${GCS}/logo.png`} alt="Lucky Lucky" />
        </LogoLink>
        <Outlet />
      </Wrapper>
      <Footer />
    </>
  )
}
