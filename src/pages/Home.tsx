import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { HeroContainer, AvatarWrapper, Avatar, AvatarPlaceholder, HeroTitle, HeroTagline, HeroButton } from './Home.styles'

function Home() {
  const navigate = useNavigate()
  const [imageError, setImageError] = useState(false)

  const handleStartChat = () => {
    navigate('/chat')
  }

  return (
    <HeroContainer>
      <AvatarWrapper>
        {!imageError ? (
          <Avatar 
            src="/me.webp" 
            alt="Putra" 
            onError={() => setImageError(true)}
          />
        ) : (
          <AvatarPlaceholder>P</AvatarPlaceholder>
        )}
      </AvatarWrapper>
      <HeroTitle>AskMe</HeroTitle>
      <HeroTagline>
        Chat with Putra about his experience and background
      </HeroTagline>
      <HeroButton onClick={handleStartChat}>Start Chat</HeroButton>
    </HeroContainer>
  )
}

export default Home
