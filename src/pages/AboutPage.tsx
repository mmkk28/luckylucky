import { Link } from 'react-router-dom'
import styled from '@emotion/styled'

const BackButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.88rem;
  color: var(--ll-primary, #333);
  opacity: 0.65;
  text-decoration: none;
  margin-bottom: 1.5rem;

  &:hover {
    opacity: 1;
  }

  &:focus-visible {
    outline: 3px solid var(--ll-primary, #111);
    outline-offset: 2px;
    border-radius: 2px;
  }
`

const ProfileRow = styled.div`
  display: flex;
  gap: 1.25rem;
  align-items: flex-start;
`

const Avatar = styled.img`
  width: 96px;
  height: 96px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
  border: 3px solid var(--ll-accent, #D7AAA5);
`

const ProfileDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  min-width: 0;
`

const Name = styled.h2`
  margin: 0;
  font-size: 1.4rem;
  color: var(--ll-primary, #111);
`

const Bio = styled.p`
  font-size: 0.95rem;
  line-height: 1.75;
  color: var(--ll-primary, #333);
  opacity: 0.85;
  margin: 0;
`

const Links = styled.div`
  display: flex;
  gap: 1rem;
`

const ExternalLink = styled.a`
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--ll-primary, #111);
  text-decoration: none;
  border-bottom: 2px solid var(--ll-accent, #D7AAA5);
  padding-bottom: 1px;
  transition: opacity 0.15s ease;

  &:hover {
    opacity: 0.75;
  }

  &:focus-visible {
    outline: 3px solid var(--ll-primary, #111);
    outline-offset: 3px;
    border-radius: 2px;
  }
`

export function AboutPage() {
  return (
    <div>
      <BackButton to="/">← Back</BackButton>

      <ProfileRow>
        <Avatar
          src="https://storage.googleapis.com/fortune-teller-assets/landing/my-avatar.png"
          alt="Mai"
        />
        <ProfileDetails>
          <Name>Mai</Name>
          <Bio>
            I used to be a dietitian — now I build software. The jump felt huge at the time, but it
            turns out debugging a production incident and figuring out why a patient's labs don't add up
            scratch the same itch: dig in, trace it back, find the actual cause. These days I'm a
            full-stack engineer working in TypeScript and Node.js, and outside of work I'm almost always
            building something small and slightly too ambitious, like this one.
          </Bio>
          <Links>
            <ExternalLink
              href="https://github.com/mmkk28"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </ExternalLink>
            <ExternalLink
              href="https://www.linkedin.com/in/kanokornkijkamhaeng28"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </ExternalLink>
          </Links>
        </ProfileDetails>
      </ProfileRow>
    </div>
  )
}
