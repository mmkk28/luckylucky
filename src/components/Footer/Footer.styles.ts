import styled from '@emotion/styled'
import { Link } from 'react-router-dom'

export const FooterBar = styled.footer`
  margin-top: 2rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: center;
`

export const FooterLink = styled(Link)`
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--ll-primary, #555);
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
