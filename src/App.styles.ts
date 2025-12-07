import styled from 'styled-components'

export const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  padding-bottom: 7rem;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto,
    Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
`

export const Title = styled.h1`
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: #1a1a1a;
`

export const StatusMessage = styled.div<{ $success?: boolean }>`
  padding: 0.75rem 1rem;
  background: ${(props) => (props.$success ? '#f0fdf4' : '#fefce8')};
  border: 1px solid ${(props) => (props.$success ? '#86efac' : '#fde047')};
  margin-bottom: 1.5rem;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  color: ${(props) => (props.$success ? '#166534' : '#854d0e')};
`

export const MessagesContainer = styled.div`
  margin-bottom: 1.5rem;
  min-height: 400px;
`

export const MessageItem = styled.div<{ $isUser?: boolean }>`
  margin-bottom: 1.5rem;
  padding: 1rem;
  background: ${(props) => (props.$isUser ? '#eff6ff' : '#fafafa')};
  border-radius: 0.5rem;
  border-left: 3px solid ${(props) => (props.$isUser ? '#3b82f6' : '#e5e5e5')};
  margin-left: ${(props) => (props.$isUser ? 'auto' : '0')};
  margin-right: ${(props) => (props.$isUser ? '0' : 'auto')};
  max-width: 65%;

  &:last-child {
    margin-bottom: 0;
  }
`

export const MessageHeader = styled.div<{ $isUser?: boolean }>`
  font-weight: 600;
  font-size: 0.875rem;
  color: ${(props) => (props.$isUser ? '#1e40af' : '#525252')};
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`

export const MessageAvatar = styled.img<{ $isUser?: boolean }>`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  margin-right: 0.5rem;
  object-fit: cover;
`

export const MessageContent = styled.div`
  line-height: 1.6;
  color: #1a1a1a;
  font-size: 0.938rem;
  white-space: pre-wrap;
`

export const LoadingIndicator = styled.div`
  padding: 1rem;
  color: #737373;
  font-size: 0.875rem;
  font-style: italic;
`

export const InputContainer = styled.div`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  gap: 0.75rem;
  align-items: stretch;
  border-top: 1px solid #e5e5e5;
  padding: 1.5rem;
  max-width: 800px;
  margin: 0 auto;
  background: white;
`

export const Input = styled.input`
  flex: 1;
  padding: 0.75rem 1rem;
  border: 1px solid #d4d4d4;
  border-radius: 0.5rem;
  font-size: 0.938rem;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: rgb(175, 175, 175);
  }

  &:disabled {
    background-color: #fafafa;
    cursor: not-allowed;
    color: #a3a3a3;
  }

  &::placeholder {
    color: #a3a3a3;
  }
`

export const Button = styled.button`
  padding: 0.75rem 1.5rem;
  background-color: #1a1a1a;
  color: white;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  font-size: 0.938rem;
  font-weight: 500;
  transition: background-color 0.2s;

  &:hover:not(:disabled) {
    background-color: #404040;
  }

  &:disabled {
    background-color: #d4d4d4;
    cursor: not-allowed;
    color: #a3a3a3;
  }
`
