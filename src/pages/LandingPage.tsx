import { useRef } from 'react'
import { Hero, LogoWrapper, Logo, Tagline, StartButton, AboutLink } from './LandingPage.styles'

const GCS = 'https://storage.googleapis.com/fortune-teller-assets/landing'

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
      <StartButton to="/sample">Try a sample reading</StartButton>
      <AboutLink to="/about">Behind Lucky Lucky →</AboutLink>
    </Hero>
  )
}
