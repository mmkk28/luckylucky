import { Link } from 'react-router-dom'
import styled from '@emotion/styled'

const BackButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.85rem;
  color: var(--ll-primary, #333);
  opacity: 0.6;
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

const PageTitle = styled.h1`
  margin: 0 0 1.5rem;
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--ll-primary, #111);
  opacity: 0.5;
`

const ProfileRow = styled.div`
  display: flex;
  gap: 1.5rem;
  align-items: flex-start;
`

const Avatar = styled.img`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  display: block;
  border: 4px solid var(--ll-accent, #D7AAA5);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);
  flex-shrink: 0;
`

const ProfileDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  min-width: 0;
`

const Name = styled.h2`
  margin: 0;
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--ll-primary, #111);
  letter-spacing: -0.01em;
`

const TagLine = styled.p`
  margin: 0;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--ll-primary, #333);
  opacity: 0.55;
  text-transform: uppercase;
  letter-spacing: 0.08em;
`

const Divider = styled.hr`
  width: 40px;
  border: none;
  border-top: 2px solid var(--ll-accent, #D7AAA5);
  margin: 0;
  align-self: flex-start;
`

const Bio = styled.p`
  font-size: 0.95rem;
  line-height: 1.8;
  color: var(--ll-primary, #333);
  opacity: 0.85;
  margin: 0;
`

const LinkRow = styled.div`
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
`

const ExternalLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--ll-primary, #111);
  text-decoration: none;
  padding: 0.5rem 1rem;
  border: 2px solid var(--ll-accent, #D7AAA5);
  border-radius: 999px;
  transition: background 0.15s ease, color 0.15s ease;

  &:hover {
    background: var(--ll-accent, #D7AAA5);
    color: #fff;
  }

  &:focus-visible {
    outline: 3px solid var(--ll-primary, #111);
    outline-offset: 3px;
  }
`

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

export function AboutPage() {
  return (
    <div>
      <BackButton to="/">← Back</BackButton>

      <PageTitle>Behind Lucky Lucky</PageTitle>

      <ProfileRow>
        <Avatar
          src="https://storage.googleapis.com/fortune-teller-assets/landing/my-avatar.png"
          alt="Mai"
        />

        <ProfileDetails>
          <Name>Mai</Name>
          <TagLine>Full-stack engineer</TagLine>
          <Divider />
          <Bio>
            I enjoy building products that people genuinely enjoy using. I'm a Full Stack Software
            Engineer based in the UK, currently working at Holiday Extras where I build production
            software across React, TypeScript and Node.js. My work has gradually expanded from
            frontend development into backend platform engineering, giving me experience across the
            full software lifecycle.
          </Bio>
          <Bio>
            Outside work, I love exploring ideas that combine thoughtful user experiences with
            modern technologies such as AI, cloud infrastructure and accessibility. I enjoy
            understanding how systems work, solving production problems and designing software that
            is easy to extend and maintain.
          </Bio>
          <Bio>
            Lucky Lucky started as a way to showcase my frontend skills, but quickly became an
            opportunity to explore software architecture, AI integration and product design in much
            greater depth.
          </Bio>
          <Bio>
            When I'm not coding you'll usually find me learning something new, refining side
            projects or thinking about how to make software feel just a little more enjoyable to use.
          </Bio>
          <LinkRow>
            <ExternalLink
              href="https://github.com/mmkk28"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon />
              GitHub
            </ExternalLink>
            <ExternalLink
              href="https://www.linkedin.com/in/kanokornkijkamhaeng28"
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon />
              LinkedIn
            </ExternalLink>
          </LinkRow>
        </ProfileDetails>
      </ProfileRow>
    </div>
  )
}
