import styled from '@emotion/styled'

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`

export const Card = styled.button<{ accentColor: string; primaryColor: string }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 1.5rem 1rem;
  background: #fff;
  border: 1.5px solid #e0e0e0;
  border-radius: 12px;
  cursor: pointer;
  text-align: center;
  transition: background 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease, transform 0.15s ease;

  &:hover {
    background: #f0f0f0;
    background: color-mix(in srgb, ${({ accentColor }) => accentColor} 10%, white);
    border-color: ${({ accentColor }) => accentColor};
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
  }

  &:hover img {
    border-color: ${({ accentColor }) => accentColor};
  }

  &:active {
    transform: translateY(0);
  }
`

export const Avatar = styled.img`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
  filter: brightness(1.15);
  border: 2px solid transparent;
  transition: border-color 0.15s ease;
`

export const Name = styled.span<{ primaryColor: string }>`
  font-size: 1rem;
  font-weight: 700;
  color: ${({ primaryColor }) => primaryColor};
`

export const Caption = styled.span`
  font-size: 0.85rem;
  color: #555;
  line-height: 1.4;
`
