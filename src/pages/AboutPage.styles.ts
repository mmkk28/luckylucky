import { Link } from 'react-router-dom'
import styled from '@emotion/styled'

export const BackButton = styled(Link)`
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

export const PageTitle = styled.h1`
  margin: 0 0 1.5rem;
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--ll-primary, #111);
  opacity: 0.5;
`

export const ProfileRow = styled.div`
  display: flex;
  gap: 1.5rem;
  align-items: flex-start;

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
`

export const Avatar = styled.img`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  display: block;
  border: 4px solid var(--ll-accent, #D7AAA5);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);
  flex-shrink: 0;
`

export const ProfileDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  min-width: 0;
`

export const Name = styled.h2`
  margin: 0;
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--ll-primary, #111);
  letter-spacing: -0.01em;
`

export const TagLine = styled.p`
  margin: 0;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--ll-primary, #333);
  opacity: 0.55;
  text-transform: uppercase;
  letter-spacing: 0.08em;
`

export const Divider = styled.hr`
  width: 40px;
  border: none;
  border-top: 2px solid var(--ll-accent, #D7AAA5);
  margin: 0;
  align-self: flex-start;

  @media (max-width: 480px) {
    align-self: center;
  }
`

export const Bio = styled.p`
  font-size: 0.95rem;
  line-height: 1.8;
  color: var(--ll-primary, #333);
  opacity: 0.85;
  margin: 0;
`

export const LinkRow = styled.div`
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;

  @media (max-width: 480px) {
    justify-content: center;
  }
`

export const ExternalLink = styled.a`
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
