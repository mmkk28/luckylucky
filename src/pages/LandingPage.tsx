import { useRef } from 'react'
import { Link } from 'react-router-dom'
import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'

const GCS = 'https://storage.googleapis.com/fortune-teller-assets/landing'

const holoSweep = keyframes`
  0%   { background-position: 200% 50%; }
  100% { background-position: -200% 50%; }
`

const Hero = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  padding: 0.5rem 0;
  text-align: center;
`

const LogoWrapper = styled.div`
  position: relative;
  display: inline-block;
  border-radius: 12px;
  transform-style: preserve-3d;
  cursor: default;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: linear-gradient(
      115deg,
      transparent 20%,
      rgba(255, 255, 255, 0.06) 35%,
      rgba(210, 235, 255, 0.28) 42%,
      rgba(255, 255, 255, 0.45) 50%,
      rgba(220, 255, 235, 0.28) 58%,
      rgba(255, 255, 255, 0.06) 65%,
      transparent 80%
    );
    background-size: 300% 300%;
    mix-blend-mode: screen;
    opacity: 0;
    transition: opacity 0.3s ease;
    pointer-events: none;
    z-index: 1;
  }

  &:hover::before {
    opacity: 1;

    @media (prefers-reduced-motion: no-preference) {
      animation: ${holoSweep} 2.5s linear infinite;
    }
  }
`

const Logo = styled.img`
  max-width: 440px;
  width: 100%;
  height: auto;
  display: block;
  border-radius: 12px;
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
  const logoRef = useRef<HTMLDivElement>(null)

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const element = logoRef.current
    if (!element) return
    const rect = element.getBoundingClientRect()
    const rotateX = ((e.clientY - rect.top - rect.height / 2) / rect.height) * -8
    const rotateY = ((e.clientX - rect.left - rect.width / 2) / rect.width) * 8
    element.style.transition = 'transform 80ms ease'
    element.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
  }

  function handleMouseLeave() {
    const element = logoRef.current
    if (!element) return
    element.style.transition = 'transform 300ms ease'
    element.style.transform = 'perspective(600px) rotateX(0deg) rotateY(0deg)'
  }

  return (
    <Hero>
      <LogoWrapper
        ref={logoRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <Logo src={`${GCS}/logo.png`} alt="Lucky Lucky" />
      </LogoWrapper>
      <Tagline>The cards have been waiting.</Tagline>
      <StartButton to="/read">Start reading</StartButton>
      <AboutLink to="/about">Behind Lucky Lucky →</AboutLink>
    </Hero>
  )
}
