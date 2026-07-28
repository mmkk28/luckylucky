import { Outlet } from 'react-router-dom'
import { Global, css } from '@emotion/react'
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

export function NeutralLayout() {
  return (
    <>
      <Global styles={neutralTheme} />
      <PageBackground url={`${GCS}/landing-bg.png`} color="#8DAA7B" />
      <Wrapper>
        <Outlet />
      </Wrapper>
      <Footer />
    </>
  )
}
