import { useState, useEffect } from 'react'
import { GoogleGenerativeAI } from '@google/generative-ai'
import { extractTextFromPDF } from '../utils/pdfReader'
import {
  Container,
  Title,
  StatusMessage,
  MessagesContainer,
  MessageItem,
  MessageHeader,
  MessageContent,
  LoadingIndicator,
  InputContainer,
  Input,
  Button,
  MessageAvatar,
} from '../App.styles'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

function Chat() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [cvContent, setCvContent] = useState<string>('')
  const [cvLoaded, setCvLoaded] = useState(false)

  const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY)

  useEffect(() => {
    const loadCV = async () => {
      try {
        const text = await extractTextFromPDF('/resume.pdf')
        setCvContent(text)
        setCvLoaded(true)
        const greetingMessage: Message = {
          role: 'assistant',
          content:
            "Hi! I'm Muhamad Putra Satria, a Software Engineer Frontend with over 2 years of experience building responsive user interfaces. Ask me something about my background, skills, or experience!",
        }
        setMessages((prev) => (prev.length === 0 ? [greetingMessage] : prev))
      } catch (error) {
        console.error(error)
      }
    }
    loadCV()
  }, [])

  const sendMessage = async () => {
    if (!input.trim()) return

    const userMessage: Message = { role: 'user', content: input }
    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })

      let prompt = input
      if (cvLoaded && cvContent) {
        prompt = `You are Muhamad Putra Satria, a Frontend Software Engineer with over 2 years of experience. Answer questions as if you are yourself (first person), in a friendly and professional manner.

Information about you from your CV:
${cvContent}

Question: ${input}

Answer the question based on the information in the CV above. Use first-person perspective (I, my, etc.). If the question is not related to your CV or professional experience, politely respond that you focus on answering questions about your professional background.`
      }

      const result = await model.generateContent(prompt)
      const response = await result.response
      const text = response.text()

      const assistantMessage: Message = { role: 'assistant', content: text }
      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.log(error)
      const errorMessage: Message = {
        role: 'assistant',
        content: 'Sorry, there was an error. Please check your API key.',
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <Container>
      <Title>AskMe</Title>
      {cvLoaded && (
        <StatusMessage $success>
          CV loaded successfully. Ask me anything!
        </StatusMessage>
      )}
      {!cvLoaded && <StatusMessage>loading...</StatusMessage>}

      <MessagesContainer>
        {messages.map((msg, index) => (
          <MessageItem key={index} $isUser={msg.role === 'user'}>
            <MessageHeader $isUser={msg.role === 'user'}>
              <MessageAvatar
                src={msg.role === 'user' ? '/user.webp' : '/me.webp'}
              />
              {msg.role === 'user' ? 'You' : 'Putra'}
            </MessageHeader>
            <MessageContent>{msg.content}</MessageContent>
          </MessageItem>
        ))}
        {loading && <LoadingIndicator>Typing...</LoadingIndicator>}
      </MessagesContainer>

      <InputContainer>
        <Input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Ask me anything about my CV..."
          disabled={loading || !cvLoaded}
        />
        <Button
          onClick={sendMessage}
          disabled={loading || !input.trim() || !cvLoaded}
        >
          Send
        </Button>
      </InputContainer>
    </Container>
  )
}

export default Chat
