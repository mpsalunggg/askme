import styled from 'styled-components'

export const HeroContainer = styled.div`
margin-top: 4rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  background: hsl(0, 0%, 100%);
  padding: 2rem;
  text-align: center;
`

export const AvatarWrapper = styled.div`
  margin-bottom: 2.5rem;
`

export const Avatar = styled.img`
  width: 140px;
  height: 140px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid hsl(240, 5.9%, 90%);
`

export const AvatarPlaceholder = styled.div`
  width: 140px;
  height: 140px;
  border-radius: 50%;
  background: hsl(240, 4.8%, 95.9%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Inter', sans-serif;
  font-size: 3rem;
  font-weight: 600;
  color: hsl(240, 5.9%, 10%);
  border: 1px solid hsl(240, 5.9%, 90%);
`

export const HeroTitle = styled.h1`
  font-family: 'Inter', sans-serif;
  font-size: clamp(3.5rem, 10vw, 6rem);
  font-weight: 900;
  color: hsl(240, 10%, 3.9%);
  margin: 0 0 1rem 0;
  letter-spacing: -0.05em;
  line-height: 1;
  background: linear-gradient(180deg, hsl(240, 10%, 3.9%) 0%, hsl(240, 5.9%, 30%) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`

export const HeroTagline = styled.p`
  font-family: 'Inter', sans-serif;
  font-size: clamp(1.125rem, 2.5vw, 1.375rem);
  color: hsl(240, 3.8%, 46.1%);
  margin: 0 0 2.5rem 0;
  max-width: 640px;
  font-weight: 400;
  line-height: 1.6;
  letter-spacing: -0.01em;
`

export const HeroButton = styled.button`
  font-family: 'Inter', sans-serif;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.625rem 1.75rem;
  height: 2.5rem;
  background-color: hsl(240, 10%, 3.9%);
  color: hsl(0, 0%, 98%);
  border: none;
  border-radius: 0.375rem;
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 500;
  transition: background-color 0.15s;
  letter-spacing: -0.01em;

  &:hover {
    background-color: hsl(240, 5.9%, 10%);
  }

  &:active {
    background-color: hsl(240, 10%, 3.9%);
  }

  &:focus-visible {
    outline: 2px solid hsl(240, 10%, 3.9%);
    outline-offset: 2px;
  }
`
