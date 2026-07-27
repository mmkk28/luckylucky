import { Outlet } from 'react-router-dom'
import { Global, css } from '@emotion/react'
import { Footer } from '../Footer/Footer'
import { PageBackground, Wrapper, Title } from '../../App.styles'

const neutralTheme = css`
  :root {
    --ll-primary: #4a6741;
    --ll-accent: #D7AAA5;
    --ll-light: #fff;
    --ll-label: #4a6741;
    --ll-card-filter: none;
  }
`

export function NeutralLayout() {
  return (
    <>
      <Global styles={neutralTheme} />
      <PageBackground color="#8DAA7B" />
      <Wrapper>
        <Title>Lucky Lucky</Title>
        <Outlet />
        <Footer />
      </Wrapper>
    </>
  )
}
