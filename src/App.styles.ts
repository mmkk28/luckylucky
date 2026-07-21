import styled from '@emotion/styled'

export const Wrapper = styled.main`
  max-width: 600px;
  margin: 4rem auto;
  padding: 0 1rem;
  font-family: sans-serif;
`

export const Title = styled.h1`
  margin-bottom: 0.5rem;
`

export const Subtitle = styled.p`
  color: #555;
  margin-bottom: 1.5rem;
`

export const BackButton = styled.button`
  background: none;
  border: none;
  padding: 0;
  margin-bottom: 1.5rem;
  font-size: 0.9rem;
  color: #555;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.25rem;

  &:hover {
    color: #111;
  }
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`

export const Label = styled.label`
  font-weight: 600;
`

export const Input = styled.input`
  padding: 0.5rem;
  font-size: 1rem;
  border: 1px solid #ccc;
  border-radius: 4px;
`

export const Button = styled.button`
  padding: 0.6rem 1.2rem;
  font-size: 1rem;
  cursor: pointer;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`

export const ErrorMessage = styled.p`
  color: red;
  margin-top: 1rem;
`

export const Response = styled.section`
  margin-top: 2rem;
  padding: 1rem 1.25rem;
  border-left: 3px solid #555;
  background: #f9f9f9;
  line-height: 1.7;

  p {
    margin: 0 0 1rem;
  }

  p:last-child {
    margin-bottom: 0;
  }
`
