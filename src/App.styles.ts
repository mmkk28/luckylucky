import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'

const shimmer = keyframes`
  0%   { background-position: 200% center; }
  100% { background-position: -200% center; }
`

export const TopBar = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 0.5rem;
`

export const ContrastToggleWrapper = styled.label`
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  user-select: none;
`

export const ContrastToggleLabel = styled.span`
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--ll-primary, #555);
  opacity: 0.8;
`

export const ContrastToggleTrack = styled.button<{ active: boolean }>`
  border: none;
  padding: 0;
  position: relative;
  display: inline-flex;
  align-items: center;
  width: 54px;
  height: 22px;
  border-radius: 999px;
  background: ${({ active }) => (active ? '#2563eb' : '#9ca3af')};
  transition: background 0.2s ease;
  flex-shrink: 0;
  font-size: 0.6rem;
  font-weight: 700;
  color: #fff;
  padding: ${({ active }) => (active ? '0 0 0 8px' : '0 8px 0 0')};
  justify-content: ${({ active }) => (active ? 'flex-start' : 'flex-end')};

  &:focus-visible {
    outline: 3px solid var(--ll-primary, #111);
    outline-offset: 2px;
  }

  &::after {
    content: '';
    position: absolute;
    top: 3px;
    left: ${({ active }) => (active ? 'calc(100% - 19px)' : '3px')};
    box-shadow: 0 1px 3px rgba(0,0,0,0.3);
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: #fff;
    transition: left 0.2s ease;
  }
`

export const PageBackground = styled.div<{ url?: string; color?: string }>`
  position: fixed;
  inset: 0;
  z-index: -1;
  background: ${({ url, color }) => {
    const base = color ?? '#f8f5f0'
    return url ? `${base} url(${url}) center / cover no-repeat` : base
  }};
  transition: background 0.4s ease;
`

export const Wrapper = styled.main`
  max-width: 600px;
  margin: 4rem auto;
  padding: 1.5rem;
  font-family: sans-serif;
  background: rgba(255, 255, 255, 0.88);
  border-radius: 16px;
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.14);
`

export const Title = styled.h1`
  margin-bottom: 0.5rem;
  background: linear-gradient(
    115deg,
    var(--ll-primary, #111) 25%,
    rgba(255, 255, 255, 0.9) 45%,
    var(--ll-primary, #111) 55%,
    var(--ll-primary, #111) 75%
  );
  background-size: 300% auto;
  background-position: 100% center;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;

  @media (prefers-reduced-motion: no-preference) {
    &:hover {
      animation: ${shimmer} 2s linear infinite;
    }
  }
`

export const Subtitle = styled.p`
  color: var(--ll-primary, #555);
  opacity: 0.8;
  margin-bottom: 1.5rem;
`

export const BackButton = styled.button`
  background: none;
  border: none;
  padding: 0;
  margin-bottom: 1.25rem;
  font-size: 0.9rem;
  color: var(--ll-primary, #555);
  opacity: 0.7;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.25rem;

  &:hover {
    opacity: 1;
  }
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`

export const Label = styled.label`
  font-weight: 600;
  color: var(--ll-primary, #111);
`

export const Input = styled.input`
  padding: 0.5rem;
  font-size: 1rem;
  border: 1px solid #ccc;
  border-radius: 8px;

  &:focus {
    outline: 3px solid var(--ll-primary, #111);
    outline-offset: 1px;
    border-color: transparent;
  }
`

export const Button = styled.button`
  padding: 0.65rem 1.25rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  border: none;
  border-radius: 8px;
  background: var(--ll-primary, #111);
  color: #fff;
  transition: opacity 0.15s ease;

  &:hover:not(:disabled) {
    opacity: 0.85;
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`

export const SampleNotice = styled.p`
  margin: 0 0 1.25rem;
  padding: 0.6rem 0.9rem;
  border: 1.5px dashed var(--ll-primary, #333);
  border-radius: 8px;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--ll-primary, #333);
  text-align: center;
`

export const SampleActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 1.5rem;
`

export const ErrorMessage = styled.p`
  color: var(--ll-primary, #444);
  opacity: 0.8;
  font-style: italic;
  margin-top: 1rem;
  line-height: 1.5;
`

export const ExchangeHistory = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1.5rem;
`

export const HistoryExchange = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  opacity: 0.5;
`

export const HistoryQuestion = styled.p`
  font-size: 0.78rem;
  font-weight: 600;
  font-style: italic;
  color: var(--ll-primary, #333);
  margin: 0;
`

export const HistoryAnswer = styled.div`
  font-size: 0.85rem;
  line-height: 1.65;
  color: var(--ll-primary, #333);
  padding: 0.7rem 1rem;
  background: color-mix(in srgb, var(--ll-primary, #111) 4%, white);
  border-left: 2px solid color-mix(in srgb, var(--ll-accent, #7c3aed) 50%, transparent);
  border-radius: 0 8px 8px 0;

  p {
    margin: 0 0 0.4rem;
    &:last-child { margin-bottom: 0; }
  }
`

export const FollowUpSection = styled.div`
  margin-top: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
`

export const FollowUpLabel = styled.p`
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--ll-primary, #111);
  opacity: 0.75;
`

export const ErrorLine = styled.p`
  font-style: italic;
  opacity: 0.85;
`

export const RetryButton = styled(Button)`
  display: block;
  margin: 1rem auto 0;
`

export const ReadingSection = styled.div`
  margin-top: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`

export const ReadingLabel = styled.p`
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--ll-label, #7c3aed);
`

export const ScreenReaderOnly = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`

export const Response = styled.section`
  padding: 1.25rem;
  background: #f3f3f3;
  background: color-mix(in srgb, var(--ll-primary, #111) 5%, white);
  border: 1.5px solid rgba(124, 58, 237, 0.35);
  border: 1.5px solid color-mix(in srgb, var(--ll-accent, #7c3aed) 35%, transparent);
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.07);
  line-height: 1.75;

  p {
    margin: 0 0 1rem;
    color: var(--ll-primary, #222);
    font-size: 0.97rem;
  }

  p:last-child {
    margin-bottom: 0;
  }
`
