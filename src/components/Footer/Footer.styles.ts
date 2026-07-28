import styled from '@emotion/styled'
import { Link } from 'react-router-dom'

export const FooterBar = styled.footer`
  max-width: 600px;
  margin: 0.5rem auto 2rem;
  padding: 0.5rem 1.5rem;
  display: flex;
  justify-content: center;
`

export const FooterLink = styled(Link)`
  font-size: 0.78rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.8);
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.45);
  text-decoration: none;

  &:hover {
    color: #fff;
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 3px solid rgba(255, 255, 255, 0.8);
    outline-offset: 2px;
    border-radius: 2px;
  }
`
