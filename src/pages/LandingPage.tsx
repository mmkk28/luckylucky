import { Link } from 'react-router-dom'
import styled from '@emotion/styled'

const GCS = 'https://storage.googleapis.com/fortune-teller-assets/landing'

const Hero = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  padding: 0.5rem 0;
  text-align: center;
`

const Logo = styled.img`
  max-width: 440px;
  width: 100%;
  height: auto;
  display: block;
`

const Tagline = styled.p`
  font-size: 1.05rem;
  color: var(--ll-primary, #333);
  opacity: 0.75;
  margin: 0;
  line-height: 1.5;
`

const StartButton = styled(Link)`
  display: inline-block;
  padding: 0.75rem 2rem;
  font-size: 1rem;
  font-weight: 700;
  border-radius: 8px;
  background: var(--ll-primary, #111);
  color: #fff;
  text-decoration: none;
  transition: opacity 0.15s ease;

  &:hover {
    opacity: 0.85;
  }

  &:focus-visible {
    outline: 3px solid var(--ll-primary, #111);
    outline-offset: 3px;
    border-radius: 8px;
  }
`

const AboutLink = styled(Link)`
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--ll-primary, #333);
  opacity: 0.65;
  text-decoration: none;

  &:hover {
    opacity: 1;
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 3px solid var(--ll-primary, #111);
    outline-offset: 2px;
    border-radius: 2px;
  }
`

export function LandingPage() {
  return (
    <Hero>
      <Logo src={`${GCS}/logo.png`} alt="Lucky Lucky" />
      <Tagline>The cards have been waiting.</Tagline>
      <StartButton to="/read">Start reading</StartButton>
      <AboutLink to="/about">Behind Lucky Lucky →</AboutLink>
    </Hero>
  )
}
